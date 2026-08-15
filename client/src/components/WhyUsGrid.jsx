import { Zap, ShieldCheck, Globe2, Sparkles } from "lucide-react";

const ITEMS = [
  { icon: Zap, label: "Fast", accent: "text-emerald-dark bg-emerald-light" },
  { icon: ShieldCheck, label: "Reliable", accent: "text-sky bg-sky-light" },
  { icon: Globe2, label: "Global", accent: "text-emerald-dark bg-emerald-light" },
  { icon: Sparkles, label: "Easy", accent: "text-sky bg-sky-light" },
];

export default function WhyUsGrid() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <h2 className="text-center font-display text-2xl font-bold text-ink sm:text-3xl">
        Built to just work
      </h2>
      <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {ITEMS.map(({ icon: Icon, label, accent }) => (
          <div key={label} className="flex flex-col items-center gap-3 text-center">
            <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${accent}`}>
              <Icon size={26} strokeWidth={2} />
            </span>
            <span className="font-display text-sm font-semibold text-ink">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
