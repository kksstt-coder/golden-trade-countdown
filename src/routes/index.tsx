import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import { SheetScreen } from "@/components/trade/TradeUi";
import {
  AVAILABLE_BALANCE,
  DEFAULT_DURATION,
  DURATION_OPTIONS,
  FEE,
  MAX_AMOUNT,
  MIN_AMOUNT,
  TRADE_QUOTE,
  clampAmount,
} from "@/lib/trade";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { window?: "closed" } =>
    search["window"] === "closed" ? { window: "closed" } : {},
  head: () => ({
    meta: [
      { title: "Trade Tether Gold — choose time and amount | Gold Trade" },
      {
        name: "description",
        content: "Pick a trade time from 60 to 600 seconds, set your amount and start a Tether Gold trade.",
      },
      { property: "og:title", content: "Trade Tether Gold — choose time and amount | Gold Trade" },
      {
        property: "og:description",
        content: "Pick a trade time from 60 to 600 seconds, set your amount and start a Tether Gold trade.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const open = Route.useSearch().window !== "closed";
  const [duration, setDuration] = useState<number>(DEFAULT_DURATION);
  const [amountText, setAmountText] = useState(String(MIN_AMOUNT));
  const amount = clampAmount(amountText === "" ? undefined : Number(amountText));

  const start = () => {
    void navigate({ to: "/trade", search: { start: Date.now(), duration, amount } });
  };

  return (
    <SheetScreen
      title="Trade"
      price={TRADE_QUOTE.price}
      change={TRADE_QUOTE.change}
      open={open}
      onClose={() => void navigate({ to: "/", search: { window: "closed" } })}
      onOpen={() => void navigate({ to: "/", search: {} })}
    >
      <div role="radiogroup" aria-label="Time" className="mt-3 grid grid-cols-5 gap-2">
        {DURATION_OPTIONS.map((option) => {
          const selected = option.seconds === duration;
          return (
            <button
              key={option.seconds}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setDuration(option.seconds)}
              className={
                selected
                  ? "time-tile time-tile-selected flex h-19.5 flex-col items-center justify-center"
                  : "time-tile flex h-19.5 flex-col items-center justify-center"
              }
            >
              <span className={selected ? "fs-15 font-bold text-gold" : "fs-15 font-bold"}>
                {option.seconds} s
              </span>
              <span className="fs-10 mt-2.5 text-sheet-muted">Ror:{Math.round(option.rate * 100)}%</span>
            </button>
          );
        })}
      </div>

      <div className="fs-15 mt-3.5 flex items-center justify-between leading-[1.35]">
        <span className="text-sheet-muted">Transaction Fees:</span>
        <span className="text-gold-soft tabular-nums">$ {FEE.toFixed(2)}</span>
      </div>

      <div className="mt-3.5 flex h-15 items-center justify-between rounded-[calc(var(--u)*10)] bg-tile px-4.5">
        <button
          type="button"
          aria-label="Decrease amount"
          disabled={amount <= MIN_AMOUNT}
          onClick={() => setAmountText(String(clampAmount(amount - 1)))}
          className="step-button flex size-5 items-center justify-center"
        >
          <Minus className="size-3" strokeWidth={3} />
        </button>
        <input
          aria-label="Amount"
          inputMode="numeric"
          value={amountText}
          onChange={(e) => setAmountText(e.target.value.replace(/\D/g, "").slice(0, 7))}
          onBlur={() => setAmountText(String(amount))}
          className="fs-16 min-w-0 flex-1 bg-transparent text-center tabular-nums outline-hidden"
        />
        <button
          type="button"
          aria-label="Increase amount"
          disabled={amount >= MAX_AMOUNT}
          onClick={() => setAmountText(String(clampAmount(amount + 1)))}
          className="step-button flex size-5 items-center justify-center"
        >
          <Plus className="size-3" strokeWidth={3} />
        </button>
      </div>

      <div className="fs-15 mt-4 flex items-center justify-between leading-[1.35]">
        <span className="text-sheet-muted">Available Balance:</span>
        <span className="text-gold-soft tabular-nums">{AVAILABLE_BALANCE.toFixed(2)} USDT</span>
      </div>

      <button type="button" onClick={start} className="btn-gold fs-15 mt-3.5 h-14 w-full font-bold">
        Continue
      </button>
    </SheetScreen>
  );
}
