import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { History } from "lucide-react";
import { useEffect, useState } from "react";

import { AssetSummary, PhoneScreen, ScreenHeader } from "@/components/trade/TradeUi";
import {
  ENTRY_QUOTE,
  TRADE,
  expectedReturn,
  formatClock,
  formatMoney,
  secondsLeft,
} from "@/lib/trade";

export const Route = createFileRoute("/trade")({
  validateSearch: (search: Record<string, unknown>): { start?: number } => {
    const start = Number(search["start"]);
    return Number.isFinite(start) && start > 0 ? { start } : {};
  },
  head: () => ({
    meta: [
      { title: "Trading — Tether Gold countdown | Gold Trade" },
      {
        name: "description",
        content: "Your Tether Gold trade is running. Watch the countdown until the result is ready.",
      },
      { property: "og:title", content: "Trading — Tether Gold countdown | Gold Trade" },
      {
        property: "og:description",
        content: "Your Tether Gold trade is running. Watch the countdown until the result is ready.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TradePage,
});

const RING_RADIUS = 46;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

function CountdownRing({ remaining, total }: { remaining: number; total: number }) {
  const fraction = total > 0 ? remaining / total : 0;
  return (
    <div className="relative mx-auto size-64">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <linearGradient id="ring-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--gold-bright)" />
            <stop offset="1" stopColor="var(--gold-deep)" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r={RING_RADIUS}
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity="0.1"
          strokeWidth="3.5"
        />
        <circle
          cx="50"
          cy="50"
          r={RING_RADIUS}
          fill="none"
          stroke="url(#ring-stroke)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={RING_LENGTH * (1 - fraction)}
          transform="rotate(-90 50 50)"
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="fs-21 font-medium">Trading</p>
        <p
          role="timer"
          aria-label="Time remaining"
          className="fs-54 mt-1.5 leading-none font-bold tracking-tight tabular-nums"
        >
          {formatClock(remaining)}
        </p>
        <p className="fs-20 mt-3 text-muted-foreground tabular-nums">/ {formatClock(total)}</p>
      </div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="px-1 text-center">
      <p className="fs-14 whitespace-nowrap text-foreground/90">{label}</p>
      <p
        className={
          highlight
            ? "fs-20 mt-2 font-medium text-success tabular-nums"
            : "fs-20 mt-2 font-medium tabular-nums"
        }
      >
        {value}
      </p>
    </div>
  );
}

function TradePage() {
  const { start } = Route.useSearch();
  const navigate = useNavigate();
  const total = TRADE.durationSeconds;
  const [remaining, setRemaining] = useState(total);

  useEffect(() => {
    if (start === undefined) {
      void navigate({ to: "/trade", search: { start: Date.now() }, replace: true });
      return;
    }
    const tick = () => {
      const left = secondsLeft(start, Date.now(), total);
      setRemaining(left);
      if (left <= 0) {
        window.clearInterval(id);
        void navigate({ to: "/result", replace: true });
      }
    };
    const id = window.setInterval(tick, 250);
    tick();
    return () => window.clearInterval(id);
  }, [start, total, navigate]);

  return (
    <PhoneScreen>
      <ScreenHeader
        title="Trade"
        action={<History className="size-6.5" strokeWidth={2} aria-label="Trade history" />}
      />
      <main className="flex min-h-0 flex-1 flex-col px-5 pb-8">
        <div className="glass-panel shrink-0 rounded-2xl px-5 py-5">
          <AssetSummary price={ENTRY_QUOTE.price} change={ENTRY_QUOTE.change} />
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center">
          <CountdownRing remaining={remaining} total={total} />
        </div>

        <div className="glass-panel grid shrink-0 grid-cols-[1fr_1fr_1.25fr] divide-x divide-border rounded-2xl py-5">
          <Stat label="Amount" value={formatMoney(TRADE.amount)} />
          <Stat label="Return Rate" value={`${Math.round(TRADE.returnRate * 100)}%`} />
          <Stat
            label="Expected Return"
            value={formatMoney(expectedReturn(TRADE.amount, TRADE.returnRate))}
            highlight
          />
        </div>
      </main>
    </PhoneScreen>
  );
}
