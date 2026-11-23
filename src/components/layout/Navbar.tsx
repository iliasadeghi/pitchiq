import { Menu, Zap } from 'lucide-react';
import { useCallback, useState } from 'react';
import { site } from '../../config/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrolled } from '../../hooks/useScrolled';
import { cn } from '../../lib/cn';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';
import { MobileMenu } from './MobileMenu';
import { ThemeToggle } from './ThemeToggle';
import { Ticker } from './Ticker';

const NAV_IDS = site.nav.map((item) => item.id);

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: (origin: { x: number; y: number }) => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const scrolled = useScrolled(8);
  const active = useActiveSection(NAV_IDS);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="sticky top-0 z-50">
      <Ticker />
      <div
        className={cn(
          'border-b transition-all duration-300',
          scrolled
            ? 'border-line/10 bg-bg/85 shadow-card backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4">
          <a href="#top" aria-label={`${site.name} home`} className="rounded-lg">
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex min-h-11 items-center px-3 font-display text-lg font-bold uppercase tracking-wide text-muted transition-colors hover:text-ink',
                      active === item.id &&
                        'text-ink after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:-skew-x-12 after:bg-volt',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <ButtonLink href="#play" className="hidden sm:inline-flex">
              <Zap className="size-4" aria-hidden="true" />
              {site.cta.nav}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-line/20 lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </div>
      <MobileMenu open={open} active={active} onClose={close} />
    </header>
  );
}
