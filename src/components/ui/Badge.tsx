import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Tone = 'volt' | 'blaze' | 'gold' | 'neutral';

const tones: Record<Tone, string> = {
  volt: 'bg-volt/15 text-volt ring-volt/30',
  blaze: 'bg-blaze/15 text-blaze ring-blaze/30',
  gold: 'bg-gold/15 text-gold ring-gold/30',
  neutral: 'bg-ink/10 text-ink ring-ink/15',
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
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
