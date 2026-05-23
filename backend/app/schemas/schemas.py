from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


# ─── Auth ──────────────────────────────────────────────────────────────────

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class UserOut(BaseModel):
    id: int
    email: str
    full_name: Optional[str]
    role: str
    is_active: bool
    created_at: datetime

    model_config = {"from_attributes": True}


# ─── Partner ───────────────────────────────────────────────────────────────

class PartnerOut(BaseModel):
    id: int
    name: str
    tier: str
    score: int
    revenue: float
    growth: float

    model_config = {"from_attributes": True}


# ─── Segment ───────────────────────────────────────────────────────────────

class SegmentOut(BaseModel):
    id: int
    name: str
    percentage: int
    avg_spend: int
    growth: float
    churn_risk: str
    member_count: int
    color: str

    model_config = {"from_attributes": True}


# ─── Merchant ──────────────────────────────────────────────────────────────

class MerchantOut(BaseModel):
    id: int
    name: str
    category: str
    score: int
    growth: float
    potential: str

    model_config = {"from_attributes": True}


# ─── Negotiation Simulator ─────────────────────────────────────────────────

class NegotiateRequest(BaseModel):
    duration_months: int       # 6–60
    revenue_share_pct: float   # 5–35
    tier_commitment: int       # 1–5
    customer_coverage_pct: float  # 10–100

class NegotiateResult(BaseModel):
    projected_roi_pct: float
    risk_score: int
    breakeven_months: int
    net_margin_pct: float
    estimated_reach: int
    recommendation: str


# ─── Overview ──────────────────────────────────────────────────────────────

class KPITile(BaseModel):
    label: str
    value: str
    change: str
    trend: str   # "up" | "down"
    icon: str

class RevenueDataPoint(BaseModel):
    month: str
    actual: float
    target: float

class OverviewResponse(BaseModel):
    kpis: list[KPITile]
    revenue_series: list[RevenueDataPoint]
