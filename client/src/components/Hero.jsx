import { useState } from "react";
import { Link2, ArrowRight, Loader2 } from "lucide-react";
import { shortenUrl, getUrlAnalytics, ApiError } from "../lib/api";
import BrowserMockup from "./illustrations/BrowserMockup";
import { HeroBlobs } from "./illustrations/Blobs";
import PersonLaptop from "./illustrations/PersonLaptop";

function timeAgo(dateString) {
  const seconds = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function Hero({ showToast }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [meta, setMeta] = useState(null); // { clicks, createdAt }
  const [copied, setCopied] = useState(false);
  const [fieldError, setFieldError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldError("");

    const trimmed = url.trim();
    if (!trimmed) {
      setFieldError("Paste a URL to shorten it.");
      showToast("Please enter a valid URL", "warning");
      return;
    }

    setLoading(true);
    showToast("Shortening your link…", "info", 1500);

    try {
      const res = await shortenUrl(trimmed);
      setResult(res.data);
      setCopied(false);

      // pull authoritative click / created-at data for the capsule footer
      try {
        const details = await getUrlAnalytics(res.data.shortCode);
        setMeta(details.data);
      } catch {
        setMeta(null);
      }

      showToast(
        res.message === "URL already shortened" ? "You've already shortened this one" : "Short link created",
        "success"
      );
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't reach the server. Is it running?";
      setFieldError(message);
      showToast(message, "warning");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      showToast("Link copied to clipboard!", "success", 2000);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast("Couldn't copy — select and copy manually", "warning");
    }
  };

  return (
    <section id="top" className="relative overflow-hidden">
      <HeroBlobs />

      <div className="mx-auto grid max-w-6xl gap-14 px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pt-24">
        {/* left: copy + form */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-light px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-dark">
            <Link2 size={13} strokeWidth={2.5} />
            Free link shortener
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            Long links,
            <br />
            <span className="text-emerald-dark">shortened in a second.</span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Paste any link, get a short one back instantly, and see exactly how many
            people clicked it — no sign-up required.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 max-w-lg" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Link2
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="text"
                  inputMode="url"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (fieldError) setFieldError("");
                  }}
                  placeholder="Paste your long URL here…"
                  aria-label="Long URL to shorten"
                  aria-invalid={Boolean(fieldError)}
                  className={`w-full rounded-full border bg-white py-3.5 pl-11 pr-4 text-sm text-ink placeholder:text-muted/70 shadow-sm outline-none transition focus:border-emerald focus:ring-4 focus:ring-emerald-light ${
                    fieldError ? "border-red-300" : "border-ink/10"
                  }`}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald/25 transition hover:bg-emerald-dark disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <ArrowRight size={16} strokeWidth={2.5} />
                )}
                {loading ? "Shortening" : "Shorten"}
              </button>
            </div>
            {fieldError && <p className="mt-2 pl-2 text-sm font-medium text-red-500">{fieldError}</p>}
          </form>

          <div className="mt-6 flex items-center gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> No account needed
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-sky" /> Click analytics built in
            </span>
          </div>
        </div>

        {/* right: illustration + live result mockup */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:mx-0 lg:justify-self-end">
          <PersonLaptop className="absolute -bottom-6 -right-10 hidden w-32 sm:block lg:-right-6" />
          <BrowserMockup result={result} meta={meta} onCopy={handleCopy} copied={copied} />
        </div>
      </div>

      {result && meta && (
        <div className="mx-auto -mt-6 max-w-6xl px-5 pb-6 sm:px-8">
          <p className="text-center text-xs text-muted sm:text-left">
            {meta.clicks} total {meta.clicks === 1 ? "click" : "clicks"} · created {timeAgo(meta.createdAt)}
          </p>
        </div>
      )}
    </section>
  );
}
