"""Seed the database with sample BenefitIQ data for development/demo."""
from app.database.engine import SessionLocal, engine, Base
from app.models.partner import Partner
from app.models.segment import CustomerSegment
from app.models.merchant import Merchant
from app.models.user import User
from app.utils.security import hash_password


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Seed demo admin user
        if not db.query(User).filter(User.email == "admin@benefitiq.com").first():
            db.add(User(
                email="admin@benefitiq.com",
                hashed_password=hash_password("demo1234"),
                full_name="Demo Admin",
                role="admin",
            ))

        # Seed partners
        if db.query(Partner).count() == 0:
            partners = [
                Partner(name="Marriott", tier="Platinum", score=94, revenue=12.4, growth=8.2),
                Partner(name="Delta Air Lines", tier="Platinum", score=91, revenue=10.8, growth=5.7),
                Partner(name="Hilton Hotels", tier="Gold", score=88, revenue=9.2, growth=3.1),
                Partner(name="Hertz", tier="Gold", score=82, revenue=7.6, growth=-1.2),
                Partner(name="Uber", tier="Silver", score=79, revenue=6.1, growth=12.4),
                Partner(name="DoorDash", tier="Silver", score=76, revenue=5.4, growth=18.7),
                Partner(name="Peloton", tier="Bronze", score=71, revenue=3.8, growth=-4.3),
                Partner(name="Netflix", tier="Bronze", score=68, revenue=2.9, growth=2.1),
            ]
            db.add_all(partners)

        # Seed customer segments
        if db.query(CustomerSegment).count() == 0:
            segments = [
                CustomerSegment(name="Premium Loyalists", percentage=28, avg_spend=8400,
                                growth=12.0, churn_risk="Low", member_count=892000,
                                color="#c9963a"),
                CustomerSegment(name="Standard Members", percentage=35, avg_spend=3200,
                                growth=4.0, churn_risk="Medium", member_count=1100000,
                                color="#378ADD"),
                CustomerSegment(name="Value Seekers", percentage=22, avg_spend=1800,
                                growth=8.0, churn_risk="Low", member_count=703000,
                                color="#2da44e"),
                CustomerSegment(name="At-Risk Members", percentage=15, avg_spend=950,
                                growth=-6.0, churn_risk="High", member_count=480000,
                                color="#c93c37"),
            ]
            db.add_all(segments)

        # Seed merchants
        if db.query(Merchant).count() == 0:
            merchants = [
                Merchant(name="SpotifyGo", category="Entertainment", score=87, growth=34.0, potential="High"),
                Merchant(name="AeroFresh", category="Travel", score=82, growth=28.0, potential="High"),
                Merchant(name="MedPulse", category="Health", score=79, growth=22.0, potential="Medium"),
                Merchant(name="GreenEats", category="F&B", score=74, growth=19.0, potential="Medium"),
                Merchant(name="QuikFix", category="Services", score=71, growth=11.0, potential="Medium"),
                Merchant(name="NanoMart", category="Retail", score=68, growth=15.0, potential="Low"),
            ]
            db.add_all(merchants)

        db.commit()
        print("✓ Database seeded successfully")

    except Exception as e:
        db.rollback()
        print(f"✗ Seed error: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
