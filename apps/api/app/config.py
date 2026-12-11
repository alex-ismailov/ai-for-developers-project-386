from urllib.parse import quote_plus

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(extra="ignore")

    database_host: str = "calendar-db"
    database_username: str = "postgres"
    database_password: str = "postgres"
    database_name: str = "calendar_dev"

    # Test/E2E time seam (spec #12): an ISO 8601 UTC instant that pins
    # `clock.get_now`. Unset in normal runs.
    now_override: str | None = None

    @property
    def database_url(self) -> str:
        user = quote_plus(self.database_username)
        password = quote_plus(self.database_password)
        return (
            f"postgresql+psycopg://{user}:{password}"
            f"@{self.database_host}/{self.database_name}"
        )


settings = Settings()
