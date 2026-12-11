import { useQuery } from "@tanstack/react-query";
import { fetchHealth } from "../services/api";

export default function Dashboard() {
  const { data, isLoading, error } = useQuery({ queryKey: ["health"], queryFn: fetchHealth });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-stone-800">Dashboard</h2>
        <p className="text-stone-600 mt-1 text-sm">Overview of AgroGraph platform status.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-stone-500">API Health</p>
          {isLoading && <p className="mt-2 text-stone-700">Checking…</p>}
          {error && <p className="mt-2 text-red-600 text-sm">Backend not reachable.</p>}
          {data && (
            <p className="mt-2 text-agro-700 font-medium">
              {data.status === "ok" ? "Operational" : "Degraded"}
            </p>
          )}
        </div>
        <div className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-stone-500">Datasets</p>
          <p className="mt-2 text-2xl font-semibold text-stone-800">—</p>
          <p className="text-xs text-stone-500 mt-1">Connect ingestion API</p>
        </div>
        <div className="bg-white border border-stone-200 rounded-lg p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-stone-500">RDF Triples</p>
          <p className="mt-2 text-2xl font-semibold text-stone-800">—</p>
          <p className="text-xs text-stone-500 mt-1">Connect RDF stats API</p>
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-lg p-5 shadow-sm">
        <h3 className="font-medium text-stone-800">Getting started</h3>
        <ul className="mt-3 list-disc list-inside text-sm text-stone-600 space-y-1">
          <li>Start backend and Postgres (see README / docker-compose).</li>
          <li>Upload datasets in Datasets page (to be implemented).</li>
          <li>Explore ontology, run SPARQL, and inspect the graph.</li>
        </ul>
      </div>
    </div>
  );
}
