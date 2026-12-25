export const ASSET = { name: "Tether Gold", symbol: "XAUTUSDT" };

/** Each trade time and the rate of return (Ror) it pays. */
export const DURATION_OPTIONS = [
  { seconds: 60, rate: 0.15 },
  { seconds: 120, rate: 0.2 },
  { seconds: 180, rate: 0.25 },
  { seconds: 300, rate: 0.3 },
  { seconds: 600, rate: 0.4 },
] as const;

export const DEFAULT_DURATION = 120;
export const MIN_AMOUNT = 1;
export const MAX_AMOUNT = 9_999_999;
export const FEE = 0;
export const AVAILABLE_BALANCE = 0;
export const TRADE_TYPE = "Buy";

/** Quote shown on the trade window. */
export const TRADE_QUOTE = { price: "$2504.3306", change: "0.07%" };
/** Quote shown while the trade runs and on its result. */
export const RESULT_QUOTE = { price: "$4050.7620", change: "0.07%", openPrice: "4055.584" };

/** Rate of return for a trade time; an unknown time pays nothing. */
export function rateFor(seconds: number): number {
  return DURATION_OPTIONS.find((option) => option.seconds === seconds)?.rate ?? 0;
}

/** A trade time the app offers, or the default one. */
export function normalizeDuration(seconds: number | undefined): number {
  return DURATION_OPTIONS.some((option) => option.seconds === seconds) && seconds !== undefined
    ? seconds
    : DEFAULT_DURATION;
}

/** A whole amount between the smallest and largest trade allowed. */
export function clampAmount(amount: number | undefined): number {
  if (amount === undefined || !Number.isFinite(amount)) return MIN_AMOUNT;
  return Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, Math.floor(amount)));
}

/** Money paid back when the trade wins: the stake plus the return on it. */
export function expectedReturn(amount: number, returnRate: number): number {
  return Math.round(amount * (1 + returnRate) * 100) / 100;
}

/** Profit shown on the result window. */
export function profit(amount: number, returnRate: number, fee = 0): number {
  return Math.round((amount * returnRate - fee) * 100) / 100;
}

export function secondsLeft(startMs: number, nowMs: number, durationSeconds: number): number {
  const elapsed = Math.floor((nowMs - startMs) / 1000);
  return Math.min(durationSeconds, Math.max(0, durationSeconds - elapsed));
}

export function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/** Whole numbers without decimals (20000), anything else with two (0.20). */
export function formatAmount(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

/** Reads the trade time and amount carried in a page address. */
export function readTicket(search: Record<string, unknown>): { duration?: number; amount?: number } {
  const ticket: { duration?: number; amount?: number } = {};
  const duration = Number(search["duration"]);
  if (DURATION_OPTIONS.some((option) => option.seconds === duration)) ticket.duration = duration;
  const amount = Number(search["amount"]);
  if (Number.isFinite(amount) && amount >= MIN_AMOUNT) ticket.amount = clampAmount(amount);
  return ticket;
}
