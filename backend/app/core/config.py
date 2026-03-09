"""
Application Configuration.

Business context: Centralized settings loaded from environment variables.
Uses pydantic-settings for validation and type safety.
"""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Application settings loaded from environment variables.

    Args:
        PROJECT_NAME: Display name for the API.
        VERSION: Current API version.
        DATABASE_URL: PostgreSQL connection string.
        JWT_SECRET: Secret key for JWT token signing.
        JWT_ALGORITHM: Algorithm for JWT encoding.
        JWT_EXPIRATION_MINUTES: Token expiration time.
        ANTHROPIC_API_KEY: API key for Claude Agent SDK.
        ALLOWED_ORIGINS: CORS allowed origins.
    """

    PROJECT_NAME: str = "BATUTA AI"
    VERSION: str = "0.1.0"
    DATABASE_URL: str = "postgresql://batuta:batuta_dev@localhost:5432/batuta_ai"
    JWT_SECRET: str = "change-me-in-production"
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRATION_MINUTES: int = 60
    ANTHROPIC_API_KEY: str = ""
    ALLOWED_ORIGINS: list[str] = ["http://localhost:3000"]

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
