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

/**
 * Page section: a bold heading row, then the content. The id doubles as the anchor target.
 * Content usually sits in a rounded white panel (see `Panel`).
 */
export function Section({ id, kicker, title, subtitle, aside, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('relative py-12 sm:py-16', className)}
    >
      <Container>
        <Reveal className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-2 text-sm font-semibold text-volt">{kicker}</p>
            <h2 id={`${id}-title`} className="text-3xl sm:text-4xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{subtitle}</p>
            )}
          </div>
          {aside}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}

/** Rounded white panel that holds a section's content. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-panel bg-surface p-4 shadow-ring sm:p-6', className)}>
      {children}
    </div>
  );
}
