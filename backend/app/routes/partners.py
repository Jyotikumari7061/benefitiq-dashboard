from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database.engine import get_db
from app.models.partner import Partner
from app.schemas.schemas import PartnerOut
from app.middleware.auth import get_current_user
from typing import Optional

router = APIRouter(prefix="/partners", tags=["partners"])


@router.get("", response_model=list[PartnerOut])
def list_partners(
    sort_by: Optional[str] = Query("score", regex="^(score|revenue|growth|name)$"),
    order: Optional[str] = Query("desc", regex="^(asc|desc)$"),
    tier: Optional[str] = None,
    db: Session = Depends(get_db),
    _user=Depends(get_current_user),
):
    q = db.query(Partner)
    if tier:
        q = q.filter(Partner.tier == tier)

    col = getattr(Partner, sort_by, Partner.score)
    q = q.order_by(col.desc() if order == "desc" else col.asc())
    return q.all()


@router.get("/{partner_id}", response_model=PartnerOut)
def get_partner(
    partner_id: int,
    db: Session = Depends(get_db),
    _user=Depends(get_current_user),
):
    partner = db.query(Partner).filter(Partner.id == partner_id).first()
    if not partner:
        raise HTTPException(status_code=404, detail="Partner not found")
    return partner
