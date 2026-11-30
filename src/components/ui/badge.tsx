import type { BudgetFlag, EnquiryStatus } from "@/lib/types";

const tones = {
  neutral: "bg-stock text-body",
  blue: "bg-blue-soft text-[#133f80]",
  ok: "bg-ok-soft text-ok",
  warn: "bg-orange-soft text-warn",
};

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: keyof typeof tones;
  children: string;
}) {
  return (
    <span
      className={`rounded-pill inline-flex px-3 py-1 text-[13px] font-semibold capitalize ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

const flagTone: Record<BudgetFlag, keyof typeof tones> = {
  below: "warn",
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
