import { describe, expect, it } from "vitest";

import {
  clampAmount,
  expectedReturn,
  formatAmount,
  formatClock,
  profit,
  rateFor,
  secondsLeft,
} from "@/lib/trade";

describe("trade maths", () => {
  it("pays Ror 15%, 20%, 25%, 30% and 40% for 60, 120, 180, 300 and 600 seconds", () => {
    expect([60, 120, 180, 300, 600].map(rateFor)).toEqual([0.15, 0.2, 0.25, 0.3, 0.4]);
  });

  it("shows +$20000 on an $80000 trade for 180 seconds with no fee", () => {
    expect(formatAmount(profit(80_000, rateFor(180), 0))).toBe("20000");
  });

  it("returns $1.20 on a $1.00 trade at 20%", () => {
    expect(expectedReturn(1, 0.2)).toBe(1.2);
    expect(formatAmount(profit(1, 0.2, 0))).toBe("0.20");
  });

  it("never trades less than 1", () => {
    expect(clampAmount(0)).toBe(1);
    expect(clampAmount(undefined)).toBe(1);
    expect(clampAmount(80_000)).toBe(80_000);
  });

  it("counts a 120 second trade down to zero and no further", () => {
    expect(formatClock(secondsLeft(0, 2_000, 120))).toBe("01:58");
    expect(secondsLeft(0, 120_000, 120)).toBe(0);
    expect(secondsLeft(0, 500_000, 120)).toBe(0);
  });
});
