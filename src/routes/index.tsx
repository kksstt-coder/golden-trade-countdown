import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChartNoAxesColumn, Clock, Coins, RefreshCw, Wallet, X } from "lucide-react";
import { useEffect, useState } from "react";

import { AssetSummary, DetailRow, PhoneScreen, TetherGoldIcon } from "@/components/trade/TradeUi";
import { ENTRY_QUOTE, TRADE, expectedReturn, formatMoney } from "@/lib/trade";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Confirm Trade — Tether Gold | Gold Trade" },
      {
        name: "description",
        content: "Review duration, return rate and expected return, then confirm your Tether Gold trade.",
      },
      { property: "og:title", content: "Confirm Trade — Tether Gold | Gold Trade" },
      {
        property: "og:description",
        content: "Review duration, return rate and expected return, then confirm your Tether Gold trade.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CANDLES = [
  [38, 20, true],
  [30, 26, false],
  [44, 30, true],
  [52, 22, true],
  [40, 34, false],
  [58, 28, true],
  [50, 40, false],
  [66, 30, true],
  [74, 36, true],
  [62, 44, false],
  [80, 34, true],
  [88, 40, true],
] as const;

function MarketScreen({ onTrade }: { onTrade: () => void }) {
  return (
    <div className="flex flex-1 flex-col px-6 pt-12 pb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TetherGoldIcon className="size-9" />
          <span className="text-2xl font-bold text-gold">Gold Trade</span>
        </div>
        <RefreshCw className="size-6 text-muted-foreground" aria-hidden="true" />
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h1 className="text-xl font-medium text-muted-foreground">Trade</h1>
        <span className="text-base text-muted-foreground">XAUT / USDT</span>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TetherGoldIcon className="size-11" />
          <div>
            <p className="text-lg font-medium">{TRADE.name}</p>
            <p className="text-sm text-muted-foreground">{TRADE.symbol}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-medium tabular-nums">{ENTRY_QUOTE.price}</p>
          <p className="text-sm font-medium text-success">▲ {ENTRY_QUOTE.change}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onTrade}
        className="mt-6 w-fit rounded-full border border-gold px-6 py-2 text-base font-medium text-gold transition-colors hover:bg-gold/10"
      >
        Trade now
      </button>

      <div className="mt-8 flex h-40 items-end gap-3" aria-hidden="true">
        {CANDLES.map(([height, offset, up], i) => (
          <div key={i} className="flex flex-1 flex-col items-center justify-end">
            <div
              className={up ? "w-full rounded-sm bg-success" : "w-full rounded-sm bg-destructive"}
              style={{ height: `${height}px`, marginBottom: `${offset}px` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const confirm = () => {
    void navigate({ to: "/trade", search: { start: Date.now() } });
  };

  return (
    <PhoneScreen>
      <div
        inert={open}
        className={
          open
            ? "flex flex-1 flex-col opacity-45 blur-[7px] transition-all duration-300"
            : "flex flex-1 flex-col transition-all duration-300"
        }
      >
        <MarketScreen onTrade={() => setOpen(true)} />
      </div>

      {open && (
        <div className="absolute inset-0 flex flex-col justify-end">
          <button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-default bg-backdrop/45"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-trade-title"
            className="sheet-surface animate-sheet-up relative rounded-t-[2rem] px-5 pt-3 pb-9 sm:rounded-b-[2.5rem]"
          >
            <div className="mx-auto h-1.5 w-24 rounded-full bg-foreground/35" />
            <div className="relative mt-5 mb-6 flex items-center justify-center">
              <h2 id="confirm-trade-title" className="text-[27px] font-bold tracking-tight">
                Confirm Trade
              </h2>
              <button
                type="button"
                aria-label="Close confirm trade"
                onClick={() => setOpen(false)}
                className="absolute right-1 flex size-9 items-center justify-center transition-opacity hover:opacity-70"
              >
                <X className="size-7" strokeWidth={2.25} />
              </button>
            </div>

            <div className="glass-panel rounded-2xl px-5 pt-5 pb-3">
              <div className="pb-4">
                <AssetSummary price={ENTRY_QUOTE.price} change={ENTRY_QUOTE.change} />
              </div>
              <DetailRow icon={<Clock />} label="Duration" value={`${TRADE.durationSeconds} Seconds`} />
              <DetailRow
                icon={<ChartNoAxesColumn />}
                label="Return Rate"
                value={`${Math.round(TRADE.returnRate * 100)}%`}
              />
              <DetailRow icon={<Coins />} label="Amount" value={formatMoney(TRADE.amount)} />
              <DetailRow icon={<Wallet />} label="Transaction Fee" value={formatMoney(TRADE.fee)} />
              <div className="gold-outline -mx-3 mt-2 flex items-center justify-between rounded-2xl px-6 py-3.5">
                <span className="text-[21px] font-medium">Expected Return</span>
                <span className="text-[27px] font-bold text-success tabular-nums">
                  {formatMoney(expectedReturn(TRADE.amount, TRADE.returnRate))}
                </span>
              </div>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 px-1">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-ghost-panel h-[68px] rounded-2xl text-[25px] font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirm}
                className="btn-gold h-[68px] rounded-2xl text-[25px] font-bold"
              >
                Confirm
              </button>
            </div>
          </section>
        </div>
      )}
    </PhoneScreen>
  );
}
