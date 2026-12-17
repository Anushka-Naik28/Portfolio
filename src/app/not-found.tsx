export default function NotFound() {
  return (
    <div className="min-h-screen pastel-universe-bg flex flex-col items-center justify-center px-4 text-center">
      <p className="text-lavender font-mono text-xs uppercase tracking-widest mb-2">404 · Lost in Orbit</p>
      <h1 className="font-display font-bold text-4xl text-cream mb-3">Page Not Found</h1>
      <p className="text-cream/75 text-sm mb-6">This corner of the universe hasn&apos;t been charted yet.</p>
      <a
        href="/"
        className="px-6 py-2.5 rounded-xl font-semibold text-sm text-navy-deep"
        style={{ background: 'linear-gradient(135deg, #ede9fe, #bae6fd)' }}
      >
        ← Return to Anushka&apos;s Universe
      </a>
    </div>
  );
}
