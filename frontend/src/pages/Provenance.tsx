export default function Provenance() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-stone-800">Provenance Explorer</h2>
      <p className="text-stone-600 text-sm">Trace entities to source datasets, ingestion activities, and review decisions.</p>
      <div className="bg-white border border-stone-200 rounded-lg p-6 text-sm text-stone-600">
        Connect to <code className="font-mono text-xs">/api/provenance/&#123;entity_id&#125;</code>.
      </div>
    </div>
  );
}
