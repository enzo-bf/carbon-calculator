from pydantic import BaseModel, Field


class CalculateRequest(BaseModel):
    distance: float = Field(gt=0)
    vehicle: str


class CalculateResponse(BaseModel):
    distance: float
    factor: float
    emission: float


class RouteRequest(BaseModel):
    origin: str = Field(min_length=1)
    destination: str = Field(min_length=1)


class RouteResponse(BaseModel):
    distance: float
