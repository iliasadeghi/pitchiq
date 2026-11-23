import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Tone = 'volt' | 'blaze' | 'gold' | 'neutral';

const tones: Record<Tone, string> = {
  volt: 'bg-volt/15 text-volt ring-volt/30',
  blaze: 'bg-blaze/15 text-blaze ring-blaze/30',
  gold: 'bg-gold/15 text-gold ring-gold/30',
  neutral: 'bg-white/10 text-ink ring-white/15',
};

export function Badge({
  children,
  tone = 'volt',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-display text-sm font-bold uppercase tracking-wider ring-1 ring-inset',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
