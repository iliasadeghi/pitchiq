import { useCountUp } from '../../hooks/useCountUp';
import { Container } from '../ui/Container';

interface Stat {
  label: string;
  value: number;
  suffix: string;
}

const stats: readonly Stat[] = [
  { label: 'Duels played today', value: 318000, suffix: '+' },
  { label: 'Fact-checked questions', value: 12500, suffix: '+' },
  { label: 'Countries competing', value: 142, suffix: '' },
  { label: 'Years of history', value: 150, suffix: '' },
];

function Counter({ stat }: { stat: Stat }) {
  const { ref, value } = useCountUp(stat.value);
  return (
    // dt must come first in the markup; flex-col-reverse shows the number above the label.
    <div className="flex flex-col-reverse px-4 py-6 sm:px-8">
      <dt className="mt-1 font-display text-base font-bold uppercase tracking-widest text-muted">
        {stat.label}
      </dt>
      <dd className="display text-4xl tabular-nums text-ink sm:text-6xl">
        <span ref={ref}>{value.toLocaleString('en-US')}</span>
        <span className="text-volt">{stat.suffix}</span>
      </dd>
    </div>
  );
}

export function StatsBar() {
  return (
    <section aria-label="PitchIQ in numbers" className="relative z-10 -mt-10">
      <Container>
        <dl className="grid grid-cols-2 divide-line/10 overflow-hidden rounded-2xl border border-line/10 bg-surface shadow-card lg:grid-cols-4 lg:divide-x [&>div:nth-child(-n+2)]:border-b [&>div:nth-child(-n+2)]:border-line/10 lg:[&>div:nth-child(-n+2)]:border-b-0">
          {stats.map((stat) => (
            <Counter key={stat.label} stat={stat} />
          ))}
        </dl>
      </Container>
    </section>
  );
}
