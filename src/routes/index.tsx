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
    <div className="flex flex-1 flex-col px-5 pt-10 pb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <TetherGoldIcon className="size-8" />
          <span className="fs-21 font-bold text-gold">Gold Trade</span>
        </div>
        <RefreshCw className="size-5.5 text-muted-foreground" aria-hidden="true" />
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h1 className="fs-18 font-medium text-muted-foreground">Trade</h1>
        <span className="fs-14 text-muted-foreground">XAUT / USDT</span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TetherGoldIcon className="size-10" />
          <div>
            <p className="fs-16 font-medium">{TRADE.name}</p>
            <p className="fs-13 text-muted-foreground">{TRADE.symbol}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="fs-18 font-medium tabular-nums">{ENTRY_QUOTE.price}</p>
          <p className="fs-13 font-medium text-success">▲ {ENTRY_QUOTE.change}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onTrade}
        className="fs-15 mt-5 w-fit rounded-full border border-gold px-5 py-2 font-medium text-gold transition-colors hover:bg-gold/10"
      >
        Trade now
      </button>

      <div className="mt-6 flex h-32 items-end gap-2.5" aria-hidden="true">
        {CANDLES.map(([height, offset, up]) => (
          <div
            key={`${height}-${offset}`}
            className={up ? "flex-1 rounded-sm bg-success" : "flex-1 rounded-sm bg-destructive"}
            style={{ height: `${height}%`, marginBottom: `${offset / 4}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function ConfirmTradeScreen() {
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
    <>
      <div
        inert={open}
        className={
          open
            ? "flex flex-1 flex-col opacity-45 blur-[6px] transition-all duration-300"
            : "flex flex-1 flex-col transition-all duration-300"
        }
      >
        <MarketScreen onTrade={() => setOpen(true)} />
      </div>

      {open && (
        <div className="absolute inset-0">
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
            className="sheet-surface animate-sheet-up absolute inset-x-2 bottom-2 rounded-[1.75rem] px-4 pt-2.5 pb-5"
          >
            <div className="mx-auto h-1 w-18 rounded-full bg-foreground/35" />
            <div className="relative mt-4 mb-4 flex items-center justify-center">
              <h2 id="confirm-trade-title" className="fs-23 font-bold tracking-tight">
                Confirm Trade
              </h2>
              <button
                type="button"
                aria-label="Close confirm trade"
                onClick={() => setOpen(false)}
                className="absolute right-1 flex size-8 items-center justify-center transition-opacity hover:opacity-70"
              >
                <X className="size-6" strokeWidth={2.25} />
              </button>
            </div>

            <div className="glass-panel rounded-2xl px-4 pt-4 pb-2.5">
              <div className="pb-3.5">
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
              <div className="gold-outline -mx-2 mt-1.5 flex items-center justify-between rounded-xl px-4 py-2.5">
                <span className="fs-17 font-medium">Expected Return</span>
                <span className="fs-22 font-bold text-success tabular-nums">
                  {formatMoney(expectedReturn(TRADE.amount, TRADE.returnRate))}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-ghost-panel fs-20 h-14 rounded-2xl font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirm}
                className="btn-gold fs-20 h-14 rounded-2xl font-bold"
              >
                Confirm
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function Index() {
  return (
    <PhoneScreen>
      <ConfirmTradeScreen />
    </PhoneScreen>
  );
}
