import { CircleCheck, Flame, Swords } from 'lucide-react';
import { Avatar } from '../ui/Avatar';

const options = ['David Villa', 'Xavi', 'Fernando Torres', 'Andrés Iniesta'];

/** Decorative snapshot of a ranked duel in progress. The playable version lives in #play. */
export function HeroDuelCard() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
      <div className="glass relative overflow-hidden rounded-3xl">
        <div className="stripes flex items-center justify-between border-b border-line/10 px-5 py-3 font-display text-sm font-bold uppercase tracking-widest text-muted">
          <span className="flex items-center gap-2 text-ink">
            <Swords className="size-4 text-volt" /> Ranked duel
          </span>
          <span>Round 4 / 5</span>
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-5 sm:gap-3 sm:px-5">
          <div className="flex items-center gap-3">
            <Avatar name="You" className="hidden size-12 text-xl sm:inline-flex" />
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">You</p>
              <p className="display text-4xl text-volt">412</p>
            </div>
          </div>
          <div className="relative size-14">
            <svg viewBox="0 0 36 36" className="size-full -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                strokeWidth="3"
                className="stroke-white/10"
              />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="97.4"
                strokeDashoffset="38"
                className="stroke-volt"
              />
            </svg>
            <span className="display absolute inset-0 flex items-center justify-center text-2xl">
              09
            </span>
          </div>
          <div className="flex items-center justify-end gap-3 text-right">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">Marta.Tiki</p>
              <p className="display text-4xl text-blaze">385</p>
            </div>
            <Avatar name="Marta.Tiki" className="hidden size-12 text-xl sm:inline-flex" />
          </div>
        </div>

        <div className="px-5 pb-5">
          <p className="font-display text-sm font-bold uppercase tracking-widest text-gold">
            Legendary games
          </p>
          <p className="mt-1 text-lg font-semibold leading-snug">
            Who scored the extra-time winner in the 2010 World Cup final?
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {options.map((o) => (
              <li
                key={o}
                className={
                  o === 'Andrés Iniesta'
                    ? 'flex items-center justify-between rounded-lg bg-volt px-3 py-2.5 font-semibold text-volt-ink'
                    : 'rounded-lg border border-line/10 bg-white/5 px-3 py-2.5 text-muted'
                }
              >
                {o}
                {o === 'Andrés Iniesta' && <CircleCheck className="size-4" />}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 text-xs text-muted">
            <span className="size-2 animate-pulse-dot rounded-full bg-blaze" />
            Marta.Tiki answered in 4.2s
          </p>
        </div>
      </div>

      <div className="absolute -left-4 top-24 animate-float rounded-xl bg-gold px-3 py-2 font-display text-xl font-black italic text-bg shadow-card sm:-left-10">
        +146 XP
      </div>
      <div className="absolute -right-3 bottom-16 flex animate-float items-center gap-1.5 rounded-xl bg-blaze px-3 py-2 font-display text-lg font-extrabold uppercase italic text-white shadow-card [animation-delay:-3s] sm:-right-8">
        <Flame className="size-5" /> 3 win streak
      </div>
    </div>
  );
}
