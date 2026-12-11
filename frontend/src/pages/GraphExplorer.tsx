export default function GraphExplorer() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-stone-800">Knowledge Graph Explorer</h2>
      <p className="text-stone-600 text-sm">Visualize RDF entities and relationships (React Flow / Cytoscape). Real data from API.</p>
      <div className="bg-white border border-stone-200 rounded-lg p-6 h-96 flex items-center justify-center text-stone-500 text-sm">
        Graph canvas will load from <code className="font-mono text-xs">/api/entities</code> and relationship endpoints.
      </div>
    </div>
  );
}
