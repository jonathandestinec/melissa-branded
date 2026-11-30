import type { ComponentProps, ReactNode } from "react";

const control =
  "mt-1 block w-full rounded-lg border border-line bg-paper px-3 py-2.5 text-base text-ink placeholder:text-muted focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20";

/** Label + control + optional hint. Text is 16px so phones don't zoom in on focus. */
export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-navy text-sm font-semibold">{label}</span>
      {children}
      {hint && <span className="text-muted mt-1 block text-sm">{hint}</span>}
    </label>
  );
}

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={`${control} ${props.className ?? ""}`} />;
}

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea rows={4} {...props} className={`${control} ${props.className ?? ""}`} />;
}

export function Select(props: ComponentProps<"select">) {
  return <select {...props} className={`${control} ${props.className ?? ""}`} />;
}
