import type { BudgetFlag, EnquiryStatus } from "@/lib/types";

const tones = {
  neutral: "bg-mist text-charcoal",
  blue: "bg-blue-soft text-blue",
  ok: "bg-ok/10 text-ok",
  warn: "bg-warn/10 text-warn",
  bad: "bg-bad/10 text-bad",
};

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof tones;
  children: string;
}) {
  return (
    <span className={`rounded-pill inline-flex px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

const flagTone: Record<BudgetFlag, keyof typeof tones> = {
  below: "bad",
  within: "ok",
  above: "blue",
};
export function BudgetBadge({ flag }: { flag: BudgetFlag }) {
  return <Badge tone={flagTone[flag]}>{flag}</Badge>;
}

const statusTone: Record<EnquiryStatus, keyof typeof tones> = {
  new: "blue",
  contacted: "warn",
  won: "ok",
  lost: "neutral",
};
export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return <Badge tone={statusTone[status]}>{status}</Badge>;
}
