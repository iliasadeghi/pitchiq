import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { tickerResults } from '../../data/leaderboard';
import { cn } from '../../lib/cn';

/** Broadcast-style scrolling strip of recent results, with a pause control (WCAG 2.2.2). */
export function Ticker() {
  const [paused, setPaused] = useState(false);
  const items = tickerResults.map((r) => (
    <li key={r} className="flex items-center gap-3 whitespace-nowrap">
      <span aria-hidden="true" className="size-1.5 rotate-45 bg-volt" />
      {r}
    </li>
  ));

  return (
    <div className="dark-zone flex h-9 items-center border-b border-line/10 bg-black text-xs font-medium text-muted">
      <p className="flex h-full shrink-0 items-center gap-2 bg-blaze px-3 font-display text-sm font-extrabold uppercase italic tracking-wider text-bg">
        <span aria-hidden="true" className="size-2 animate-pulse-dot rounded-full bg-bg" />
        Live
      </p>
      <div className="relative flex-1 overflow-hidden">
        <div
          className={cn('flex w-max animate-marquee', paused && '[animation-play-state:paused]')}
        >
          <ul className="flex gap-8 pl-6">{items}</ul>
          {/* Duplicate run makes the loop seamless; hidden from assistive tech. */}
          <ul aria-hidden="true" className="flex gap-8 pl-8">
            {items}
          </ul>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play live results ticker' : 'Pause live results ticker'}
        className="inline-flex h-full w-11 shrink-0 items-center justify-center border-l border-line/10 hover:text-ink"
      >
        {paused ? (
          <Play className="size-4" aria-hidden="true" />
        ) : (
          <Pause className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
