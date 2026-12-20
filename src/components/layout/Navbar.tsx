import { Menu } from 'lucide-react';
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

const NAV_IDS = site.nav.map((item) => item.id);

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: (origin: { x: number; y: number }) => void;
}

/** Utility bar (scrolls away) above a sticky white navigation bar with rounded lower corners. */
export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const scrolled = useScrolled(48);
  const active = useActiveSection(NAV_IDS);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <div className="hidden border-b border-line/10 md:block">
        <Container className="flex h-10 items-center justify-between text-sm">
          <nav aria-label="Utility">
            <ul className="flex gap-6">
              {site.utility.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted transition-colors hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-muted">Independent fan product</p>
        </Container>
      </div>

      <header className="sticky top-0 z-50">
        <div
          className={cn(
            'rounded-b-panel bg-surface transition-shadow duration-300',
            scrolled ? 'shadow-card' : 'shadow-ring',
          )}
        >
          <Container className="flex h-[4.5rem] items-center gap-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-bg lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
            <a href="#top" aria-label={`${site.name} home`} className="rounded-lg">
              <Logo />
            </a>

            <nav aria-label="Primary" className="ml-6 hidden lg:block">
              <ul className="flex items-center gap-1">
                {site.nav.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={active === item.id ? 'location' : undefined}
                      className={cn(
                        'relative inline-flex min-h-11 items-center rounded-full px-4 text-base font-semibold transition-colors hover:bg-bg',
                        active === item.id && 'bg-bg text-volt',
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              <ButtonLink href="#waitlist" variant="join" className="hidden sm:inline-flex">
                {site.cta.join}
              </ButtonLink>
              <ButtonLink href="#play" className="hidden xl:inline-flex">
                {site.cta.nav}
              </ButtonLink>
            </div>
          </Container>
        </div>
      </header>
      <MobileMenu open={open} active={active} onClose={close} />
    </>
  );
}
