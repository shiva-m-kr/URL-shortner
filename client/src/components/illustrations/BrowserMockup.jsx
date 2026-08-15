import { Copy, Check } from "lucide-react";

/**
 * Shows the actual result of the shorten form. When `result` is null it
 * displays a placeholder example; once the user shortens a link, this
 * mockup becomes the real result card (no separate "fake" demo state).
 */
export default function BrowserMockup({ result, onCopy, copied }) {
  const displayShort = result ? result.shortUrl.replace(/^https?:\/\//, "") : "shrt.ly/xxxxxx";
  const displayOriginal = result ? result.originalUrl : "https://example.com/your-long-link";

  return (
    <div className="relative">
      {/* floating chain badge */}
      <div className="absolute -top-6 -left-6 z-10 hidden h-14 w-14 items-center justify-center rounded-2xl bg-sky text-white shadow-lg shadow-sky/30 sm:flex animate-[float-slow_5s_ease-in-out_infinite]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M9.5 14.5 14.5 9.5" />
          <path d="M11 6.5 12.6 4.9a3.6 3.6 0 0 1 5.1 5.1L16 11.6" />
          <path d="M13 17.5 11.4 19.1a3.6 3.6 0 0 1-5.1-5.1L8 12.4" />
        </svg>
      </div>

      {/* paper plane, only animates right after a successful shorten */}
      {result && (
        <svg
          key={result.shortCode}
          className="absolute -top-4 right-10 z-20 text-sky animate-[paper-plane_0.9s_ease-out]"
          width="22" height="22" viewBox="0 0 24 24" fill="currentColor"
        >
          <path d="M2 12 21 3l-4.5 18-6-6.5L2 12Z" />
        </svg>
      )}

      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl shadow-ink/10 ring-1 ring-ink/5">
        {/* title bar */}
        <div className="flex items-center gap-1.5 bg-ink px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        </div>

        <div className="space-y-3 p-5">
          {/* address bar showing the long url typed in */}
          <div className="truncate rounded-lg bg-canvas-dim px-3.5 py-2.5 font-body text-sm text-muted">
            {displayOriginal}
          </div>

          {/* result capsule */}
          <div className="flex items-center justify-between rounded-lg border-2 border-emerald-light bg-emerald-light/40 px-3.5 py-3">
            <span className="truncate font-display text-lg font-semibold text-emerald-dark">
              {displayShort}
            </span>
            <button
              onClick={onCopy}
              disabled={!result}
              className="ml-3 flex shrink-0 h-9 w-9 items-center justify-center rounded-full bg-emerald text-white transition hover:bg-emerald-dark disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Copy short link"
            >
              {copied ? <Check size={16} strokeWidth={2.5} /> : <Copy size={15} strokeWidth={2.25} />}
            </button>
          </div>
        </div>
      </div>

      {/* decorative plants, echoing the reference mock */}
      <svg className="absolute -bottom-5 -left-8 hidden w-16 opacity-90 sm:block" viewBox="0 0 60 90" fill="none">
        <path d="M30 90V45" stroke="#0a8f52" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 55C18 50 10 38 12 22c14 4 20 16 18 33Z" fill="#10b76a" />
        <path d="M30 45C42 40 50 28 48 12c-14 4-20 16-18 33Z" fill="#0a8f52" />
      </svg>
    </div>
  );
}
