import { Link, createFileRoute } from "@tanstack/react-router";
import { ChartNoAxesColumn, Clock, Coins, Flag, TrendingUp } from "lucide-react";

import { AssetSummary, DetailRow, PhoneScreen, ScreenHeader } from "@/components/trade/TradeUi";
import { EXIT_QUOTE, TRADE, expectedReturn, formatMoney, profit } from "@/lib/trade";

export const Route = createFileRoute("/result")({
  head: () => ({
    meta: [
      { title: "Trade Result — Tether Gold | Gold Trade" },
      {
        name: "description",
        content: "See the profit, return rate and return amount of your finished Tether Gold trade.",
      },
      { property: "og:title", content: "Trade Result — Tether Gold | Gold Trade" },
      {
        property: "og:description",
        content: "See the profit, return rate and return amount of your finished Tether Gold trade.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResultPage,
});

function ResultPage() {
  return (
    <PhoneScreen>
      <ScreenHeader title="Trade Result" />
      <main className="flex min-h-0 flex-1 flex-col px-5 pb-8">
        <div className="glass-panel shrink-0 rounded-2xl px-5 py-5">
          <AssetSummary price={EXIT_QUOTE.price} change={EXIT_QUOTE.change} />
        </div>

        <div className="result-card mt-8 flex shrink-0 flex-col items-center rounded-3xl px-5 pt-5 pb-6">
          <TrendingUp className="size-13 text-success" strokeWidth={2.25} aria-hidden="true" />
          <p className="fs-50 mt-1 leading-none font-bold text-success tabular-nums">
            +{formatMoney(profit(TRADE.amount, TRADE.returnRate, TRADE.fee))}
          </p>
        </div>

        <div className="glass-panel mt-6 shrink-0 rounded-2xl px-4 py-1 [&>div:first-child]:border-t-0">
          <DetailRow icon={<Clock />} label="Duration" value={`${TRADE.durationSeconds} Seconds`} />
          <DetailRow icon={<Coins />} label="Amount" value={formatMoney(TRADE.amount)} />
          <DetailRow
            icon={<ChartNoAxesColumn />}
            label="Return Rate"
            value={`${Math.round(TRADE.returnRate * 100)}%`}
          />
          <DetailRow
            icon={<Flag />}
            label="Return Amount"
            value={formatMoney(expectedReturn(TRADE.amount, TRADE.returnRate))}
          />
        </div>

        <div className="min-h-6 flex-1" />

        <Link
          to="/"
          className="btn-gold fs-21 flex h-16 shrink-0 items-center justify-center rounded-2xl font-bold"
        >
          Back to Trade
        </Link>
        <div className="max-h-10 flex-1" />
      </main>
    </PhoneScreen>
  );
}
