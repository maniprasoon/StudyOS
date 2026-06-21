import asyncio
from datetime import datetime, timedelta
import os
import pathlib
from email.message import EmailMessage

import aiosmtplib
import httpx
import models
import database
from dotenv import load_dotenv

env_path = pathlib.Path(__file__).parent.parent / '.env'
load_dotenv(dotenv_path=env_path)

SMTP_HOST = os.getenv("SMTP_HOST")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587")) if os.getenv("SMTP_HOST") else None
SMTP_USER = os.getenv("SMTP_USER")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
SMTP_FROM = os.getenv("SMTP_FROM", SMTP_USER)

TELEGRAM_BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")
TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN")
TWILIO_FROM_NUMBER = os.getenv("TWILIO_FROM_NUMBER")
TWILIO_WHATSAPP_FROM_NUMBER = os.getenv("TWILIO_WHATSAPP_FROM_NUMBER")
TWILIO_WHATSAPP_ENABLED = os.getenv("TWILIO_WHATSAPP_ENABLED", "true").lower() in ("1", "true", "yes")

if TWILIO_WHATSAPP_FROM_NUMBER:
    TWILIO_WHATSAPP_FROM_NUMBER = TWILIO_WHATSAPP_FROM_NUMBER.strip()
    if not TWILIO_WHATSAPP_FROM_NUMBER.startswith("whatsapp:"):
        TWILIO_WHATSAPP_FROM_NUMBER = f"whatsapp:{TWILIO_WHATSAPP_FROM_NUMBER}"

async def send_email_message(to_email: str, subject: str, text: str) -> bool:
    if not (SMTP_HOST and SMTP_PORT and SMTP_USER and SMTP_PASSWORD and SMTP_FROM):
        print("[Email] SMTP is not fully configured.")
        return False
    if not to_email:
        print("[Email] No recipient email provided.")
        return False

    print(f"[Email] Sending to {to_email} | Subject: {subject}")
    message = EmailMessage()
    message["From"] = SMTP_FROM
    message["To"] = to_email
    message["Subject"] = subject
    message.set_content(text)

    try:
        await aiosmtplib.send(
            message,
            hostname=SMTP_HOST,
            port=SMTP_PORT,
            username=SMTP_USER,
            password=SMTP_PASSWORD,
            start_tls=True,
            timeout=10.0,
        )
        print("[Email] Successfully sent")
        return True
    except Exception as e:
        print(f"[Email] Failed to send message: {e}")
        return False

async def send_telegram_message(chat_id: str, text: str) -> bool:
    if not TELEGRAM_BOT_TOKEN:
        print("[Telegram] Token not configured")
        return False
    if not chat_id:
        print("[Telegram] No chat ID provided.")
        return False
    if ":" in chat_id:
        print("[Telegram] Invalid chat ID: it looks like a bot token, not a chat ID.")
        return False

    print(f"[Telegram] Sending to {chat_id} | Text: {text}")
    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
    payload = {"chat_id": chat_id, "text": text}

    try:
        async with httpx.AsyncClient() as client:
            res = await client.post(url, json=payload, timeout=10.0)
            res.raise_for_status()
            print("[Telegram] Successfully sent")
            return True
    except httpx.HTTPStatusError as e:
        response_text = e.response.text if e.response is not None else str(e)
        print(f"[Telegram] Failed to send message: {e} | Response: {response_text}")
        return False
    except Exception as e:
        print(f"[Telegram] Failed to send message: {e}")
        return False

async def send_sms_message(phone_number: str, text: str) -> bool:
    if not (TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN and TWILIO_FROM_NUMBER):
        print("[SMS] Twilio is not fully configured.")
        return False
    if not phone_number:
        print("[SMS] No phone number provided.")
        return False

    print(f"[SMS] Sending to {phone_number} | Text: {text}")
    url = f"https://api.twilio.com/2010-04-01/Accounts/{TWILIO_ACCOUNT_SID}/Messages.json"
    data = {"From": TWILIO_FROM_NUMBER, "To": phone_number, "Body": text}

    try:
        async with httpx.AsyncClient() as client:
            res = await client.post(url, data=data, auth=(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN), timeout=10.0)
            res.raise_for_status()
            print("[SMS] Successfully sent")
            return True
    except Exception as e:
        print(f"[SMS] Failed to send message: {e}")
        return False

