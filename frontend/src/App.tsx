import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Datasets from "./pages/Datasets";
import OntologyExplorer from "./pages/OntologyExplorer";
import GraphExplorer from "./pages/GraphExplorer";
import EntityResolution from "./pages/EntityResolution";
import SparqlWorkbench from "./pages/SparqlWorkbench";
import SemanticSearch from "./pages/SemanticSearch";
import Provenance from "./pages/Provenance";
import Analytics from "./pages/Analytics";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/datasets" element={<Datasets />} />
        <Route path="/ontology" element={<OntologyExplorer />} />
        <Route path="/graph" element={<GraphExplorer />} />
        <Route path="/entity-resolution" element={<EntityResolution />} />
        <Route path="/sparql" element={<SparqlWorkbench />} />
        <Route path="/search" element={<SemanticSearch />} />
        <Route path="/provenance" element={<Provenance />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </Layout>
  );
}
