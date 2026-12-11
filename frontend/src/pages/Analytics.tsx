export default function Analytics() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-stone-800">Analytics</h2>
      <p className="text-stone-600 text-sm">Dataset composition, entity distribution, validation and ER statistics (real data).</p>
      <div className="bg-white border border-stone-200 rounded-lg p-6 text-sm text-stone-600">
        Connect to <code className="font-mono text-xs">/api/analytics/overview</code>.
      </div>
    </div>
  );
}
