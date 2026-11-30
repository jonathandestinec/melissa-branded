const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

/** 150000 -> "₦150,000" */
export function formatNaira(amount: number): string {
  return naira.format(amount);
}

/** Always use this for package prices, so no page ever shows a fixed price. */
export function startsFrom(amount: number): string {
  return `Starts from ${formatNaira(amount)}`;
}
