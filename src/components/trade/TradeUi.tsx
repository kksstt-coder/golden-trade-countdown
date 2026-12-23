import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { TRADE } from "@/lib/trade";

export function PhoneScreen({ children }: { children: ReactNode }) {
  return (
    <div className="app-backdrop flex min-h-dvh justify-center">
      <div className="phone-screen relative flex min-h-dvh w-full max-w-[460px] flex-col overflow-hidden text-foreground sm:my-6 sm:min-h-[calc(100dvh-3rem)] sm:rounded-[2.5rem] sm:border sm:border-panel-border">
        {children}
      </div>
    </div>
  );
}

export function ScreenHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <header className="grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center px-6 pt-12 pb-7">
      <Link
        to="/"
        aria-label="Back"
        className="flex size-10 items-center justify-start text-foreground transition-opacity hover:opacity-70"
      >
        <ArrowLeft className="size-7" strokeWidth={2.25} />
      </Link>
      <h1 className="truncate text-center text-[26px] font-bold tracking-tight">{title}</h1>
      <div className="flex size-10 items-center justify-end">{action}</div>
    </header>
  );
}

export function TetherGoldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="xaut-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--gold-bright)" />
          <stop offset="1" stopColor="var(--gold-deep)" />
        </linearGradient>
      </defs>
      <path d="M18 10h28l14 16-28 30L4 26z" fill="url(#xaut-fill)" />
      <path
        d="M22 19h20v6h-7v4.2c6 .4 10 1.6 10 3.1s-4 2.7-10 3.1V46h-6V35.4c-6-.4-10-1.6-10-3.1s4-2.7 10-3.1V25h-7z"
        fill="var(--primary-foreground)"
      />
    </svg>
  );
}

export function AssetSummary({ price, change }: { price: string; change: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
      <TetherGoldIcon className="size-14 shrink-0 drop-shadow-[0_4px_10px_oklch(0.7_0.13_72/0.35)]" />
      <div className="min-w-0">
        <p className="truncate text-[21px] font-medium leading-tight">{TRADE.name}</p>
        <p className="mt-1 truncate text-[17px] text-muted-foreground">{TRADE.symbol}</p>
      </div>
      <div className="text-right">
        <p className="text-[21px] font-medium leading-tight tabular-nums">{price}</p>
        <p className="mt-1 flex items-center justify-end gap-2 text-[17px] font-medium text-success">
          <span
            aria-hidden="true"
            className="inline-block size-0 border-x-[7px] border-b-[11px] border-x-transparent border-b-success"
          />
          {change}
        </p>
      </div>
    </div>
  );
}

export function DetailRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-4 border-t border-border py-[13px]">
      <span className="flex justify-center text-foreground [&_svg]:size-[26px]">{icon}</span>
      <span className="truncate text-[17px] text-foreground/90">{label}</span>
      <span className="text-[19px] font-medium tabular-nums">{value}</span>
    </div>
  );
}
