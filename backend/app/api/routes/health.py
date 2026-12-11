from fastapi import APIRouter
from app.core.config import get_settings
import os

router = APIRouter()
settings = get_settings()


@router.get("/health")
def health_check():
    rdf_ok = False
    try:
        rdf_ok = os.path.exists(settings.rdf_graph_path) or os.path.exists(settings.ontology_path)
    except Exception:
        rdf_ok = False
    return {
        "status": "ok",
        "service": "AgroGraph API",
        "env": settings.env,
        "rdf_store_configured": rdf_ok,
    }
