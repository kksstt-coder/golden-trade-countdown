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
      <main className="flex flex-1 flex-col px-5 pb-10">
        <div className="glass-panel rounded-2xl px-6 py-6">
          <AssetSummary price={EXIT_QUOTE.price} change={EXIT_QUOTE.change} />
        </div>

        <div className="result-card mt-12 flex flex-col items-center rounded-[1.75rem] px-6 pt-6 pb-7">
          <TrendingUp className="size-16 text-success" strokeWidth={2.25} aria-hidden="true" />
          <p className="text-glow-success mt-1 text-[62px] font-bold leading-none text-success tabular-nums">
            +{formatMoney(profit(TRADE.amount, TRADE.returnRate, TRADE.fee))}
          </p>
        </div>

        <div className="glass-panel mt-8 rounded-2xl px-5 py-1 [&>div:first-child]:border-t-0">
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

        <Link
          to="/"
          className="btn-gold mt-14 flex h-[76px] items-center justify-center rounded-2xl text-[26px] font-bold"
        >
          Back to Trade
        </Link>
      </main>
    </PhoneScreen>
  );
}
