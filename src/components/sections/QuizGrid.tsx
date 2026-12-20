import { quizCards, type QuizCard, type TileTone } from '../../data/quizzes';
import { requestDuel } from '../../lib/duel';
import { cn } from '../../lib/cn';
import { Photo } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { Panel, Section } from '../ui/Section';

// Dark gradients so white tile text stays above 4.5:1 contrast.
const tones: Record<TileTone, string> = {
  pitch: 'from-[#072e24] to-[#0d6b45]',
  sky: 'from-[#0c3a5e] to-[#0369a1]',
  blaze: 'from-[#5f170b] to-[#b8290f]',
  gold: 'from-[#4a2f00] to-[#8a5800]',
};

/** Split artwork: a branded word tile on the left, a photo on the right. Decorative. */
function Tile({ card }: { card: QuizCard }) {
  return (
    <div
      aria-hidden="true"
      className="grid aspect-[16/10] grid-cols-2 gap-1 overflow-hidden rounded-tile bg-surface"
    >
      <div
        className={cn(
          'relative flex flex-col justify-center overflow-hidden rounded-l-tile bg-gradient-to-br p-3 text-white',
          tones[card.tone],
        )}
      >
        <span className="absolute -right-6 -top-6 size-20 rounded-full bg-white/10" />
        <span className="absolute -bottom-8 left-4 size-16 rounded-full bg-white/10" />
        {card.tile.over && <span className="relative text-xs italic">{card.tile.over}</span>}
        <span className="relative text-3xl font-black italic leading-none tracking-tight sm:text-4xl">
          {card.tile.word}
        </span>
        <span className="relative mt-1 text-[0.7rem] leading-tight text-white/90">
          {card.tile.caption}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-r-tile">
        <Photo
          photo={card.photo}
          alt=""
          widths={[240, 400]}
          sizes="(min-width: 1280px) 120px, (min-width: 640px) 25vw, 50vw"
          className="transition duration-500 group-hover:scale-105"
        />
      </div>
    </div>
  );
}

function CardBody({ card }: { card: QuizCard }) {
  return (
    <>
      <Tile card={card} />
      <span className="mt-3 block text-lg font-bold leading-snug group-hover:text-volt">
        {card.title}
      </span>
      <span className="mt-auto block pt-3 text-sm text-muted">{card.label}</span>
    </>
  );
}

const cardClass =
  'group flex h-full w-full flex-col rounded-tile p-2 text-left transition hover:bg-bg';

function openDuel(card: QuizCard) {
  if (card.action.type !== 'duel') return;
  requestDuel(card.action.pick);
  document.getElementById('play')?.scrollIntoView();
}

export default function QuizGrid() {
  return (
    <Section
      id="quizzes"
      kicker="Quizzes"
      title="Pick a quiz, beat a rival"
      subtitle="Every card opens the playable duel demo on that topic."
    >
      <Panel>
        <ul className="grid gap-x-2 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {quizCards.map((card, i) => (
            <li key={card.id}>
              <Reveal delay={(i % 5) * 0.04} className="h-full">
                {card.action.type === 'duel' ? (
                  <button type="button" onClick={() => openDuel(card)} className={cardClass}>
                    <CardBody card={card} />
                  </button>
                ) : (
                  <a href={card.action.href} className={cardClass}>
                    <CardBody card={card} />
                  </a>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </Panel>
    </Section>
  );
}
