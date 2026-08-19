VEHICLE_FACTORS = {
    "car": 0.192,
    "motorcycle": 0.103,
    "bus": 0.089,
    "truck": 0.768,
    "van": 0.215,
    "hybrid": 0.090,
    "electric": 0.030,
}


def calculate_emission(distance: float, vehicle: str) -> tuple[float, float]:
    try:
        factor = VEHICLE_FACTORS[vehicle]
    except KeyError as error:
        raise ValueError("Tipo de veiculo invalido") from error
    return factor, distance * factor
