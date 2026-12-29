import re
from datetime import datetime, timedelta, timezone
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from jose import JWTError, jwt
from app.database.db import SessionLocal
from app.config.settings import settings
from app.auth.password_manager import hash_password
from app.services.email_service import (
    send_password_changed_notification,
    send_password_reset_email,
    send_verification_email,
)
from app.schemas.user_schema import (
    UserRegister,
    UserLogin,
    UserResponse,
    GoogleAuthRequest,
)
from app.auth.auth_service import register_user, login_user
from app.auth.oauth_manager import google_authenticate
from app.auth.session_manager import invalidate_session
from app.core.dependencies import oauth2_scheme
from fastapi.security import OAuth2PasswordRequestForm
from app.repositories.user_repo import get_user_by_email, get_user_by_username
from pydantic import BaseModel
from typing import Optional

router = APIRouter(prefix="/auth", tags=["Authentication"])


class AvailabilityCheck(BaseModel):
    email: Optional[str] = None
    username: Optional[str] = None


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# CHECK AVAILABILITY
@router.post("/check-availability")
def check_availability(data: AvailabilityCheck, db: Session = Depends(get_db)):
    if data.email:
        existing_email = get_user_by_email(db, data.email.strip().lower())
        if existing_email:
            raise HTTPException(status_code=409, detail="Email already exists")

    if data.username:
        existing_username = get_user_by_username(db, data.username.strip())
        if existing_username:
            raise HTTPException(status_code=409, detail="Username already exists")

    return {"available": True}


def _build_origin(request: Request) -> str:
    return (
        request.headers.get("origin")
        or settings.REACT_BASE_URL
        or settings.REACT_BASE_URL_ALTERNATIVE
        or "http://localhost:3000"
    ).rstrip("/")


def _send_user_verification(user, request: Request) -> bool:
    expire = datetime.now(timezone.utc) + timedelta(hours=24)
    verify_token = jwt.encode(
        {
            "sub": str(user.id),
            "email": user.email,
            "type": "email_verification",
            "exp": expire,
        },
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM,
    )
    verify_link = f"{_build_origin(request)}/verify-email?token={verify_token}"
    return send_verification_email(
        to_email=user.email,
        username=user.username,
        verify_link=verify_link,
    )


# REGISTER
@router.post("/register", response_model=UserResponse)
def register(user: UserRegister, request: Request, db: Session = Depends(get_db)):
    created_user = register_user(db, user)
    if not created_user:
        raise HTTPException(status_code=400, detail="User already exists")
    _send_user_verification(created_user, request)
    return created_user


class VerifyEmailRequest(BaseModel):
    token: str


class ResendVerificationRequest(BaseModel):
    email: str


# VERIFY EMAIL
@router.post("/verify-email")
def verify_email(data: VerifyEmailRequest, db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(
            data.token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
    except JWTError:
        raise HTTPException(
            status_code=400, detail="Invalid or expired verification link."
        )

    if payload.get("type") != "email_verification":
        raise HTTPException(status_code=400, detail="Invalid verification token.")

    email = payload.get("email")
    user = get_user_by_email(db, email) if email else None
    if not user:
        raise HTTPException(status_code=404, detail="User account not found.")

    if not user.is_verified:
        user.is_verified = True
        db.commit()

    return {"message": "Email verified successfully. You can now sign in."}


# RESEND VERIFICATION EMAIL
@router.post("/resend-verification")
def resend_verification(
    data: ResendVerificationRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    email = data.email.strip().lower()
    user = get_user_by_email(db, email)
    generic_message = (
        "If an unverified account exists with that email, a new verification link has been sent."
    )
    if not user or user.is_verified:
        return {"message": generic_message, "email_sent": False}

    email_sent = _send_user_verification(user, request)
    return {"message": generic_message, "email_sent": email_sent}


# LOGIN
@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)
):
    token = login_user(db, form_data.username, form_data.password)
    if not token:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return token


# GOOGLE LOGIN
@router.post("/google")
def google_login(request: GoogleAuthRequest, db: Session = Depends(get_db)):
    auth_result = google_authenticate(
        db,
        request.token,
    )
    if not auth_result:
        raise HTTPException(status_code=401, detail="Google authentication failed")
    return auth_result


# LOGOUT
@router.post("/logout")
def logout(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    session_id = payload.get("session_id")
    invalidate_session(db, session_id)

    return {"message": "Logged out successfully"}


PASSWORD_REGEX = re.compile(r"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$")


class ForgotPasswordRequest(BaseModel):
    email: str


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str


# FORGOT PASSWORD
@router.post("/forgot-password")
def forgot_password(
    data: ForgotPasswordRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    email = data.email.strip().lower()
    user = get_user_by_email(db, email)

    # Always return a generic message so account existence is not exposed
    generic_message = (
        "If an account exists with that email, a password reset link has been sent."
    )

    if not user:
        return {"message": generic_message, "email_sent": False}

    expire = datetime.now(timezone.utc) + timedelta(minutes=30)
    reset_token = jwt.encode(
        {
            "sub": str(user.id),
            "email": user.email,
            "type": "password_reset",
            "exp": expire,
        },
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM,
    )

    origin = (
        request.headers.get("origin")
        or settings.REACT_BASE_URL
        or settings.REACT_BASE_URL_ALTERNATIVE
        or "http://localhost:3000"
    ).rstrip("/")
    reset_link = f"{origin}/reset-password?token={reset_token}"

    email_sent = send_password_reset_email(
        to_email=user.email,
        username=user.username,
        reset_link=reset_link,
    )

    return {"message": generic_message, "email_sent": email_sent}


# RESET PASSWORD
@router.post("/reset-password")
def reset_password(data: ResetPasswordRequest, db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(
            data.token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
    except JWTError:
        raise HTTPException(
            status_code=400, detail="Invalid or expired password reset link."
        )

    if payload.get("type") != "password_reset":
        raise HTTPException(status_code=400, detail="Invalid password reset token.")

    email = payload.get("email")
    user = get_user_by_email(db, email) if email else None
    if not user:
        raise HTTPException(status_code=404, detail="User account not found.")

    if not PASSWORD_REGEX.match(data.new_password):
        raise HTTPException(
            status_code=400,
            detail=(
                "Password must be at least 8 characters long and include an uppercase letter, "
                "lowercase letter, number, and special character."
            ),
        )

    user.hashed_password = hash_password(data.new_password)
    db.commit()

    send_password_changed_notification(email=user.email, username=user.username)

    return {"message": "Password has been reset successfully. You can now log in."}
