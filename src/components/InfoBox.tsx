import { AlertTriangle, Lightbulb, Info } from "lucide-react";
import { clsx } from "clsx";

interface InfoBoxProps {
  type: "warning" | "tip" | "info";
  title: string;
  items: string[];
}

const styles = {
  warning: {
    icon: AlertTriangle,
    border: "border-amber-200 dark:border-amber-800/30",
    bg: "bg-amber-50 dark:bg-amber-950/20",
    title: "text-amber-800 dark:text-amber-300",
    text: "text-amber-700 dark:text-amber-400",
  },
  tip: {
    icon: Lightbulb,
    border: "border-green-200 dark:border-green-800/30",
    bg: "bg-green-50 dark:bg-green-950/20",
    title: "text-green-800 dark:text-green-300",
    text: "text-green-700 dark:text-green-400",
  },
  info: {
    icon: Info,
    border: "border-blue-200 dark:border-blue-800/30",
    bg: "bg-blue-50 dark:bg-blue-950/20",
    title: "text-blue-800 dark:text-blue-300",
    text: "text-blue-700 dark:text-blue-400",
  },
};

export function InfoBox({ type, title, items }: InfoBoxProps) {
  const s = styles[type];
  const Icon = s.icon;

  return (
    <div
      className={clsx(
        "rounded-xl border px-5 py-4",
        s.border,
        s.bg
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className={clsx("h-4.5 w-4.5", s.title)} />
        <h3 className={clsx("text-sm font-semibold", s.title)}>{title}</h3>
      </div>
      <ul className={clsx("mt-3 space-y-1.5 text-sm", s.text)}>
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
