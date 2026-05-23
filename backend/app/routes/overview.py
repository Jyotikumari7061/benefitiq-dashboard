from fastapi import APIRouter, Depends
from app.middleware.auth import get_current_user
from app.schemas.schemas import OverviewResponse, KPITile, RevenueDataPoint

router = APIRouter(prefix="/overview", tags=["overview"])


@router.get("", response_model=OverviewResponse)
def get_overview(_user=Depends(get_current_user)):
    kpis = [
        KPITile(label="Total revenue", value="$55.7M", change="+14.2%", trend="up", icon="cash"),
        KPITile(label="Active partners", value="247", change="+8 this qtr", trend="up", icon="building-store"),
        KPITile(label="Loyalty members", value="3.2M", change="+18.6%", trend="up", icon="users"),
        KPITile(label="Avg benefit score", value="87.3", change="+3.2 pts", trend="up", icon="star"),
    ]

    revenue_series = [
        RevenueDataPoint(month="Jan", actual=38.2, target=35.0),
        RevenueDataPoint(month="Feb", actual=41.5, target=38.0),
        RevenueDataPoint(month="Mar", actual=39.8, target=40.0),
        RevenueDataPoint(month="Apr", actual=44.1, target=42.0),
        RevenueDataPoint(month="May", actual=42.7, target=43.0),
        RevenueDataPoint(month="Jun", actual=46.3, target=45.0),
        RevenueDataPoint(month="Jul", actual=43.9, target=46.0),
        RevenueDataPoint(month="Aug", actual=48.2, target=47.0),
        RevenueDataPoint(month="Sep", actual=51.4, target=49.0),
        RevenueDataPoint(month="Oct", actual=49.8, target=50.0),
        RevenueDataPoint(month="Nov", actual=53.1, target=51.0),
        RevenueDataPoint(month="Dec", actual=55.7, target=53.0),
    ]

    return OverviewResponse(kpis=kpis, revenue_series=revenue_series)
