from pydantic_settings import BaseSettings
from functools import lru_cache
from typing import List


class Settings(BaseSettings):
    app_name: str = "AgroGraph API"
    env: str = "development"
    log_level: str = "INFO"

    backend_host: str = "0.0.0.0"
    backend_port: int = 8000
    cors_origins: str = "http://localhost:5173,http://localhost:3000"

    database_url: str = "postgresql+psycopg2://agrograph:agrograph_secret@localhost:5432/agrograph"

    ontology_path: str = "../ontology/agrograph.ttl"
    ontology_base_uri: str = "https://agrograph.org/ontology#"
    resource_base_uri: str = "https://agrograph.org/resource/"
    rdf_store_dir: str = "../data/rdf"
    rdf_graph_path: str = "../data/rdf/agrograph.ttl"

    sparql_max_results: int = 1000
    sparql_timeout_seconds: int = 10

    embedding_enabled: bool = False
    embedding_model: str = "sentence-transformers/all-MiniLM-L6-v2"
    faiss_enabled: bool = False

    api_key: str = "change-me-in-production"

    class Config:
        env_file = ".env"
        extra = "ignore"

    def cors_origins_list(self) -> List[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
