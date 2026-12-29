import json
import logging
import urllib.error
import urllib.request

from app.config.settings import settings

logger = logging.getLogger(__name__)

BREVO_URL = "https://api.brevo.com/v3/smtp/email"


def send_brevo_email(to_email: str, subject: str, html_content: str) -> bool:
    """
    Send a transactional email via Brevo v3 HTTP API.
    Returns True if sent successfully, False otherwise (never crashes the request).
    """
    api_key = settings.BREVO_API_KEY or settings.BREVO_API
    sender_email = settings.BREVO_SENDER

    if not api_key or not sender_email:
        logger.warning(
            "Brevo email skipped: BREVO_API_KEY or BREVO_SENDER is not configured."
        )
        return False

    payload = {
        "sender": {"name": settings.APP_NAME or "ReMIND", "email": sender_email},
        "to": [{"email": to_email}],
        "subject": subject,
        "htmlContent": html_content,
    }

    req = urllib.request.Request(
        BREVO_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "accept": "application/json",
            "api-key": api_key,
            "content-type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            if 200 <= response.status < 300:
                return True
            logger.warning("Brevo returned non-2xx status: %s", response.status)
            return False
    except urllib.error.HTTPError as exc:
        logger.error("Brevo HTTPError %s: %s", exc.code, exc.read().decode("utf-8", "ignore"))
        return False
    except Exception as exc:
        logger.error("Brevo email send failed: %s", exc)
        return False


def send_email_changed_notification(old_email: str, new_email: str, username: str) -> bool:
    subject = "ReMIND - Your email address has been updated"
    html_old = f"""
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="color: #4f46e5;">Email Address Changed</h2>
      <p>Hi {username},</p>
      <p>The email address associated with your ReMIND account has been updated from
      <strong>{old_email}</strong> to <strong>{new_email}</strong>.</p>
      <p>If you did not make this change, please contact support immediately at
      <a href="mailto:xremind.3@gmail.com">xremind.3@gmail.com</a>.</p>
    </div>
    """
    html_new = f"""
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="color: #4f46e5;">Welcome to your updated ReMIND email</h2>
      <p>Hi {username},</p>
      <p>Your ReMIND account email has been successfully changed to <strong>{new_email}</strong>.</p>
      <p>Please use this email address the next time you sign in.</p>
    </div>
    """
    sent_old = send_brevo_email(old_email, subject, html_old)
    sent_new = send_brevo_email(new_email, subject, html_new)
    return sent_old or sent_new


def send_password_changed_notification(email: str, username: str) -> bool:
    subject = "ReMIND - Your password was changed"
    html_content = f"""
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="color: #4f46e5;">Password Updated</h2>
      <p>Hi {username},</p>
      <p>Your ReMIND account password has been changed successfully.</p>
      <p>If you did not perform this action, please secure your account and contact support at
      <a href="mailto:xremind.3@gmail.com">xremind.3@gmail.com</a>.</p>
    </div>
    """
    return send_brevo_email(email, subject, html_content)


def send_password_reset_email(to_email: str, username: str, reset_link: str) -> bool:
    subject = "ReMIND - Reset your password"
    html_content = f"""
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 560px;">
      <h2 style="color: #4f46e5;">Reset Your Password</h2>
      <p>Hi {username},</p>
      <p>We received a request to reset the password for your ReMIND account. Click the button
      below to choose a new password. This link will expire in <strong>30 minutes</strong>.</p>
      <p style="margin: 24px 0;">
        <a
          href="{reset_link}"
          style="display: inline-block; background: #4f46e5; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 999px; font-weight: 600;"
        >
          Reset Password
        </a>
      </p>
      <p style="font-size: 13px; color: #64748b;">
        If the button does not work, copy and paste this link into your browser:<br />
        <a href="{reset_link}">{reset_link}</a>
      </p>
      <p style="font-size: 13px; color: #64748b;">
        If you did not request a password reset, you can safely ignore this email.
      </p>
    </div>
    """
    return send_brevo_email(to_email, subject, html_content)


def send_verification_email(to_email: str, username: str, verify_link: str) -> bool:
    subject = "ReMIND - Verify your email address"
    html_content = f"""
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 560px;">
      <h2 style="color: #4f46e5;">Verify Your Email</h2>
      <p>Hi {username},</p>
      <p>Welcome to <strong>ReMIND</strong>! Please verify your email address by clicking the
      button below to activate your account and sign in. This link expires in
      <strong>24 hours</strong>.</p>
      <p style="margin: 24px 0;">
        <a
          href="{verify_link}"
          style="display: inline-block; background: #4f46e5; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 999px; font-weight: 600;"
        >
          Verify Email
        </a>
      </p>
      <p style="font-size: 13px; color: #64748b;">
        If the button does not work, copy and paste this link into your browser:<br />
        <a href="{verify_link}">{verify_link}</a>
      </p>
      <p style="font-size: 13px; color: #64748b;">
        If you did not create a ReMIND account, you can safely ignore this email.
      </p>
    </div>
    """
    return send_brevo_email(to_email, subject, html_content)

