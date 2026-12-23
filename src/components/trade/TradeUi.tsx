import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { TRADE } from "@/lib/trade";

export function PhoneScreen({ children }: { children: ReactNode }) {
  return (
    <div className="app-backdrop flex h-dvh items-center justify-center overflow-hidden">
      <div className="phone-screen phone-frame relative h-dvh w-full overflow-hidden text-foreground sm:aspect-[390/800] sm:h-[min(calc(100dvh-3rem),860px)] sm:w-auto sm:rounded-[2.25rem] sm:border sm:border-panel-border">
        <div className="phone-units absolute inset-0 flex flex-col">{children}</div>
      </div>
    </div>
  );
}

export function ScreenHeader({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <header className="grid shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center px-5 pt-10 pb-5">
      <Link
        to="/"
        aria-label="Back"
        className="flex size-9 items-center justify-start text-foreground transition-opacity hover:opacity-70"
      >
        <ArrowLeft className="size-6.5" strokeWidth={2.25} />
      </Link>
      <h1 className="fs-23 truncate text-center font-bold tracking-tight">{title}</h1>
      <div className="flex size-9 items-center justify-end">{action}</div>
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
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5">
      <TetherGoldIcon className="size-12 shrink-0" />
      <div className="min-w-0">
        <p className="fs-18 truncate leading-tight font-medium">{TRADE.name}</p>
        <p className="fs-14 mt-1 truncate text-muted-foreground">{TRADE.symbol}</p>
      </div>
      <div className="text-right">
        <p className="fs-18 leading-tight font-medium tabular-nums">{price}</p>
        <p className="fs-14 mt-1 flex items-center justify-end gap-1.5 font-medium text-success">
          <svg viewBox="0 0 12 10" className="size-3" aria-hidden="true">
            <path d="M6 0l6 10H0z" fill="currentColor" />
          </svg>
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
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 border-t border-border py-3">
      <span className="flex w-6 justify-center text-foreground [&_svg]:size-5.5">{icon}</span>
      <span className="fs-15 truncate text-foreground/90">{label}</span>
      <span className="fs-16 font-medium tabular-nums">{value}</span>
    </div>
  );
}
