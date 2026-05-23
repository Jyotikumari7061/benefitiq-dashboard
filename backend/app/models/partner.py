from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from app.database.engine import Base


class Partner(Base):
    __tablename__ = "partners"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, index=True)
    tier = Column(String, nullable=False)        # Platinum | Gold | Silver | Bronze
    score = Column(Integer, nullable=False)       # Composite 0–100
    revenue = Column(Float, nullable=False)       # In $M
    growth = Column(Float, nullable=False)        # YoY % (can be negative)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
