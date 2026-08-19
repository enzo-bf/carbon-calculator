from pydantic import BaseModel


class Settings(BaseModel):
    app_name: str = "Carbon Calculator API"
    environment: str = "development"


settings = Settings()