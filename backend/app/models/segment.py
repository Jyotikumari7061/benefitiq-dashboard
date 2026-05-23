from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from app.database.engine import Base


class CustomerSegment(Base):
    __tablename__ = "customer_segments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    percentage = Column(Integer, nullable=False)
    avg_spend = Column(Integer, nullable=False)
    growth = Column(Float, nullable=False)
    churn_risk = Column(String, nullable=False)   # Low | Medium | High
    member_count = Column(Integer, nullable=False)
    color = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
