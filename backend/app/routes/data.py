from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.engine import get_db
from app.models.segment import CustomerSegment
from app.models.merchant import Merchant
from app.schemas.schemas import SegmentOut, MerchantOut, NegotiateRequest, NegotiateResult
from app.middleware.auth import get_current_user
from app.services.negotiation import simulate_deal

# ─── Segments ──────────────────────────────────────────────────────────────

segments_router = APIRouter(prefix="/segments", tags=["segments"])


@segments_router.get("", response_model=list[SegmentOut])
def list_segments(db: Session = Depends(get_db), _user=Depends(get_current_user)):
    return db.query(CustomerSegment).order_by(CustomerSegment.percentage.desc()).all()


# ─── Merchants ─────────────────────────────────────────────────────────────

merchants_router = APIRouter(prefix="/merchants", tags=["merchants"])


@merchants_router.get("", response_model=list[MerchantOut])
def list_merchants(db: Session = Depends(get_db), _user=Depends(get_current_user)):
    return db.query(Merchant).order_by(Merchant.score.desc()).all()


# ─── Negotiation Simulator ─────────────────────────────────────────────────

negotiate_router = APIRouter(prefix="/negotiate", tags=["negotiate"])


@negotiate_router.post("/simulate", response_model=NegotiateResult)
def simulate(body: NegotiateRequest, _user=Depends(get_current_user)):
    return simulate_deal(body)


# ─── AI Recommendations ────────────────────────────────────────────────────

recommendations_router = APIRouter(prefix="/recommendations", tags=["recommendations"])

_RECS = {
    "Premium Loyalists": "Engage with exclusive Centurion events and concierge upgrades to maintain premium loyalty.",
    "Standard Members": "Introduce milestone bonuses at the 18-month mark to convert Standard members to Premium tier.",
    "Value Seekers": "Offer double points on recurring spend categories to deepen Value Seeker engagement.",
    "At-Risk Members": "Activate retention campaign — 45-day re-engagement window detected for At-Risk cohort.",
}


@recommendations_router.get("")
def get_recommendations(_user=Depends(get_current_user)):
    return [{"segment": k, "recommendation": v} for k, v in _RECS.items()]
