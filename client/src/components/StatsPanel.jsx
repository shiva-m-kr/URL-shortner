import { useState } from "react";
import { Search, MousePointerClick, CalendarClock, Link2, Loader2 } from "lucide-react";
import { getUrlAnalytics, ApiError } from "../lib/api";

function extractShortCode(input) {
  const trimmed = input.trim();
  if (!trimmed) return "";
  // allow pasting either the bare code or the full short URL
  const pieces = trimmed.split("/").filter(Boolean);
  return pieces[pieces.length - 1];
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function StatsPanel({ showToast }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const handleLookup = async (e) => {
    e.preventDefault();
    const code = extractShortCode(query);

    if (!code) {
      setError("Enter a short code or short link first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await getUrlAnalytics(code);
      setData(res.data);
    } catch (err) {
      setData(null);
      const message = err instanceof ApiError ? err.message : "Couldn't reach the server.";
      setError(message);
      showToast(message, "warning");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="stats" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="grid gap-8 rounded-3xl bg-ink px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-light">
            <MousePointerClick size={13} strokeWidth={2.5} />
            Live analytics
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            Check any link's performance
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
            Drop in a short code or full short link and see its real click count,
            straight from the database — no waiting, no estimates.
          </p>

          <form onSubmit={handleLookup} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Link2 size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. r8XkLz"
                className="w-full rounded-full border border-white/15 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-emerald focus:ring-4 focus:ring-emerald/20"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-full bg-emerald px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-dark disabled:opacity-70"
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : <Search size={15} strokeWidth={2.5} />}
              Check
            </button>
          </form>
          {error && <p className="mt-2 text-sm font-medium text-amber-300">{error}</p>}
        </div>

        {/* result card */}
        <div className="rounded-2xl bg-white p-6 shadow-xl">
          {!data ? (
            <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-canvas-dim text-muted">
                <MousePointerClick size={20} />
              </span>
              <p className="text-sm text-muted">Look up a link to see its stats here.</p>
            </div>
          ) : (
            <div>
              <p className="truncate text-xs font-medium text-muted">{data.originalUrl}</p>
              <div className="mt-3 flex items-end gap-2">
                <span className="font-display text-4xl font-extrabold text-ink">{data.clicks}</span>
                <span className="mb-1 text-sm font-medium text-muted">
                  total {data.clicks === 1 ? "click" : "clicks"}
                </span>
              </div>
              <div className="mt-5 space-y-2 border-t border-ink/5 pt-4 text-sm text-ink-soft">
                <div className="flex items-center gap-2">
                  <CalendarClock size={15} className="text-emerald-dark" />
                  Created {formatDate(data.createdAt)}
                </div>
                <div className="flex items-center gap-2">
                  <CalendarClock size={15} className="text-sky" />
                  Last click {formatDate(data.updatedAt)}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
