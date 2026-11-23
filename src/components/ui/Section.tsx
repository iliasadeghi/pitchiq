import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Container } from './Container';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  /** Small label above the title, e.g. "Game modes". */
  kicker: string;
  title: ReactNode;
  subtitle?: string;
  /** Optional element shown to the right of the heading on wide screens. */
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Page section with a broadcast-style heading block; the id doubles as the anchor target. */
export function Section({ id, kicker, title, subtitle, aside, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('relative py-20 sm:py-28', className)}
    >
      <Container>
        <Reveal className="mb-10 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 flex items-center gap-3 font-display text-base font-bold uppercase tracking-[0.2em] text-volt">
              <span aria-hidden="true" className="h-1 w-8 -skew-x-12 bg-volt" />
              {kicker}
            </p>
            <h2 id={`${id}-title`} className="display text-5xl sm:text-6xl lg:text-7xl">
              {title}
            </h2>
            {subtitle && <p className="mt-5 max-w-2xl text-lg text-muted">{subtitle}</p>}
          </div>
          {aside}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
