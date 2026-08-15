import { Link2, BarChart3, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    icon: Link2,
    title: "Shorten",
    desc: "Turn long, messy links into short ones in a second — just paste and go.",
    accent: "sky",
  },
  {
    icon: BarChart3,
    title: "Track",
    desc: "Every click is counted automatically, so you always know what's landing.",
    accent: "emerald",
  },
  {
    icon: ShieldCheck,
    title: "Secure",
    desc: "Only valid http & https links are accepted, keeping your redirects clean.",
    accent: "ink",
  },
];

const ACCENTS = {
  sky: "bg-sky-light text-sky",
  emerald: "bg-emerald-light text-emerald-dark",
  ink: "bg-ink/5 text-ink",
};

export default function FeatureCards() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="grid gap-5 sm:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, desc, accent }) => (
          <div
            key={title}
            className="rounded-2xl border border-ink/5 bg-white p-6 shadow-sm shadow-ink/[0.03] transition hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5"
          >
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${ACCENTS[accent]}`}>
              <Icon size={20} strokeWidth={2.25} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
