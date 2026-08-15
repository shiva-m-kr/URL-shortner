import { ChainLink } from "./illustrations/Blobs";

export default function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald text-white">
            <ChainLink className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-bold text-ink">
            snip<span className="text-emerald-dark">ly</span>
          </span>
        </a>
        <p className="text-xs text-muted">Built with the MERN stack · links redirect through your own server.</p>
      </div>
    </footer>
  );
}
