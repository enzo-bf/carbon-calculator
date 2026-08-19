from fastapi import APIRouter, HTTPException

from app.models.schemas import CalculateRequest, CalculateResponse
from app.services.emission_service import calculate_emission

router = APIRouter()


@router.post("/calculate", response_model=CalculateResponse)
def calculate(payload: CalculateRequest) -> CalculateResponse:
    try:
        factor, emission = calculate_emission(payload.distance, payload.vehicle)
    except ValueError as error:
        raise HTTPException(status_code=422, detail=str(error)) from error
    return CalculateResponse(distance=payload.distance, factor=factor, emission=emission)
