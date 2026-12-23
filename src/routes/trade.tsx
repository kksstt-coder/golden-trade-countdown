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

function CountdownRing({ remaining, total }: { remaining: number; total: number }) {
  const pct = total > 0 ? (remaining / total) * 100 : 0;
  const ring = `conic-gradient(from 0deg, var(--gold-bright) 0%, var(--gold) ${pct * 0.45}%, var(--gold-deep) ${pct * 0.8}%, oklch(0.7 0.13 72 / 0.25) ${pct}%, transparent ${pct}%)`;
  const mask = "radial-gradient(closest-side, transparent calc(100% - 9px), black calc(100% - 8px))";
  return (
    <div className="relative mx-auto size-[300px]">
      <div className="absolute inset-[-14px] rounded-full bg-[radial-gradient(closest-side,transparent_78%,oklch(0.83_0.125_84/0.22)_90%,transparent_100%)]" />
      <div className="absolute inset-0 rounded-full border border-foreground/15" />
      <div className="absolute inset-[5px] rounded-full bg-[radial-gradient(closest-side,oklch(0.24_0.04_262),oklch(0.17_0.035_262))] shadow-[inset_0_0_40px_oklch(0_0_0/0.5)]" />
      <div
        className="absolute inset-0 rounded-full drop-shadow-[0_0_10px_oklch(0.83_0.125_84/0.7)] transition-[background] duration-500"
        style={{ background: ring, maskImage: mask }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-[26px] font-medium">Trading</p>
        <p
          role="timer"
          aria-label="Time remaining"
          className="mt-1 text-[66px] font-bold leading-none tracking-tight tabular-nums"
        >
          {formatClock(remaining)}
        </p>
        <p className="mt-4 text-[25px] text-muted-foreground tabular-nums">/ {formatClock(total)}</p>
      </div>
    </div>
  );
}

function GoldWaves() {
  return (
    <svg
      viewBox="0 0 460 150"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-[-70px] h-[150px] w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wave-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--gold)" stopOpacity="0" />
          <stop offset="0.5" stopColor="var(--gold)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M0 ${40 + i * 5} C 90 ${-10 + i * 8}, 150 ${80 + i * 6}, 250 ${112 - i * 4} S 400 ${40 + i * 7}, 460 ${60 + i * 5}`}
          fill="none"
          stroke="url(#wave-stroke)"
          strokeWidth="1.4"
          opacity={0.9 - i * 0.1}
        />
      ))}
    </svg>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="px-2 text-center">
      <p className="truncate text-[16px] text-foreground/90">{label}</p>
      <p
        className={
          highlight
            ? "mt-3 text-[23px] font-medium text-success tabular-nums"
            : "mt-3 text-[23px] font-medium tabular-nums"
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
        action={<History className="size-8" strokeWidth={2} aria-label="Trade history" />}
      />
      <main className="flex flex-1 flex-col px-5 pb-10">
        <div className="glass-panel rounded-2xl px-6 py-6">
          <AssetSummary price={ENTRY_QUOTE.price} change={ENTRY_QUOTE.change} />
        </div>

        <div className="relative flex flex-1 items-center py-14">
          <GoldWaves />
          <div className="relative w-full">
            <CountdownRing remaining={remaining} total={total} />
          </div>
        </div>

        <div className="glass-panel mt-10 grid grid-cols-3 divide-x divide-border rounded-2xl py-7">
          <Stat label="Amount" value={formatMoney(TRADE.amount)} />
          <Stat label="Return Rate" value={`${Math.round(TRADE.returnRate * 100)}%`} />
          <Stat
            label="Expected Return"
            value={formatMoney(expectedReturn(TRADE.amount, TRADE.returnRate))}
            highlight
          />
        </div>
        <div className="h-16" />
      </main>
    </PhoneScreen>
  );
}
