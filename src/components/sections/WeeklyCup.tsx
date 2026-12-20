import { CalendarClock, Crown } from 'lucide-react';
import { useMemo } from 'react';
import { bracket, nextKickoff, type Fixture } from '../../data/cup';
import { useCountdown } from '../../hooks/useCountdown';
import { cn } from '../../lib/cn';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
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
    <div className="divide-y divide-line/10 overflow-hidden rounded-tile bg-bg shadow-ring">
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
      className="dark-zone relative isolate my-8 overflow-hidden bg-pitch py-16 sm:py-20"
    >
      <div aria-hidden="true" className="diagonals absolute inset-0 -z-10" />

      <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <Reveal>
          <p className="mb-2 text-sm font-semibold text-gold">Weekly Cup</p>
          <h2 id="cup-title" className="text-4xl sm:text-5xl">
            64 fans. One <span className="text-gold">Golden Boot.</span>
          </h2>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Knockout duels every weekend. Group stage on Saturday, final live on Sunday night. Free
            to enter, glory guaranteed for one.
          </p>

          <p className="mt-8 flex items-center gap-2 text-sm font-semibold text-muted">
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
                className="w-[4.5rem] rounded-tile bg-white/5 py-3 text-center shadow-ring sm:w-20"
              >
                <p className="display text-4xl tabular-nums sm:text-5xl">
                  {String(u.value).padStart(2, '0')}
                </p>
                <p className="text-xs text-muted">{u.label}</p>
              </div>
            ))}
          </div>
          <ButtonLink href="#waitlist" size="lg" className="mt-8">
            Enter the draw
          </ButtonLink>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-panel bg-white/5 p-4 shadow-ring sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl">Last week’s knockout</h3>
              {winner && (
                <p className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 font-bold text-bg">
                  <Crown className="size-4" aria-hidden="true" /> {winner}
                </p>
              )}
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {bracket.map((round) => (
                <div key={round.name} className="flex flex-col">
                  <p className="mb-2 text-sm font-semibold text-muted">{round.name}</p>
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
