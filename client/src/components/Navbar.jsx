import { ChainLink } from "./illustrations/Blobs";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-canvas/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald text-white">
            <ChainLink className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            snip<span className="text-emerald-dark">ly</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 sm:flex">
          <a href="#features" className="text-sm font-medium text-ink-soft transition hover:text-ink">
            Features
          </a>
          <a href="#stats" className="text-sm font-medium text-ink-soft transition hover:text-ink">
            Analytics
          </a>
          <a href="#why" className="text-sm font-medium text-ink-soft transition hover:text-ink">
            Why sniply
          </a>
        </div>

        <a
          href="#top"
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink-soft"
        >
          Shorten a link
        </a>
      </nav>
    </header>
  );
}
