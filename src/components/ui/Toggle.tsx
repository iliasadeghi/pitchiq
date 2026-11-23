import { cn } from '../../lib/cn';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Visible label, also the switch's accessible name. */
  label: string;
  className?: string;
}

/** Accessible on/off switch (role="switch") with its label inside the hit area. */
export function Toggle({ checked, onChange, label, className }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'inline-flex min-h-11 items-center gap-3 rounded-lg text-sm font-semibold',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'relative h-7 w-12 shrink-0 rounded-full border transition-colors',
          checked ? 'border-volt bg-volt' : 'border-line/25 bg-white/10',
        )}
      >
        <span
          className={cn(
            'absolute top-1/2 size-5 -translate-y-1/2 rounded-full shadow transition-all duration-200',
            checked ? 'left-[calc(100%-1.4rem)] bg-volt-ink' : 'left-1 bg-white',
          )}
        />
      </span>
      {label}
    </button>
  );
}
