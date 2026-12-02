import type { Readiness } from "@/lib/types";

/** The three "where are you at?" choices, shared by the enquiry form, the chat and the dashboard. */
export const readinessOptions: {
  value: Readiness;
  label: string;
  detail: string;
  /** Dot colour in the dashboard; the Telegram alert uses the matching emoji. */
  dot: string;
}[] = [
  {
    value: "ready",
    label: "Ready to start",
    detail: "I have the budget, I know the design I want, and I'm ready to pay.",
    dot: "bg-[#d93025]",
  },
  {
    value: "needs_advice",
    label: "Ready, but I need advice",
    detail: "I have the budget, but I'm not sure what design or package I need. Please contact me.",
    dot: "bg-[#1e8e3e]",
  },
  {
    value: "enquiry",
    label: "Just asking for now",
    detail: "I'm finding out about prices and services.",
    dot: "bg-[#f2b705]",
  },
];

export const isReadiness = (v: unknown): v is Readiness =>
  readinessOptions.some((o) => o.value === v);