async def send_whatsapp_message(whatsapp_number: str, text: str) -> bool:
    if not TWILIO_WHATSAPP_ENABLED:
        print("[WhatsApp] WhatsApp notifications are disabled.")
        return False
    if not (TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN and TWILIO_WHATSAPP_FROM_NUMBER):
        print("[WhatsApp] Twilio is not fully configured.")
        return False
    if not whatsapp_number:
        print("[WhatsApp] No WhatsApp number provided.")
        return False

    whatsapp_to = whatsapp_number.strip()
    if not whatsapp_to.startswith("whatsapp:"):
        whatsapp_to = f"whatsapp:{whatsapp_to}"

    print(f"[WhatsApp] Sending to {whatsapp_to} | Text: {text}")
    url = f"https://api.twilio.com/2010-04-01/Accounts/{TWILIO_ACCOUNT_SID}/Messages.json"
    data = {"From": TWILIO_WHATSAPP_FROM_NUMBER, "To": whatsapp_to, "Body": text}

    try:
        async with httpx.AsyncClient() as client:
            res = await client.post(url, data=data, auth=(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN), timeout=10.0)
            res.raise_for_status()
            print("[WhatsApp] Successfully sent")
            return True
    except httpx.HTTPStatusError as e:
        response_text = e.response.text if e.response is not None else str(e)
        print(f"[WhatsApp] Failed to send message: {e} | Response: {response_text}")
        return False
    except Exception as e:
        print(f"[WhatsApp] Failed to send message: {e}")
        return False

async def notify_user_channels(user_id: int, email: str, telegram_chat_id: str, phone_number: str, whatsapp_number: str, subject: str, body: str):
    tasks = []
    if email:
        tasks.append(send_email_message(email, subject, body))
    if telegram_chat_id:
        tasks.append(send_telegram_message(telegram_chat_id, body))
    if whatsapp_number:
        tasks.append(send_whatsapp_message(whatsapp_number, body))
    if phone_number:
        tasks.append(send_sms_message(phone_number, body))

    if not tasks:
        print(f"[Notifications] No delivery channel configured for user {user_id}")
        return

    await asyncio.gather(*tasks, return_exceptions=True)

    db = database.SessionLocal()
    try:
        db_notif = models.SentNotification(
            title=subject,
            message=body,
            user_id=user_id
        )
        db.add(db_notif)
        db.commit()
        print(f"[Notifications] Logged notification for user {user_id}")
    except Exception as e:
        print(f"[Notifications] Could not log notification: {e}")
        db.rollback()
    finally:
        db.close()


def process_notifications():
    print(f"[{datetime.now()}] Running background notification job...")
    db = database.SessionLocal()
    try:
        now = datetime.utcnow()
        upcoming_deadline = now + timedelta(days=2)

        due_goals = db.query(models.Goal).filter(
            models.Goal.deadline > now,
            models.Goal.deadline <= upcoming_deadline
        ).all()

        for goal in due_goals:
            user = goal.owner
            subject = f"Upcoming Deadline: {goal.title}"
            body = (
                f"Hello {user.username},\n\n"
                f"This is a reminder that your goal '{goal.title}' is due on {goal.deadline.strftime('%Y-%m-%d %H:%M')}.\n\n"
                "StudyOS"
            )

            already_sent = db.query(models.SentNotification).filter(
                models.SentNotification.user_id == user.id,
                models.SentNotification.message == body
            ).first()

            if not already_sent:
                loop = asyncio.new_event_loop()
                asyncio.set_event_loop(loop)
                loop.run_until_complete(
                    notify_user_channels(
                        user.id,
                        user.email,
                        user.telegram_chat_id,
                        user.phone_number,
                        user.whatsapp_number,
                        subject,
                        body,
                    )
                )
                loop.close()

        upcoming_events = db.query(models.Event).filter(
            models.Event.date >= now,
            models.Event.date <= upcoming_deadline
        ).all()

        for event in upcoming_events:
            user = event.owner
            subject = f"Upcoming Event: {event.title}"
            body = (
                f"Hello {user.username},\n\n"
                f"Your event '{event.title}' is scheduled for {event.date.strftime('%Y-%m-%d')} at {event.time}.\n\n"
                "StudyOS"
            )

            already_sent = db.query(models.SentNotification).filter(
                models.SentNotification.user_id == user.id,
                models.SentNotification.message == body
            ).first()

            if not already_sent:
                loop = asyncio.new_event_loop()
                asyncio.set_event_loop(loop)
                loop.run_until_complete(
                    notify_user_channels(
                        user.id,
                        user.email,
                        user.telegram_chat_id,
                        user.phone_number,
                        user.whatsapp_number,
                        subject,
                        body,
                    )
                )
                loop.close()

        db.commit()
    except Exception as e:
        print(f"Error in process_notifications: {e}")
    finally:
        db.close()
