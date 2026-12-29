import re

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session

from app.auth.password_manager import hash_password, verify_password
from app.core.dependencies import get_current_user
from app.database.db import get_db
from app.models.user import User
from app.services.email_service import (
    send_email_changed_notification,
    send_password_changed_notification,
)

router = APIRouter(prefix="/users", tags=["Users"])

PASSWORD_REGEX = re.compile(r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$")


class ChangeEmailRequest(BaseModel):
    new_email: EmailStr
    current_password: str = ""


class ChangePasswordRequest(BaseModel):
    current_password: str = ""
    new_password: str


@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "username": current_user.username,
        "email": current_user.email,
        "role": current_user.role,
        "oauth_provider": current_user.oauth_provider,
        "has_password": bool(current_user.hashed_password),
    }


@router.put("/change-email")
def change_email(
    payload: ChangeEmailRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    new_email = payload.new_email.strip().lower()
    old_email = (current_user.email or "").strip().lower()

    if new_email == old_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New email must be different from your current email.",
        )

    if current_user.hashed_password:
        if not payload.current_password:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Please enter your current password to confirm this change.",
            )
        if not verify_password(payload.current_password, current_user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Current password is incorrect.",
            )

    existing = db.query(User).filter(User.email == new_email, User.id != current_user.id).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This email address is already in use by another account.",
        )

    current_user.email = new_email
    db.commit()
    db.refresh(current_user)

    email_sent = send_email_changed_notification(
        old_email=old_email,
        new_email=new_email,
        username=current_user.username,
    )

    return {
        "message": "Email updated successfully.",
        "email_notification_sent": email_sent,
        "user": {
            "id": current_user.id,
            "username": current_user.username,
            "email": current_user.email,
            "role": current_user.role,
        },
    }


@router.put("/change-password")
def change_password(
    payload: ChangePasswordRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if current_user.hashed_password:
        if not payload.current_password:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Please enter your current password.",
            )
        if not verify_password(payload.current_password, current_user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Current password is incorrect.",
            )

    if not PASSWORD_REGEX.match(payload.new_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=(
                "Password must be at least 8 characters long and include an uppercase letter, "
                "lowercase letter, number, and special character."
            ),
        )

    if current_user.hashed_password and verify_password(
        payload.new_password, current_user.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be different from your current password.",
        )

    current_user.hashed_password = hash_password(payload.new_password)
    db.commit()

    email_sent = send_password_changed_notification(
        email=current_user.email,
        username=current_user.username,
    )

    return {
        "message": "Password updated successfully.",
        "email_notification_sent": email_sent,
    }
