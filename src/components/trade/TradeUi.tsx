import type { ReactNode } from "react";

import { ASSET } from "@/lib/trade";

export function PhoneScreen({ children }: { children: ReactNode }) {
  return (
    <div className="app-backdrop flex h-dvh items-center justify-center overflow-hidden">
      <div className="phone-screen phone-frame relative h-dvh w-full overflow-hidden text-foreground sm:aspect-[390/800] sm:h-[min(calc(100dvh-3rem),860px)] sm:w-auto sm:rounded-[2.25rem] sm:border sm:border-panel-border">
        <div className="phone-units absolute inset-0 flex flex-col">{children}</div>
      </div>
    </div>
  );
}

export function TetherGoldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M17 9h30l15 17-30 31L2 26z" fill="var(--gold)" />
      <path
        d="M21 19h22v6h-8v4.2c6.2.4 10.5 1.6 10.5 3.1s-4.3 2.7-10.5 3.1V47h-6V35.4c-6.2-.4-10.5-1.6-10.5-3.1s4.3-2.7 10.5-3.1V25h-8z"
        fill="var(--primary-foreground)"
      />
    </svg>
  );
}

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

/** The market page that sits, blurred, behind every window. */
function MarketBackdrop() {
  return (
    <div className="flex flex-1 flex-col px-6 pt-8">
      <div className="flex items-center gap-2.5">
        <TetherGoldIcon className="size-9" />
        <span className="fs-22 font-bold text-gold">Gold Trade</span>
      </div>
      <p className="fs-20 mt-8 font-medium">Trade</p>
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TetherGoldIcon className="size-10" />
          <div>
            <p className="fs-17 font-medium">XAUUSD</p>
            <p className="fs-12 text-muted-foreground">Gold / US Dollar</p>
          </div>
        </div>
        <div className="text-right">
          <p className="fs-20 font-medium tabular-nums">2,756.50</p>
          <p className="fs-12 text-success">+0.07%</p>
        </div>
      </div>
      <div className="mt-6 flex gap-3">
        <span className="h-9 w-16 rounded-full border border-gold" />
        <span className="h-9 w-10 rounded-full bg-tile" />
        <span className="h-9 w-10 rounded-full bg-tile" />
        <span className="h-9 w-10 rounded-full bg-tile" />
      </div>
      <div className="mt-8 flex h-36 items-end gap-2.5">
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

function AssetSummary({ price, change }: { price: string; change: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4.5">
      <TetherGoldIcon className="size-11.5 shrink-0" />
      <div className="min-w-0">
        <p className="fs-17 truncate leading-tight">{ASSET.name}</p>
        <p className="fs-13 mt-1.5 truncate leading-tight text-sheet-muted">{ASSET.symbol}</p>
      </div>
      <div className="text-right">
        <p className="fs-17 leading-tight tabular-nums">{price}</p>
        <p className="fs-13 mt-1.5 flex items-center justify-end gap-1.5 leading-tight text-success-soft">
          <svg viewBox="0 0 12 9" className="h-2 w-2.5" aria-hidden="true">
            <path d="M6 1.2 11 8H1z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          {change}
        </p>
      </div>
    </div>
  );
}

/**
 * A window rising from the bottom of the screen over the blurred market page.
 * With onClose it can be shut by its handle or a tap outside it; when shut, the
 * market page shows a Trade button that calls onOpen.
 */
export function SheetScreen({
  title,
  price,
  change,
  open = true,
  onClose,
  onOpen,
  children,
}: {
  title: string;
  price: string;
  change: string;
  open?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
  children: ReactNode;
}) {
  return (
    <PhoneScreen>
      <div
        inert={open}
        aria-hidden={open}
        className={
          open
            ? "flex flex-1 flex-col opacity-40 blur-[calc(var(--u)*7)] transition-[filter,opacity] duration-300"
            : "flex flex-1 flex-col transition-[filter,opacity] duration-300"
        }
      >
        <MarketBackdrop />
      </div>
      {!open && onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          className="btn-gold fs-15 absolute inset-x-6 bottom-5.5 h-14 font-bold"
        >
          Trade
        </button>
      ) : null}
      {open && onClose ? (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={onClose}
          className="absolute inset-0 cursor-default"
        />
      ) : null}
      <main
        inert={!open}
        aria-hidden={!open}
        className={
          open
            ? "sheet-surface animate-sheet-up absolute inset-x-0 bottom-0 rounded-t-[calc(var(--u)*30)] px-6 pt-5.5 pb-5.5"
            : "sheet-surface absolute inset-x-0 bottom-0 translate-y-[105%] rounded-t-[calc(var(--u)*30)] px-6 pt-5.5 pb-5.5 transition-transform duration-300"
        }
      >
        {onClose ? (
          <button
            type="button"
            aria-label="Close window"
            onClick={onClose}
            className="mx-auto -my-3 block py-3"
          >
            <span className="block h-1 w-26 rounded-full bg-sheet-handle" />
          </button>
        ) : (
          <div className="mx-auto h-1 w-26 rounded-full bg-sheet-handle" />
        )}
        <h1 className="sr-only">{title}</h1>
        <div className="mt-4">
          <AssetSummary price={price} change={change} />
        </div>
        <div className="mt-3 h-px bg-sheet-line" />
        <p className="fs-17 mt-3.5 leading-[1.3]">Time</p>
        {children}
      </main>
    </PhoneScreen>
  );
}

/** The six trade figures shown while a trade runs and on its result. */
export function TradeFigures({ figures }: { figures: ReadonlyArray<{ label: string; value: string }> }) {
  return (
    <dl className="mt-4 grid h-31 grid-cols-3 content-center gap-y-4.5 rounded-[calc(var(--u)*12)] bg-tile px-2">
      {figures.map((figure) => (
        <div key={figure.label} className="min-w-0 text-center">
          <dt className="fs-10 truncate leading-tight text-sheet-muted">{figure.label}</dt>
          <dd className="fs-15 mt-1.5 truncate leading-tight font-semibold tabular-nums">{figure.value}</dd>
        </div>
      ))}
    </dl>
  );
}
