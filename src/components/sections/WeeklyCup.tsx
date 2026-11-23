import { CalendarClock, Crown } from 'lucide-react';
import { useMemo } from 'react';
import { bracket, nextKickoff, type Fixture } from '../../data/cup';
import { useCountdown } from '../../hooks/useCountdown';
import { cn } from '../../lib/cn';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';

function Match({ fixture }: { fixture: Fixture }) {
  const homeWon = (fixture.homeScore ?? 0) > (fixture.awayScore ?? 0);
  const side = (name: string, score: number | null, won: boolean) => (
    <div
      className={cn(
        'flex items-center justify-between gap-3 px-3 py-2',
        won ? 'text-ink' : 'text-muted',
      )}
    >
      <span className={cn('truncate text-sm', won && 'font-semibold')}>{name}</span>
      <span className={cn('display text-xl tabular-nums', won && 'text-volt')}>{score ?? '–'}</span>
    </div>
  );
  return (
    <div className="divide-y divide-line/10 overflow-hidden rounded-lg border border-line/10 bg-black/50 backdrop-blur">
      {side(fixture.home, fixture.homeScore, homeWon)}
      {side(fixture.away, fixture.awayScore, !homeWon)}
    </div>
  );
}

export default function WeeklyCup() {
  const kickoff = useMemo(() => nextKickoff(), []);
  const left = useCountdown(kickoff);
  const champion = bracket[bracket.length - 1]?.fixtures[0];
  const winner =
    champion && (champion.homeScore ?? 0) > (champion.awayScore ?? 0)
      ? champion.home
      : champion?.away;

  const units = [
    { label: 'Days', value: left.days },
    { label: 'Hours', value: left.hours },
    { label: 'Mins', value: left.minutes },
    { label: 'Secs', value: left.seconds },
  ];

  return (
    <section
      id="cup"
      aria-labelledby="cup-title"
      className="relative isolate overflow-hidden py-20 sm:py-28"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Photo
          photo="trophyWall"
          alt=""
          sizes="100vw"
          widths={[800, 1400, 2000]}
          className="opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/80 to-bg" />
        <div className="absolute right-0 top-1/3 size-[30rem] rounded-full bg-gold/10 blur-[120px]" />
      </div>

      <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <Reveal>
          <p className="mb-3 flex items-center gap-3 font-display text-base font-bold uppercase tracking-[0.2em] text-gold">
            <span aria-hidden="true" className="h-1 w-8 -skew-x-12 bg-gold" />
            Weekly Cup
          </p>
          <h2 id="cup-title" className="display text-5xl sm:text-6xl lg:text-7xl">
            64 fans. One <span className="text-gold">Golden Boot.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Knockout duels every weekend. Group stage on Saturday, final live on Sunday night. Free
            to enter, glory guaranteed for one.
          </p>

          <p className="mt-8 flex items-center gap-2 font-display text-base font-bold uppercase tracking-widest text-muted">
            <CalendarClock className="size-5 text-gold" aria-hidden="true" />
            Next kick-off
            <span className="sr-only">
              :{' '}
              {kickoff.toLocaleString('en-GB', {
                weekday: 'long',
                hour: '2-digit',
                minute: '2-digit',
                timeZone: 'UTC',
              })}{' '}
              UTC
            </span>
          </p>
          {/* Visual countdown only; screen readers get the static time above. */}
          <div aria-hidden="true" className="mt-3 flex gap-2 sm:gap-3">
            {units.map((u) => (
              <div
                key={u.label}
                className="w-[4.5rem] rounded-xl border border-line/10 bg-surface/80 py-3 text-center sm:w-20"
              >
                <p className="display text-4xl tabular-nums sm:text-5xl">
                  {String(u.value).padStart(2, '0')}
                </p>
                <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-muted">
                  {u.label}
                </p>
              </div>
            ))}
          </div>
          <ButtonLink href="#waitlist" size="lg" className="mt-8">
            Enter the draw
          </ButtonLink>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line/10 bg-surface/60 p-4 backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="display text-2xl">Last week’s knockout</h3>
              {winner && (
                <p className="inline-flex items-center gap-2 rounded-md bg-gold px-3 py-1 font-display font-extrabold uppercase italic text-bg">
                  <Crown className="size-4" aria-hidden="true" /> {winner}
                </p>
              )}
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {bracket.map((round) => (
                <div key={round.name} className="flex flex-col">
                  <p className="mb-2 font-display text-sm font-bold uppercase tracking-widest text-muted">
                    {round.name}
                  </p>
                  <ul className="flex flex-1 flex-col justify-around gap-3">
                    {round.fixtures.map((f) => (
                      <li key={`${f.home}-${f.away}`}>
                        <Match fixture={f} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
