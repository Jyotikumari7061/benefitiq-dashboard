from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from app.database.engine import Base


class Merchant(Base):
    __tablename__ = "merchants"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    category = Column(String, nullable=False)
    score = Column(Integer, nullable=False)       # Radar score 0–100
    growth = Column(Float, nullable=False)        # MoM % growth
    potential = Column(String, nullable=False)    # High | Medium | Low
    created_at = Column(DateTime(timezone=True), server_default=func.now())
