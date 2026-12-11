import React from "react";
import { Link, useLocation } from "react-router-dom";

const nav = [
  { to: "/", label: "Dashboard" },
  { to: "/datasets", label: "Datasets" },
  { to: "/ontology", label: "Ontology" },
  { to: "/graph", label: "Graph Explorer" },
  { to: "/entity-resolution", label: "Entity Resolution" },
  { to: "/sparql", label: "SPARQL" },
  { to: "/search", label: "Semantic Search" },
  { to: "/provenance", label: "Provenance" },
  { to: "/analytics", label: "Analytics" }
];

export function Layout({ children }: { children: React.ReactNode }) {
  const loc = useLocation();
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-agro-900 text-agro-50 flex flex-col">
        <div className="px-5 py-5 border-b border-agro-700">
          <h1 className="font-semibold text-lg tracking-tight">AgroGraph</h1>
          <p className="text-xs text-agro-300 mt-1">Semantic Data Integration</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`block px-3 py-2 rounded-md text-sm transition ${
                loc.pathname === n.to
                  ? "bg-agro-700 text-white"
                  : "text-agro-100 hover:bg-agro-800"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="px-4 py-4 text-xs text-agro-400 border-t border-agro-700">
          v0.1.0 · Research prototype
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-6 py-6">{children}</div>
      </main>
    </div>
  );
}
