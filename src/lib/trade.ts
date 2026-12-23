export type TradeTicket = {
  name: string;
  symbol: string;
  durationSeconds: number;
  amount: number;
  returnRate: number;
  fee: number;
};

export const TRADE: TradeTicket = {
  name: "Tether Gold",
  symbol: "XAUTUSDT",
  durationSeconds: 120,
  amount: 1,
  returnRate: 0.2,
  fee: 0,
};

export const ENTRY_QUOTE = { price: "$2,504.3306", change: "0.07%" };
export const EXIT_QUOTE = { price: "$2,504.5890", change: "0.08%" };

/** Money paid back when the trade wins: the stake plus the return on it. */
export function expectedReturn(amount: number, returnRate: number): number {
  return Math.round(amount * (1 + returnRate) * 100) / 100;
}

/** Profit shown on the result page. */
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

export function formatMoney(value: number): string {
  return `$${value.toFixed(2)}`;
}
