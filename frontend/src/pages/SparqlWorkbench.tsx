export default function SparqlWorkbench() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-stone-800">SPARQL Workbench</h2>
      <p className="text-stone-600 text-sm">Run read-only SPARQL queries against the AgroGraph RDF store.</p>
      <textarea
        className="w-full h-40 border border-stone-300 rounded-md p-3 font-mono text-sm bg-white"
        placeholder={`PREFIX agro: <https://agrograph.org/ontology#>\nSELECT ?s ?p ?o WHERE { ?s ?p ?o } LIMIT 20`}
      />
      <button className="px-4 py-2 bg-agro-700 text-white rounded-md text-sm hover:bg-agro-800">
        Execute (API pending)
      </button>
      <div className="bg-stone-100 border border-stone-200 rounded-md p-4 text-sm text-stone-600">
        Results table will appear here.
      </div>
    </div>
  );
}
