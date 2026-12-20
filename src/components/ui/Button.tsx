import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'join';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-volt text-volt-ink hover:brightness-110',
  secondary: 'bg-surface text-ink shadow-ring hover:shadow-volt',
  ghost: 'text-ink hover:bg-ink/10',
  // Gradient-outlined pill for "join" calls to action.
  join: 'ring-gradient text-ink hover:brightness-95',
};

const sizes: Record<Size, string> = {
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-12 px-7 text-base',
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
}

const classes = ({ variant = 'primary', size = 'md' }: StyleProps, extra?: string) =>
  cn(base, variants[variant], sizes[size], extra);

export const Button = forwardRef<
  HTMLButtonElement,
  StyleProps & ButtonHTMLAttributes<HTMLButtonElement>
>(function Button({ variant, size, className, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} className={classes({ variant, size }, className)} {...rest} />
  );
});

export function ButtonLink({
  variant,
  size,
  className,
  ...rest
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  // eslint-disable-next-line jsx-a11y/anchor-has-content -- content arrives through `rest.children`
  return <a className={classes({ variant, size }, className)} {...rest} />;
}
