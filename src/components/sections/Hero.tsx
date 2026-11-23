import { m } from 'framer-motion';
import { Swords } from 'lucide-react';
import { site } from '../../config/site';
import { categories } from '../../data/questions';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { Photo } from '../ui/Photo';
import { ShareButton } from '../ui/ShareButton';
import { HeroDuelCard } from './HeroDuelCard';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate -mt-[6.25rem] overflow-hidden pb-20 pt-40 sm:pb-28 lg:min-h-[100svh]"
    >
      {/* Stadium photo with dark gradient overlays so text stays readable (AA contrast). */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Photo photo="stadiumNight" alt="" priority sizes="100vw" widths={[800, 1400, 2000]} />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/60" />
        <div className="stripes absolute inset-0 opacity-60" />
        <div className="absolute -left-40 bottom-0 size-[36rem] rounded-full bg-volt/15 blur-[120px]" />
      </div>

      <Container className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-black/40 px-4 py-2 text-sm font-semibold backdrop-blur">
            <span aria-hidden="true" className="size-2.5 animate-pulse-dot rounded-full bg-blaze" />
            {site.livePlayers.toLocaleString('en-US')} fans duelling right now
          </p>
          <h1
            id="hero-title"
            className="display mt-6 text-[3.6rem] sm:text-8xl lg:text-[6.5rem] xl:text-[7.75rem]"
          >
            Prove your <span className="block text-volt">ball knowledge.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/85 sm:text-xl">
            Go head-to-head with fans worldwide on players, teams, cups and legendary matches. Climb
            the divisions, win the Weekly Cup, and settle every pub argument for good.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#play" size="lg">
              <Swords className="size-5" aria-hidden="true" />
              {site.cta.primary}
            </ButtonLink>
            <ShareButton />
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-2 font-display text-lg font-bold uppercase tracking-wider text-muted">
            {categories.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-3 w-1 -skew-x-12 bg-volt" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <m.div
          className="min-w-0"
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroDuelCard />
        </m.div>
      </Container>
    </section>
  );
}
