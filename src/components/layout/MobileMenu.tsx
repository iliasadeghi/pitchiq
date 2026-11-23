import { AnimatePresence, m } from 'framer-motion';
import { X, Zap } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { site } from '../../config/site';
import { cn } from '../../lib/cn';
import { ButtonLink } from '../ui/Button';
import { Logo } from '../ui/Logo';

interface MobileMenuProps {
  open: boolean;
  active: string | null;
  onClose: () => void;
}

/** Slide-in navigation panel for small screens. Escape closes it; focus moves in and is restored. */
export function MobileMenu({ open, active, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <m.div
            aria-hidden="true"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="stripes absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col border-l border-line/10 bg-surface p-5"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex size-11 items-center justify-center rounded-lg border border-line/20"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-10 flex-1">
              <ul className="flex flex-col gap-1">
                {site.nav.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={onClose}
                      aria-current={active === item.id ? 'location' : undefined}
                      className={cn(
                        'display flex min-h-14 items-center gap-4 rounded-lg px-3 text-4xl hover:bg-white/5',
                        active === item.id && 'text-volt',
                      )}
                    >
                      <span aria-hidden="true" className="w-8 text-lg text-muted">
                        0{i + 1}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <ButtonLink href="#play" onClick={onClose} size="lg" className="w-full">
              <Zap className="size-5" aria-hidden="true" />
              {site.cta.nav}
            </ButtonLink>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
