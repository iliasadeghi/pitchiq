import { questions, type Category, type Question } from '../data/questions';

export const ROUNDS = 5;
/** Time allowed per question in timed mode, in milliseconds. */
export const TIME_LIMIT = 15_000;
/** Chance the simulated rival answers correctly. */
const RIVAL_ACCURACY = 0.65;

export type Pick = Category | 'Mixed';

/** Event a quiz card sends so the duel opens its lobby on that category. */
export const DUEL_PICK_EVENT = 'pitchiq:duel-pick';

export function requestDuel(pick: Pick): void {
  window.dispatchEvent(new CustomEvent<Pick>(DUEL_PICK_EVENT, { detail: pick }));
}

export interface RivalMove {
  choice: number;
  /** Milliseconds after the question appears. */
  at: number;
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

export function buildDeck(pick: Pick): Question[] {
  const pool = pick === 'Mixed' ? questions : questions.filter((q) => q.category === pick);
  return shuffle(pool).slice(0, ROUNDS);
}

export function planRivalMove(q: Question): RivalMove {
  const wrong = [0, 1, 2, 3].filter((i) => i !== q.answer);
  const correct = Math.random() < RIVAL_ACCURACY;
  return {
    choice: correct ? q.answer : (wrong[Math.floor(Math.random() * wrong.length)] ?? 0),
    at: 2500 + Math.random() * 9000,
  };
}

/** 100 points for a right answer, plus up to 50 for speed when the clock is on. */
export function points(correct: boolean, elapsedMs: number, timed: boolean): number {
  if (!correct) return 0;
  if (!timed) return 100;
  return 100 + Math.round((50 * Math.max(0, TIME_LIMIT - elapsedMs)) / TIME_LIMIT);
}
