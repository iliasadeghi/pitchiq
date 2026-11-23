import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg font-display font-extrabold uppercase italic tracking-wide transition duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-volt text-volt-ink shadow-volt hover:-translate-y-0.5 hover:brightness-110',
  secondary:
    'border border-line/25 bg-white/5 text-ink backdrop-blur hover:border-volt hover:text-volt',
  ghost: 'text-ink hover:bg-white/10',
};

const sizes: Record<Size, string> = {
  md: 'min-h-11 px-5 text-base',
  lg: 'min-h-14 px-8 text-xl',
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
