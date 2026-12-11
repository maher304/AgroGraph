export default function SemanticSearch() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-stone-800">Semantic Search</h2>
      <p className="text-stone-600 text-sm">Search entities by keywords, RDF properties, or semantic similarity.</p>
      <input
        className="w-full max-w-xl border border-stone-300 rounded-md px-3 py-2 text-sm"
        placeholder="e.g. wheat germplasm from France"
      />
      <p className="text-xs text-stone-500">Connect to <code className="font-mono">/api/search</code> and <code className="font-mono">/api/search/semantic</code>.</p>
    </div>
  );
}
