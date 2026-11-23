import {
  ArrowRight,
  CalendarDays,
  HeartCrack,
  Swords,
  Timer,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { modes, type ModeIcon } from '../../data/modes';
import { cn } from '../../lib/cn';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { Photo } from '../ui/Photo';
import { Section } from '../ui/Section';

const icons: Record<ModeIcon, LucideIcon> = {
  swords: Swords,
  calendar: CalendarDays,
  heart: HeartCrack,
  timer: Timer,
  trophy: Trophy,
  users: Users,
};

export default function Modes() {
  return (
    <Section
      id="modes"
      kicker="Game modes"
      title={
        <>
          Six ways to <span className="text-volt">win.</span>
        </>
      }
      subtitle="Ranked duels, daily sets, survival runs and a weekly knockout cup. Pick your format and get on the pitch."
    >
      <ul className="grid auto-rows-[17rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {modes.map((mode, i) => {
          const Icon = icons[mode.icon];
          return (
            <li key={mode.id} className={cn(mode.featured && 'sm:col-span-2 sm:row-span-2')}>
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <article className="dark-zone group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-2xl border border-line/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-volt/60">
                  <Photo
                    photo={mode.photo}
                    alt=""
                    className="-z-10 transition duration-700 group-hover:scale-105"
                    sizes={
                      mode.featured
                        ? '(min-width: 1024px) 50vw, 100vw'
                        : '(min-width: 1024px) 25vw, 100vw'
                    }
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/75 to-black/10"
                  />
                  <div className="mb-auto flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-xl bg-volt text-volt-ink transition-transform duration-300 group-hover:-rotate-6">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <Badge tone="neutral" className="bg-black/50 backdrop-blur">
                      {mode.tag}
                    </Badge>
                  </div>
                  <h3
                    className={cn('display', mode.featured ? 'text-6xl sm:text-7xl' : 'text-4xl')}
                  >
                    {mode.name}
                  </h3>
                  <p
                    className={cn(
                      'mt-2 text-ink/80',
                      mode.featured ? 'max-w-md text-lg' : 'text-sm',
                    )}
                  >
                    {mode.description}
                  </p>
                  {mode.featured && (
                    <a
                      href="#play"
                      className="mt-5 inline-flex min-h-11 items-center gap-2 self-start font-display text-xl font-extrabold uppercase italic text-volt hover:gap-3"
                    >
                      Try a duel now <ArrowRight className="size-5" aria-hidden="true" />
                    </a>
                  )}
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
