function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.77 7.73L23 22h-6.1l-4.77-6.6L6.35 22H3.2l7.24-8.27L1 2h6.25l4.3 6 5.35-6z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mt-6 w-full max-w-6xl px-4 pb-8 pt-3 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/40 bg-white/60 px-4 py-4 text-sm text-slate-600 shadow-soft backdrop-blur-lg dark:border-cyan-400/20 dark:bg-slate-900/60 dark:text-slate-300 sm:flex-row sm:items-center">
        <p>Built for awareness &amp; education</p>
        <a
          href="https://x.com/TirtaVEX"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/75 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 dark:border-cyan-400/20 dark:bg-slate-950/45 dark:text-cyan-100"
        >
          <XIcon />
          TirtaVEX
        </a>
      </div>
    </footer>
  );
}
