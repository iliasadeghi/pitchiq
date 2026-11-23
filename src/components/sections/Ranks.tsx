import {
  Crown,
  Flame,
  Globe,
  Hourglass,
  Lock,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { you } from '../../data/leaderboard';
import { achievements, divisionFor, divisions, type BadgeIcon } from '../../data/ranks';
import { cn } from '../../lib/cn';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

const icons: Record<BadgeIcon, LucideIcon> = {
  flame: Flame,
  shield: ShieldCheck,
  hourglass: Hourglass,
  globe: Globe,
  zap: Zap,
  crown: Crown,
};

export default function Ranks() {
  const current = divisionFor(you.rating);
  const currentIndex = divisions.indexOf(current);
  const next = divisions[currentIndex + 1];
  const progress = next ? (you.rating - current.from) / (next.from - current.from) : 1;

  return (
    <Section
      id="ranks"
      kicker="Ranks & badges"
      title={
        <>
          From Sunday League <span className="text-volt">to GOAT.</span>
        </>
      }
      subtitle="Your rating decides your division. Win duels to climb, and collect badges for the feats that matter."
    >
      <Reveal>
        <div className="rounded-2xl border border-line/10 bg-surface p-5 shadow-card sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-muted">
                Your division
              </p>
              <p className="display text-5xl text-volt">{current.name}</p>
            </div>
            <p className="text-right text-sm text-muted">
              Rating <span className="display text-3xl text-ink">{you.rating}</span>
              {next && (
                <span className="block">
                  {next.from - you.rating} to {next.name}
                </span>
              )}
            </p>
          </div>

          {/* Division ladder: each segment is a division; the filled part shows progress. */}
          <ol className="mt-8 grid grid-cols-5 gap-1.5 sm:gap-2">
            {divisions.map((d, i) => {
              const fill = i < currentIndex ? 1 : i === currentIndex ? progress : 0;
              return (
                <li key={d.id}>
                  <div className="relative h-3 -skew-x-12 overflow-hidden rounded-sm bg-white/10 sm:h-4">
                    <div
                      className={cn(
                        'absolute inset-y-0 left-0',
                        i === divisions.length - 1 ? 'bg-gold' : 'bg-volt',
                      )}
                      style={{ width: `${fill * 100}%` }}
                    />
                  </div>
                  <p
                    className={cn(
                      'mt-2 font-display text-sm font-bold uppercase leading-tight tracking-wide sm:text-lg',
                      i === currentIndex ? 'text-ink' : 'text-muted',
                    )}
                  >
                    {d.name}
                    {i === currentIndex && <span className="sr-only"> (your division)</span>}
                  </p>
                  <p className="text-xs text-muted">{d.from.toLocaleString('en-US')}+</p>
                </li>
              );
            })}
          </ol>
        </div>
      </Reveal>

      <h3 className="display mt-14 text-3xl">Badges</h3>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon];
          return (
            <li key={a.id}>
              <Reveal delay={i * 0.05} className="h-full">
                <div
                  className={cn(
                    'flex h-full flex-col items-center rounded-2xl border p-5 text-center transition',
                    a.unlocked
                      ? 'border-gold/40 bg-gradient-to-b from-gold/15 to-transparent hover:-translate-y-1'
                      : 'border-line/10 bg-white/[0.03]',
                  )}
                >
                  <span
                    className={cn(
                      'relative inline-flex size-16 rotate-45 items-center justify-center rounded-xl',
                      a.unlocked ? 'bg-gold text-bg shadow-card' : 'bg-white/10 text-muted',
                    )}
                  >
                    <Icon className="size-7 -rotate-45" aria-hidden="true" />
                  </span>
                  <p className="display mt-5 text-xl leading-none">{a.name}</p>
                  <p className="mt-1 text-xs text-muted">{a.description}</p>
                  {!a.unlocked && (
                    <p className="mt-2 inline-flex items-center gap-1 text-xs text-muted">
                      <Lock className="size-3" aria-hidden="true" /> Locked
                    </p>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
