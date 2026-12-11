export default function Datasets() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-stone-800">Datasets</h2>
      <p className="text-stone-600 text-sm">Upload CSV/JSON, preview schemas, configure mappings, and run ingestion jobs. (API integration pending.)</p>
      <div className="bg-white border border-dashed border-stone-300 rounded-lg p-8 text-center text-stone-500 text-sm">
        Dataset management UI will connect to <code className="font-mono text-xs">/api/datasets</code> and <code className="font-mono text-xs">/api/ingestion/*</code>.
      </div>
    </div>
  );
}
