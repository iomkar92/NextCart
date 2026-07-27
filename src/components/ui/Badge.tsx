import clsx from "clsx";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "signal" | "ink" | "accent2" | "line";
  className?: string;
};

export default function Badge({ children, tone = "ink", className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center font-mono text-[10px] uppercase tracking-widest2 px-2 py-1 rounded-sm2",
        {
          signal: "bg-signal-soft text-signal-dark",
          ink: "bg-ink text-bg",
          accent2: "bg-accent2-soft text-accent2",
          line: "bg-surface text-ink-soft border border-line",
        }[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
