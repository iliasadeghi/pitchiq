import { m } from 'framer-motion';
import { ArrowRight, Layers, RotateCcw, Trophy } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { rivals, type Rival } from '../../../data/leaderboard';
import type { Question } from '../../../data/questions';
import { cn } from '../../../lib/cn';
import {
  buildDeck,
  DUEL_PICK_EVENT,
  planRivalMove,
  points,
  ROUNDS,
  TIME_LIMIT,
  type Pick,
  type RivalMove,
} from '../../../lib/duel';
import { Avatar } from '../../ui/Avatar';
import { Button } from '../../ui/Button';
import { Section } from '../../ui/Section';
import { DuelLobby } from './DuelLobby';

type Phase = 'lobby' | 'matching' | 'question' | 'reveal' | 'result';

interface RoundResult {
  you: number;
  rival: number;
  yourChoice: number | null;
  rivalChoice: number;
}

const sum = (results: readonly RoundResult[], who: 'you' | 'rival') =>
  results.reduce((total, r) => total + r[who], 0);

export default function Duel() {
  const [pick, setPick] = useState<Pick>('Mixed');
  const [relaxed, setRelaxed] = useState(false);
  const [phase, setPhase] = useState<Phase>('lobby');
  const [deck, setDeck] = useState<Question[]>([]);
  const [rival, setRival] = useState<Rival>(rivals[0]);
  const [round, setRound] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);
  const [rivalMove, setRivalMove] = useState<RivalMove>({ choice: 0, at: 0 });
  const [results, setResults] = useState<RoundResult[]>([]);

  const questionRef = useRef<HTMLHeadingElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  // Set once a round is answered, so a click and a timeout in the same tick only count once.
  const lockedRef = useRef(false);

  const question = deck[round];
  const timed = !relaxed;
  const elapsed = now - startedAt;
  const yourScore = sum(results, 'you');
  const rivalScore = sum(results, 'rival');
  const last = results[results.length - 1];

  // A quiz card picked a category: open the lobby on it and hand focus to "Find opponent".
  useEffect(() => {
    const onPick = (e: Event) => {
      setPick((e as CustomEvent<Pick>).detail);
      setPhase('lobby');
      window.requestAnimationFrame(() =>
        document
          .querySelector<HTMLButtonElement>('#play [data-find-opponent]')
          ?.focus({ preventScroll: true }),
      );
    };
    window.addEventListener(DUEL_PICK_EVENT, onPick);
    return () => window.removeEventListener(DUEL_PICK_EVENT, onPick);
  }, []);

  const start = () => {
    setDeck(buildDeck(pick));
    setRival(rivals[Math.floor(Math.random() * rivals.length)] ?? rivals[0]);
    setResults([]);
    setPhase('matching');
  };

  const beginRound = useCallback((index: number, cards: readonly Question[]) => {
    const q = cards[index];
    if (!q) return;
    const t = Date.now();
    lockedRef.current = false;
    setRound(index);
    setRivalMove(planRivalMove(q));
    setStartedAt(t);
    setNow(t);
    setPhase('question');
  }, []);

  const answer = useCallback(
    (choice: number | null) => {
      if (phase !== 'question' || !question || lockedRef.current) return;
      lockedRef.current = true;
      const ms = Math.min(Date.now() - startedAt, TIME_LIMIT);
      setResults((prev) => [
        ...prev,
        {
          you: points(choice === question.answer, ms, timed),
          rival: points(rivalMove.choice === question.answer, rivalMove.at, timed),
          yourChoice: choice,
          rivalChoice: rivalMove.choice,
        },
      ]);
      setPhase('reveal');
    },
    [phase, question, startedAt, timed, rivalMove],
  );

  const next = () => {
    if (round + 1 < deck.length) beginRound(round + 1, deck);
    else setPhase('result');
  };

  // Short "matchmaking" pause before kick-off.
  useEffect(() => {
    if (phase !== 'matching') return;
    const id = window.setTimeout(() => beginRound(0, deck), 1800);
    return () => window.clearTimeout(id);
  }, [phase, deck, beginRound]);

  // Clock tick while a question is open.
  useEffect(() => {
    if (phase !== 'question') return;
    const id = window.setInterval(() => setNow(Date.now()), 100);
    return () => window.clearInterval(id);
  }, [phase]);

  // Time's up counts as no answer.
  useEffect(() => {
    if (phase === 'question' && timed && elapsed >= TIME_LIMIT) answer(null);
  }, [phase, timed, elapsed, answer]);

  // Number keys 1–4 answer, unless the visitor is typing in a form field.
  useEffect(() => {
    if (phase !== 'question') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest('input, textarea, select')) return;
      if (/^[1-4]$/.test(e.key)) answer(Number(e.key) - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, answer]);

  // Keep keyboard and screen-reader focus with the action of each phase.
  useEffect(() => {
    const target =
      phase === 'question'
        ? questionRef
        : phase === 'reveal'
          ? nextRef
          : phase === 'result'
            ? resultRef
            : null;
    target?.current?.focus({ preventScroll: true });
  }, [phase, round]);

  const remaining = Math.max(0, TIME_LIMIT - elapsed);
  const rivalAnswered = phase === 'question' && elapsed >= rivalMove.at;
  const inMatch = phase === 'question' || phase === 'reveal' || phase === 'result';

  return (
    <Section
      id="play"
      kicker="Duel"
      title="Duel a rival"
      subtitle="Same questions, same clock. Right answers score 100, and the faster you are the bigger the bonus. This demo matches you with a simulated rival."
    >
      <div className="glass relative mx-auto min-h-[36rem] max-w-5xl overflow-hidden rounded-panel">
        {inMatch && (
          <Scoreboard
            rival={rival}
            yourScore={yourScore}
            rivalScore={rivalScore}
            results={results}
            round={round}
            phase={phase}
            timed={timed}
            remaining={remaining}
          />
        )}

        {phase === 'lobby' && (
          <DuelLobby
            pick={pick}
            onPick={setPick}
            relaxed={relaxed}
            onRelaxed={setRelaxed}
            onStart={start}
          />
        )}

        {phase === 'matching' && (
          <div
            className="flex min-h-[36rem] flex-col items-center justify-center gap-8 p-8 text-center"
            role="status"
          >
            <div className="flex items-center gap-6 sm:gap-10">
              <PlayerBadge name="You" detail="CAN · 1876" tone="volt" />
              <m.span
                initial={{ scale: 2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="display text-6xl text-gold sm:text-8xl"
              >
                VS
              </m.span>
              <m.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <PlayerBadge
                  name={rival.name}
                  detail={`${rival.country} · ${rival.rating}`}
                  tone="blaze"
                />
              </m.div>
            </div>
            <p className="text-xl font-bold text-muted">Opponent found · {pick} · kick-off…</p>
          </div>
        )}

        {(phase === 'question' || phase === 'reveal') && question && (
          <div className="p-5 sm:p-8">
            <p className="text-base font-bold text-gold">{question.category}</p>
            <h3
              ref={questionRef}
              tabIndex={-1}
              className="mt-2 font-sans text-2xl font-bold normal-case leading-snug outline-none sm:text-3xl"
            >
              {question.question}
            </h3>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {question.options.map((option, i) => {
                const revealed = phase === 'reveal';
                const isAnswer = i === question.answer;
                const isYours = last?.yourChoice === i && revealed;
                const isRivals = last?.rivalChoice === i && revealed;
                return (
                  <li key={option}>
                    <button
                      type="button"
                      onClick={() => answer(i)}
                      disabled={revealed}
                      className={cn(
                        'flex min-h-16 w-full items-center gap-4 rounded-tile border-2 px-4 py-3 text-left text-lg font-semibold transition disabled:cursor-default',
                        !revealed &&
                          'border-line/15 bg-ink/5 hover:-translate-y-0.5 hover:border-volt hover:bg-volt/10',
                        revealed && isAnswer && 'border-volt bg-volt/15',
                        revealed && !isAnswer && isYours && 'border-blaze bg-blaze/15',
                        revealed && !isAnswer && !isYours && 'border-line/10 opacity-50',
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="display inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink/10 text-xl"
                      >
                        {i + 1}
                      </span>
                      <span className="flex-1">{option}</span>
                      {isYours && <Tag tone="volt">You</Tag>}
                      {isRivals && (
                        <Tag tone="blaze">{rival.name.split(/[._]/)[0] ?? rival.name}</Tag>
                      )}
                      {revealed && isAnswer && <span className="sr-only">(correct answer)</span>}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div aria-live="polite" className="mt-5 min-h-[7.5rem]">
              {phase === 'question' && (
                <p className="flex items-center gap-2 text-sm text-muted">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-2 rounded-full',
                      rivalAnswered ? 'animate-pulse-dot bg-blaze' : 'bg-ink/30',
                    )}
                  />
                  {rivalAnswered ? `${rival.name} has answered!` : `${rival.name} is thinking…`}
                </p>
              )}
              {phase === 'reveal' && last && (
                <div className="flex flex-col gap-4 rounded-tile border border-line/10 bg-bg/50 p-4 sm:flex-row sm:items-center">
                  <div className="flex-1">
                    <p className="display text-2xl">
                      {last.yourChoice === null
                        ? 'Time’s up!'
                        : last.you > 0
                          ? `Correct! +${last.you}`
                          : 'Not this time.'}
                      <span className="ml-3 text-lg text-muted">
                        {rival.name} {last.rival > 0 ? `+${last.rival}` : 'missed'}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-muted">{question.fact}</p>
                  </div>
                  <Button ref={nextRef} onClick={next} className="shrink-0">
                    {round + 1 < deck.length ? 'Next question' : 'Full-time'}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {phase === 'result' && (
          <Result
            headingRef={resultRef}
            yourScore={yourScore}
            rivalScore={rivalScore}
            correct={results.filter((r) => r.you > 0).length}
            rivalName={rival.name}
            onRematch={start}
            onLobby={() => setPhase('lobby')}
          />
        )}
      </div>
    </Section>
  );
}

function Tag({ tone, children }: { tone: 'volt' | 'blaze'; children: string }) {
  return (
    <span
      className={cn(
        'rounded-full px-2 py-0.5 text-sm font-bold',
        tone === 'volt' ? 'bg-volt text-volt-ink' : 'bg-blaze text-bg',
      )}
    >
      {children}
    </span>
  );
}

function PlayerBadge({
  name,
  detail,
  tone,
}: {
  name: string;
  detail: string;
  tone: 'volt' | 'blaze';
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <Avatar
        name={name}
        className={cn(
          'size-20 text-3xl ring-4 sm:size-24',
          tone === 'volt' ? 'ring-volt' : 'ring-blaze',
        )}
      />
      <p className="display text-2xl">{name}</p>
      <p className="text-xs text-muted">{detail}</p>
    </div>
  );
}

interface ScoreboardProps {
  rival: { name: string; country: string };
  yourScore: number;
  rivalScore: number;
  results: readonly RoundResult[];
  round: number;
  phase: Phase;
  timed: boolean;
  remaining: number;
}

function Scoreboard({
  rival,
  yourScore,
  rivalScore,
  results,
  round,
  phase,
  timed,
  remaining,
}: ScoreboardProps) {
  const seconds = Math.ceil(remaining / 1000);
  const fraction = remaining / TIME_LIMIT;
  const urgent = timed && phase === 'question' && seconds <= 5;
  const dots = (who: 'you' | 'rival') =>
    Array.from({ length: ROUNDS }, (_, i) => {
      const r = results[i];
      return (
        <span
          key={i}
          className={cn(
            'h-1.5 w-5 rounded-sm',
            !r ? 'bg-ink/15' : r[who] > 0 ? (who === 'you' ? 'bg-volt' : 'bg-blaze') : 'bg-ink/40',
          )}
        />
      );
    });

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-line/10 bg-bg/60 px-4 py-4 sm:px-8">
      <div className="flex items-center gap-3">
        <Avatar name="You" className="hidden size-12 text-xl sm:inline-flex" />
        <div>
          <p className="text-xs font-semibold text-muted">You</p>
          <p className="display text-4xl tabular-nums text-volt sm:text-5xl">{yourScore}</p>
          <div aria-hidden="true" className="mt-1 flex gap-1">
            {dots('you')}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <p className="text-sm font-bold text-muted">
          {phase === 'result' ? 'Full-time' : `Round ${round + 1} / ${ROUNDS}`}
        </p>
        {phase !== 'result' && (
          <div className="relative mt-1 size-14 sm:size-16">
            {timed && (
              <svg aria-hidden="true" viewBox="0 0 36 36" className="size-full -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  strokeWidth="3"
                  className="stroke-ink/10"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="97.4"
                  strokeDashoffset={97.4 * (1 - (phase === 'question' ? fraction : 0))}
                  className={cn(
                    'transition-[stroke-dashoffset] duration-100',
                    urgent ? 'stroke-blaze' : 'stroke-volt',
                  )}
                />
              </svg>
            )}
            <span
              className={cn(
                'display absolute inset-0 flex items-center justify-center',
                timed ? 'text-2xl' : 'text-sm',
                urgent && 'text-blaze',
              )}
            >
              {timed ? (phase === 'question' ? String(seconds).padStart(2, '0') : '–') : 'Relaxed'}
            </span>
            {timed && phase === 'question' && (
              <span className="sr-only">{seconds} seconds left</span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-end gap-3 text-right">
        <div>
          <p className="truncate text-xs font-semibold text-muted">
            {rival.name} · {rival.country}
          </p>
          <p className="display text-4xl tabular-nums text-blaze sm:text-5xl">{rivalScore}</p>
          <div aria-hidden="true" className="mt-1 flex justify-end gap-1">
            {dots('rival')}
          </div>
        </div>
        <Avatar name={rival.name} className="hidden size-12 text-xl sm:inline-flex" />
      </div>
    </div>
  );
}

interface ResultProps {
  headingRef: RefObject<HTMLHeadingElement>;
  yourScore: number;
  rivalScore: number;
  correct: number;
  rivalName: string;
  onRematch: () => void;
  onLobby: () => void;
}

function Result({
  headingRef,
  yourScore,
  rivalScore,
  correct,
  rivalName,
  onRematch,
  onLobby,
}: ResultProps) {
  const outcome = yourScore > rivalScore ? 'win' : yourScore < rivalScore ? 'loss' : 'draw';
  const title = { win: 'Victory!', loss: 'Defeat.', draw: 'Draw!' }[outcome];
  const delta = { win: +18, loss: -12, draw: +3 }[outcome];
  const line = {
    win: `You out-thought ${rivalName}. Proper ball knowledge.`,
    loss: `${rivalName} edged it this time. Rematch?`,
    draw: 'Level at full-time. Nobody is buying the next round.',
  }[outcome];

  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <m.div
        initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
      >
        <Trophy
          className={cn('size-16', outcome === 'loss' ? 'text-muted' : 'text-gold')}
          aria-hidden="true"
        />
      </m.div>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className={cn(
          'display mt-4 text-7xl outline-none sm:text-8xl',
          outcome === 'win' ? 'text-volt' : outcome === 'loss' ? 'text-blaze' : 'text-gold',
        )}
      >
        {title}
      </h3>
      <p className="mt-3 max-w-md text-lg text-muted">{line}</p>
      <dl className="mt-8 grid w-full max-w-lg grid-cols-3 gap-3">
        {[
          { label: 'Correct', value: `${correct}/${ROUNDS}` },
          { label: 'XP earned', value: `+${Math.round(yourScore / 5)}` },
          { label: 'Rating', value: `${delta > 0 ? '+' : ''}${delta}` },
        ].map((s) => (
          <div
            key={s.label}
            className="flex flex-col-reverse rounded-tile border border-line/10 bg-bg/50 p-4"
          >
            <dt className="text-xs font-semibold text-muted">{s.label}</dt>
            <dd className="display text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={onRematch}>
          <RotateCcw className="size-5" aria-hidden="true" /> Rematch
        </Button>
        <Button size="lg" variant="secondary" onClick={onLobby}>
          <Layers className="size-5" aria-hidden="true" /> Change category
        </Button>
      </div>
    </div>
  );
}
