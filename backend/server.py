from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import re
import ipaddress
import logging
import httpx
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logger = logging.getLogger(__name__)

# Emergent managed email proxy (constant by design, never from env)
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "ELKYRIA PROD")
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL", "delivered@resend.dev")


# ---------------- Email guardrail gate (G2/G3) ----------------
_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: Optional[str] = None) -> Optional[str]:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to or EMAIL_REPLY_TO:
        payload["contact_email"] = reply_to or EMAIL_REPLY_TO
    try:
        async with httpx.AsyncClient(timeout=30) as client_http:
            resp = await client_http.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return resp.json().get("id")
    except httpx.HTTPStatusError as e:
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        raise HTTPException(status_code=502, detail="Failed to send email")
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to send email")


# ---------------- Models ----------------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class QuoteRequest(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: Optional[str] = Field(default=None, max_length=40)
    services: List[str] = Field(default_factory=list, max_length=10)
    budget: Optional[str] = Field(default=None, max_length=60)
    message: str = Field(min_length=10, max_length=4000)
    lang: str = Field(default="fr", pattern="^(fr|en)$")


# ---------------- Routes ----------------
@api_router.get("/")
async def root():
    return {"message": "ELKYRIA PROD API"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


def _row(label: str, value: str) -> str:
    return (f'<tr><td style="padding:8px 16px;color:#9CA3AF;font-size:13px;vertical-align:top;'
            f'white-space:nowrap">{escape(label)}</td>'
            f'<td style="padding:8px 16px;color:#FFFFFF;font-size:14px">{value}</td></tr>')


@api_router.post("/quotes")
async def create_quote(payload: QuoteRequest):
    quote_id = str(uuid.uuid4())
    doc = payload.model_dump()
    doc["id"] = quote_id
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.quotes.insert_one(doc)

    email_sent = False
    if EMAIL_KEY:
        services = ", ".join(escape(s) for s in payload.services) or "—"
        budget = escape(payload.budget or "—")
        phone = escape(payload.phone or "—")
        owner_html = (
            '<table role="presentation" width="100%" style="background:#0A0A0A;padding:32px 0">'
            '<tr><td align="center"><table role="presentation" width="560" '
            'style="background:#151515;border-radius:16px;padding:24px;font-family:Arial,sans-serif">'
            f'<tr><td style="padding:8px 16px 16px;color:#0066FF;font-size:12px;letter-spacing:2px;'
            f'font-weight:bold">ELKYRIA PROD — NOUVELLE DEMANDE DE DEVIS</td></tr>'
            f'{_row("Nom", escape(payload.name))}'
            f'{_row("Email", escape(payload.email))}'
            f'{_row("Téléphone", phone)}'
            f'{_row("Services", services)}'
            f'{_row("Budget", budget)}'
            f'{_row("Message", escape(payload.message).replace(chr(10), "<br/>"))}'
            '</table></td></tr></table>'
        )
        if payload.lang == "en":
            confirm_subject = "ELKYRIA PROD — Your quote request has been received"
            confirm_intro = (f"Hello {escape(payload.name)}, thank you for reaching out to ELKYRIA PROD. "
                             "We have received your request and our team will get back to you within 24 to 48 hours.")
            confirm_label = "YOUR REQUEST"
        else:
            confirm_subject = "ELKYRIA PROD — Votre demande de devis a bien été reçue"
            confirm_intro = (f"Bonjour {escape(payload.name)}, merci d'avoir contacté ELKYRIA PROD. "
                             "Nous avons bien reçu votre demande et notre équipe vous répondra sous 24 à 48 heures.")
            confirm_label = "VOTRE DEMANDE"
        confirm_html = (
            '<table role="presentation" width="100%" style="background:#0A0A0A;padding:32px 0">'
            '<tr><td align="center"><table role="presentation" width="560" '
            'style="background:#151515;border-radius:16px;padding:24px;font-family:Arial,sans-serif">'
            f'<tr><td style="padding:8px 16px;color:#0066FF;font-size:12px;letter-spacing:2px;'
            f'font-weight:bold">ELKYRIA PROD</td></tr>'
            f'<tr><td style="padding:8px 16px;color:#FFFFFF;font-size:15px;line-height:1.6">{confirm_intro}</td></tr>'
            f'<tr><td style="padding:16px;color:#0066FF;font-size:11px;letter-spacing:2px;font-weight:bold">'
            f'{confirm_label}</td></tr>'
            f'{_row("Services", services)}{_row("Budget", budget)}'
            '<tr><td style="padding:24px 16px 8px;color:#6B7280;font-size:12px">'
            'Briller et faire briller les autres. — ELKYRIA PROD</td></tr>'
            '</table></td></tr></table>'
        )
        try:
            await send_email(to=OWNER_EMAIL,
                             subject=f"Nouvelle demande de devis — {payload.name}",
                             html=owner_html)
            await send_email(to=payload.email, subject=confirm_subject, html=confirm_html)
            email_sent = True
        except HTTPException:
            logger.error(f"Quote {quote_id} saved but email delivery failed")
    else:
        logger.warning("EMERGENT_EMAIL_KEY not set — quote saved without email delivery")

    return {"status": "success", "id": quote_id, "email_sent": email_sent}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
