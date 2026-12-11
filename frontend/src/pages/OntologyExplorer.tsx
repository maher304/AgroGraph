export default function OntologyExplorer() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-stone-800">Ontology Explorer</h2>
      <p className="text-stone-600 text-sm">Browse classes and properties from <code className="font-mono text-xs">ontology/agrograph.ttl</code>.</p>
      <div className="bg-white border border-stone-200 rounded-lg p-6 text-sm text-stone-600">
        Connect to <code className="font-mono text-xs">/api/ontology</code> to list classes/properties.
      </div>
    </div>
  );
}
