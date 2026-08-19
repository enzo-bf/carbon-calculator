import unicodedata


MOCK_ROUTES = {
    ("sorocaba", "sao paulo"): 102,
    ("campinas", "sao paulo"): 96,
    ("sorocaba", "campinas"): 87,
    ("sao paulo", "santos"): 72,
    ("jundiai", "sao paulo"): 58,
    ("campinas", "jundiai"): 43,
}


def get_mock_distance(origin: str, destination: str) -> float | None:
    key = (_normalize(origin), _normalize(destination))
    return MOCK_ROUTES.get(key)


def _normalize(value: str) -> str:
    return "".join(
        character for character in unicodedata.normalize("NFD", value.strip().lower())
        if unicodedata.category(character) != "Mn"
    )
