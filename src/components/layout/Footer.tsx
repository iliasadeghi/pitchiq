import { AtSign, Camera, Globe, MessageCircle, Play } from 'lucide-react';
import { site } from '../../config/site';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';

// Generic glyphs stand in for brand logos (no third-party marks).
const socialIcons = {
  X: AtSign,
  Instagram: Camera,
  YouTube: Play,
  Discord: MessageCircle,
} as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line/10 bg-surface/60 pt-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">
              {site.tagline} {site.description}
            </p>
            <ul className="mt-6 flex gap-2">
              {site.socials.map((name) => {
                const Icon = socialIcons[name];
                return (
                  <li key={name}>
                    <a
                      href="#top"
                      aria-label={`${name} (placeholder)`}
                      className="inline-flex size-11 items-center justify-center rounded-lg border border-line/15 transition hover:border-volt hover:text-volt"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {site.footer.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="font-display text-lg font-bold uppercase tracking-widest text-volt">
                  {col.title}
                </h2>
                <ul className="mt-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="inline-flex min-h-11 items-center text-sm text-muted hover:text-ink"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-line/10 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Independent fan product, not affiliated with
            any club, league or federation. Players and results shown are fictional. Photos:{' '}
            <a href="https://unsplash.com" className="underline hover:text-ink">
              Unsplash
            </a>
            .
          </p>
          <p className="inline-flex shrink-0 items-center gap-2">
            <Globe className="size-4" aria-hidden="true" />
            English · Global
          </p>
        </div>
      </Container>
      <p
        aria-hidden="true"
        className="display text-outline pointer-events-none -mb-6 select-none whitespace-nowrap text-center text-[22vw] leading-none opacity-40"
      >
        {site.name}
      </p>
    </footer>
  );
}
