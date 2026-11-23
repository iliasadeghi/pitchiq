import { cn } from '../../lib/cn';

const palette = [
  'bg-volt text-volt-ink',
  'bg-blaze text-white',
  'bg-sky text-bg',
  'bg-gold text-bg',
];

/** Initials avatar whose color is derived from the name, so it is stable across renders. */
export function Avatar({ name, className }: { name: string; className?: string }) {
  const letters = name
    .replace(/[^A-Za-z]/g, '')
    .slice(0, 2)
    .toUpperCase();
  const hash = [...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-lg font-display font-extrabold italic',
        palette[hash % palette.length],
        className ?? 'size-10 text-lg',
      )}
    >
      {letters}
    </span>
  );
}
