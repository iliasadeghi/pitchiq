import { site } from '../../config/site';
import { cn } from '../../lib/cn';

/** Brand mark: a slanted "lightning pitch" stroke with a ball on brand green, plus the wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <svg aria-hidden="true" viewBox="0 0 64 64" className="size-9">
        <rect width="64" height="64" rx="14" className="fill-[#072e24]" />
        <path d="M14 46 30 12h20L34 46z" className="fill-[#c6ff00]" />
        <circle cx="44" cy="44" r="8" className="fill-[#ff5433]" />
      </svg>
      <span className="text-2xl font-bold leading-none tracking-tight">
        {site.name.slice(0, -2)}
        <span className="text-volt">{site.name.slice(-2)}</span>
      </span>
    </span>
  );
}
