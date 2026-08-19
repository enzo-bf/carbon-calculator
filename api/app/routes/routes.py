from fastapi import APIRouter, HTTPException

from app.models.schemas import RouteRequest, RouteResponse
from app.services.route_service import get_mock_distance

router = APIRouter()


@router.post("/route", response_model=RouteResponse)
def route(payload: RouteRequest) -> RouteResponse:
    distance = get_mock_distance(payload.origin, payload.destination)
    if distance is None:
        raise HTTPException(status_code=404, detail="Rota nao encontrada")
    return RouteResponse(distance=distance)
