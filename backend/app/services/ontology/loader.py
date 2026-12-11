from pathlib import Path
from rdflib import Graph
from app.core.config import get_settings


def load_ontology_graph() -> Graph:
    settings = get_settings()
    path = Path(settings.ontology_path)
    if not path.exists():
        raise FileNotFoundError(f"Ontology file not found: {path}")
    g = Graph()
    g.parse(path.as_posix(), format="turtle")
    return g
