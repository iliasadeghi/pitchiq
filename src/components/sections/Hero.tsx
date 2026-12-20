import { m } from 'framer-motion';
import { Swords } from 'lucide-react';
import { site } from '../../config/site';
import { useCountUp } from '../../hooks/useCountUp';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';
import { ShareButton } from '../ui/ShareButton';

interface Stat {
  label: string;
  value: number;
  suffix: string;
}

const stats: readonly Stat[] = [
  { label: 'Duels today', value: 318000, suffix: '+' },
  { label: 'Questions', value: 12500, suffix: '+' },
  { label: 'Countries', value: 142, suffix: '' },
  { label: 'Years of history', value: 150, suffix: '' },
];

function Counter({ stat }: { stat: Stat }) {
  const { ref, value } = useCountUp(stat.value);
  return (
    // dt must come first in the markup; flex-col-reverse shows the number above the label.
    <div className="flex flex-col-reverse rounded-tile bg-white/5 p-4 shadow-ring">
      <dt className="text-sm text-muted">{stat.label}</dt>
      <dd className="text-3xl font-bold tabular-nums sm:text-4xl">
        <span ref={ref}>{value.toLocaleString('en-US')}</span>
        <span className="text-volt">{stat.suffix}</span>
      </dd>
    </div>
  );
}

/** Deep brand band with angled planes: title, actions and live numbers. Always dark. */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="dark-zone relative isolate overflow-hidden bg-pitch"
    >
      <div aria-hidden="true" className="diagonals absolute inset-0 -z-10" />
      <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
            <span aria-hidden="true" className="size-2.5 animate-pulse-dot rounded-full bg-blaze" />
            {site.livePlayers.toLocaleString('en-US')} fans duelling right now
          </p>
          <h1 id="hero-title" className="mt-6 text-5xl sm:text-6xl lg:text-7xl">
            Prove your <span className="text-volt">ball knowledge.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/85">
            Quizzes and head-to-head duels on players, teams, cups and legendary matches. Climb the
            divisions and win the Weekly Cup.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#play" size="lg">
              <Swords className="size-5" aria-hidden="true" />
              {site.cta.primary}
            </ButtonLink>
            <ShareButton />
          </div>
        </m.div>

        <dl aria-label={`${site.name} in numbers`} className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <Counter key={stat.label} stat={stat} />
          ))}
        </dl>
      </Container>
    </section>
  );
}
