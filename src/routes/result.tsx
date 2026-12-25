import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { SheetScreen, TradeFigures } from "@/components/trade/TradeUi";
import {
  FEE,
  RESULT_QUOTE,
  TRADE_TYPE,
  clampAmount,
  formatAmount,
  normalizeDuration,
  profit,
  rateFor,
  readTicket,
} from "@/lib/trade";

export const Route = createFileRoute("/result")({
  validateSearch: (search: Record<string, unknown>): { duration?: number; amount?: number } =>
    readTicket(search),
  head: () => ({
    meta: [
      { title: "Trade Result — Tether Gold | Gold Trade" },
      {
        name: "description",
        content: "See the profit, open price, current price and fee of your finished Tether Gold trade.",
      },
      { property: "og:title", content: "Trade Result — Tether Gold | Gold Trade" },
      {
        property: "og:description",
        content: "See the profit, open price, current price and fee of your finished Tether Gold trade.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResultPage,
});

function ResultPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [closing, setClosing] = useState(false);

  // Let the window slide back down before the page behind it takes over.
  useEffect(() => {
    if (!closing) return;
    const id = window.setTimeout(() => {
      void navigate({ to: "/", search: { window: "closed" } });
    }, 300);
    return () => window.clearTimeout(id);
  }, [closing, navigate]);

  const amount = clampAmount(search.amount);
  const gain = formatAmount(profit(amount, rateFor(normalizeDuration(search.duration)), FEE));

  return (
    <SheetScreen
      title="Trade result"
      price={RESULT_QUOTE.price}
      change={RESULT_QUOTE.change}
      open={!closing}
      onClose={() => setClosing(true)}
    >
      <div className="mt-5 flex h-18 items-center justify-center rounded-[calc(var(--u)*12)] bg-tile">
        <p aria-label="Profit" className="fs-19 font-bold text-success tabular-nums">
          +${gain}
        </p>
      </div>

      <TradeFigures
        figures={[
          { label: "Amount", value: `$ ${amount.toFixed(2)}` },
          { label: "Open Price", value: RESULT_QUOTE.openPrice },
          { label: "Fee", value: `$ ${formatAmount(FEE)}` },
          { label: "Expected", value: `+ $${gain}` },
          { label: "Current price", value: RESULT_QUOTE.price },
          { label: "Type", value: TRADE_TYPE },
        ]}
      />

      <button
        type="button"
        onClick={() => setClosing(true)}
        className="btn-gold fs-15 mt-4.5 h-13 w-full font-bold"
      >
        Continue
      </button>
    </SheetScreen>
  );
}
