import pytest
from app.services.ontology.loader import load_ontology_graph


def test_load_ontology_graph():
    g = load_ontology_graph()
    # basic sanity: should have some triples and contain agro namespace usage
    assert len(g) > 0
    # check a known class IRI string present
    assert any("ScientificEntity" in str(s) for s in g.subjects())
