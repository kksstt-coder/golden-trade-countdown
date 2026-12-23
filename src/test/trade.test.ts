import { describe, expect, it } from "vitest";

import { expectedReturn, formatClock, profit, secondsLeft } from "@/lib/trade";

describe("trade maths", () => {
  it("returns $1.20 on a $1.00 trade at 20%", () => {
    expect(expectedReturn(1, 0.2)).toBe(1.2);
  });

  it("shows +$0.20 profit on a $1.00 trade at 20% with no fee", () => {
    expect(profit(1, 0.2, 0)).toBe(0.2);
  });

  it("counts a 120 second trade down to zero and no further", () => {
    expect(formatClock(secondsLeft(0, 2_000, 120))).toBe("01:58");
    expect(secondsLeft(0, 120_000, 120)).toBe(0);
    expect(secondsLeft(0, 500_000, 120)).toBe(0);
  });
});
