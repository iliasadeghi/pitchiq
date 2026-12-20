import { ArrowUpRight, CalendarDays, Flame, Swords, Trophy, type LucideIcon } from 'lucide-react';
import { headlines, type Headline } from '../../data/leaderboard';
import { Container } from '../ui/Container';

const icons: Record<Headline['icon'], LucideIcon> = {
  swords: Swords,
  trophy: Trophy,
  flame: Flame,
  calendar: CalendarDays,
};

/** Row of latest-result chips under the navigation; scrolls sideways on small screens. */
export function HeadlineChips() {
  return (
    <Container className="py-4">
      <h2 className="sr-only">Latest results</h2>
      <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
        {headlines.map((h) => {
          const Icon = icons[h.icon];
          return (
            <li key={h.text} className="shrink-0">
              <a
                href={h.href}
                className="group flex min-h-11 items-center gap-3 rounded-tile bg-surface py-2 pl-2 pr-4 text-sm shadow-ring transition hover:shadow-card"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-pitch text-[#c6ff00]">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {h.text}
                <ArrowUpRight
                  className="size-4 text-muted transition group-hover:text-ink"
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}
