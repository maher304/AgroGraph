export default function EntityResolution() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-stone-800">Entity Resolution</h2>
      <p className="text-stone-600 text-sm">Review candidate matches, scores, and explanations. Never auto-merge uncertain pairs.</p>
      <div className="bg-white border border-stone-200 rounded-lg p-6 text-sm text-stone-600">
        Will integrate with <code className="font-mono text-xs">/api/entity-resolution/*</code>.
      </div>
    </div>
  );
}
