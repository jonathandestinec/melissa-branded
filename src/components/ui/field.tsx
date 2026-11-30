import type { ComponentProps, ReactNode } from "react";

const control =
  "mt-2 block h-[52px] w-full rounded-[14px] border border-line bg-white px-4 text-base text-ink placeholder:text-muted transition-[border-color,box-shadow] duration-300 hover:border-[#c9c2b4] focus:border-blue focus:outline-none focus:ring-4 focus:ring-blue/15";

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
      <span className="text-navy text-sm font-medium">{label}</span>
      {children}
      {hint && <span className="text-muted animate-fade-up mt-1.5 block text-sm">{hint}</span>}
    </label>
  );
}

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={`${control} ${props.className ?? ""}`} />;
}

export function Textarea(props: ComponentProps<"textarea">) {
  return (
    <textarea rows={4} {...props} className={`${control} h-auto py-3.5 ${props.className ?? ""}`} />
  );
}

export function Select(props: ComponentProps<"select">) {
  return <select {...props} className={`${control} ${props.className ?? ""}`} />;
}
