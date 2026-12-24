import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { SheetScreen, TradeFigures } from "@/components/trade/TradeUi";
import {
  FEE,
  RESULT_QUOTE,
  TRADE_TYPE,
  clampAmount,
  formatAmount,
  formatClock,
  normalizeDuration,
  profit,
  rateFor,
  readTicket,
  secondsLeft,
} from "@/lib/trade";

export const Route = createFileRoute("/trade")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { start?: number; duration?: number; amount?: number } => {
    const start = Number(search["start"]);
    return Number.isFinite(start) && start > 0
      ? { start, ...readTicket(search) }
      : readTicket(search);
  },
  head: () => ({
    meta: [
      { title: "Trading — Tether Gold countdown | Gold Trade" },
      {
        name: "description",
        content: "Your Tether Gold trade is running. Watch the countdown line until the result is ready.",
      },
      { property: "og:title", content: "Trading — Tether Gold countdown | Gold Trade" },
      {
        property: "og:description",
        content: "Your Tether Gold trade is running. Watch the countdown line until the result is ready.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TradePage,
});

function TradePage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const start = search.start;
  const total = normalizeDuration(search.duration);
  const amount = clampAmount(search.amount);
  const [remaining, setRemaining] = useState(total);

  useEffect(() => {
    if (start === undefined) {
      void navigate({
        to: "/trade",
        search: { start: Date.now(), duration: total, amount },
        replace: true,
      });
      return;
    }
    const tick = () => {
      const left = secondsLeft(start, Date.now(), total);
      setRemaining(left);
      if (left <= 0) {
        window.clearInterval(id);
        void navigate({ to: "/result", search: { duration: total, amount }, replace: true });
      }
    };
    const id = window.setInterval(tick, 250);
    tick();
    return () => window.clearInterval(id);
  }, [start, total, amount, navigate]);

  const percentLeft = total > 0 ? (remaining / total) * 100 : 0;

  return (
    <SheetScreen title="Trading" price={RESULT_QUOTE.price} change={RESULT_QUOTE.change}>
      <div className="mt-5 flex h-18 flex-col justify-center rounded-[calc(var(--u)*12)] bg-tile px-5">
        <div className="flex items-baseline justify-between">
          <p
            role="timer"
            aria-label="Time remaining"
            className="fs-20 leading-none font-bold text-gold tabular-nums"
          >
            {formatClock(remaining)}
          </p>
          <p className="fs-12 leading-none text-sheet-muted tabular-nums">{total} s</p>
        </div>
        <div
          role="progressbar"
          aria-label="Trade progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={total - remaining}
          className="mt-3.5 h-1 overflow-hidden rounded-full bg-sheet-handle"
        >
          <div
            className="h-full rounded-full bg-gold transition-[width] duration-1000 ease-linear"
            style={{ width: `${percentLeft}%` }}
          />
        </div>
      </div>

      <TradeFigures
        figures={[
          { label: "Amount", value: `$ ${amount.toFixed(2)}` },
          { label: "Open Price", value: RESULT_QUOTE.openPrice },
          { label: "Fee", value: `$ ${formatAmount(FEE)}` },
          { label: "Expected", value: `+ $${formatAmount(profit(amount, rateFor(total), FEE))}` },
          { label: "Current price", value: RESULT_QUOTE.price },
          { label: "Type", value: TRADE_TYPE },
        ]}
      />

      <button type="button" disabled className="btn-gold fs-15 mt-4.5 h-13 w-full font-bold">
        Trading…
      </button>
    </SheetScreen>
  );
}
