from app.schemas.schemas import NegotiateRequest, NegotiateResult


def simulate_deal(req: NegotiateRequest) -> NegotiateResult:
    """
    Pure-function business logic for the negotiation simulator.
    Kept here (not in the route) so it can be unit-tested independently.
    """
    d = req.duration_months
    sh = req.revenue_share_pct
    ti = req.tier_commitment
    cv = req.customer_coverage_pct

    # ROI model: weighted contribution of each variable, capped at 40%
    raw_roi = (
        (d / 24) * 13.8 +
        (sh / 20) * 8.2 +
        (ti / 5) * 6.0 +
        (cv / 100) * 9.8
    )
    projected_roi = round(min(raw_roi, 40.0), 1)

    # Risk score: higher share + shorter duration + high coverage = lower risk
    raw_risk = 100 - sh * 1.4 - d * 0.7 + cv * 0.35
    risk_score = max(8, min(92, round(raw_risk)))

    breakeven_months = max(1, round(d * 0.38))
    net_margin = round(projected_roi * 0.62, 1)
    estimated_reach = round(cv * 31_000)

    if projected_roi >= 25:
        rec = "Strong deal — proceed. ROI clears the 25% Priority Partner threshold."
    elif projected_roi >= 15:
        rec = "Solid foundation. Consider increasing revenue share to 22%+ to unlock Priority status."
    elif projected_roi >= 8:
        rec = "Below target. Extend duration or increase tier commitment to improve returns."
    else:
        rec = "Weak deal — restructure required before committing."

    return NegotiateResult(
        projected_roi_pct=projected_roi,
        risk_score=risk_score,
        breakeven_months=breakeven_months,
        net_margin_pct=net_margin,
        estimated_reach=estimated_reach,
        recommendation=rec,
    )
