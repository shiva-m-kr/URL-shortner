import { CheckCircle2, Info, TriangleAlert, X, Link2 } from "lucide-react";

const VARIANT_STYLES = {
  success: { icon: CheckCircle2, bg: "bg-emerald-light", iconColor: "text-emerald-dark", text: "text-ink" },
  info: { icon: Info, bg: "bg-sky-light", iconColor: "text-sky", text: "text-ink" },
  warning: { icon: TriangleAlert, bg: "bg-amber-50", iconColor: "text-amber-500", text: "text-ink" },
  link: { icon: Link2, bg: "bg-white", iconColor: "text-sky", text: "text-ink" },
};

export default function ToastStack({ toasts, onDismiss }) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-5 sm:translate-x-0"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const style = VARIANT_STYLES[toast.variant] || VARIANT_STYLES.success;
        const Icon = style.icon;
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 rounded-xl border border-black/5 ${style.bg} px-4 py-3 shadow-lg shadow-ink/5 animate-[toast-in_0.25s_ease-out]`}
          >
            <Icon size={18} className={`shrink-0 ${style.iconColor}`} strokeWidth={2.25} />
            <p className={`flex-1 text-sm font-medium ${style.text}`}>{toast.message}</p>
            <button
              onClick={() => onDismiss(toast.id)}
              className="shrink-0 rounded-full p-0.5 text-ink/40 transition hover:bg-black/5 hover:text-ink"
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
