import type { PhotoKey } from './images';
import type { Category } from './questions';

export type TileTone = 'pitch' | 'sky' | 'blaze' | 'gold';

/** What a card does: open the duel demo on a category, or jump to a section. */
export type QuizAction =
  { type: 'duel'; pick: Category | 'Mixed' } | { type: 'link'; href: string };

export interface QuizCard {
  id: string;
  /** Artwork tile text: small line, big word, caption. */
  tile: { over?: string; word: string; caption: string };
  tone: TileTone;
  photo: PhotoKey;
  title: string;
  label: string;
  action: QuizAction;
}

export const quizCards: readonly QuizCard[] = [
  {
    id: 'duel',
    tile: { over: 'Ranked', word: 'Duel', caption: 'Head-to-head, 5 questions' },
    tone: 'pitch',
    photo: 'flareFans',
    title: 'Head-to-Head: duel a rival across every category',
    label: 'Duel',
    action: { type: 'duel', pick: 'Mixed' },
  },
  {
    id: 'daily',
    tile: { over: 'The daily', word: '10', caption: 'Daily Kickoff #042' },
    tone: 'sky',
    photo: 'kickoff',
    title: 'Play today’s Daily Kickoff #042',
    label: 'Daily Kickoff',
    action: { type: 'duel', pick: 'Mixed' },
  },
  {
    id: 'players',
    tile: { word: 'Quiz', caption: 'Name the player' },
    tone: 'pitch',
    photo: 'ballBoot',
    title: 'QUIZ: Can you name the player behind the record?',
    label: 'Players',
    action: { type: 'duel', pick: 'Players' },
  },
  {
    id: 'teams',
    tile: { word: 'Quiz', caption: 'Name the team' },
    tone: 'blaze',
    photo: 'crowd',
    title: 'QUIZ: Which club, which country? Test your teams knowledge',
    label: 'Teams',
    action: { type: 'duel', pick: 'Teams' },
  },
  {
    id: 'cups',
    tile: { word: 'Quiz', caption: 'Name the winner' },
    tone: 'gold',
    photo: 'trophyWall',
    title: 'QUIZ: Cups and trophies from 1930 to today',
    label: 'Cups',
    action: { type: 'duel', pick: 'Cups' },
  },
  {
    id: 'legends',
    tile: { word: 'Quiz', caption: 'Name the match' },
    tone: 'sky',
    photo: 'floodlight',
    title: 'QUIZ: Istanbul, Bern, the Maracanazo. Know your legendary games?',
    label: 'Legendary games',
    action: { type: 'duel', pick: 'Legendary games' },
  },
  {
    id: 'blitz',
    tile: { over: 'Blitz', word: '60', caption: 'One minute, no mercy' },
    tone: 'blaze',
    photo: 'stadiumGreen',
    title: 'Blitz 60: how many can you get right in a minute?',
    label: 'Blitz',
    action: { type: 'duel', pick: 'Mixed' },
  },
  {
    id: 'survival',
    tile: { over: 'Sudden', word: 'Death', caption: 'Three lives' },
    tone: 'pitch',
    photo: 'ballNight',
    title: 'Sudden Death: three lives, how far can you go?',
    label: 'Survival',
    action: { type: 'duel', pick: 'Mixed' },
  },
  {
    id: 'cup',
    tile: { over: 'The weekly', word: 'Cup', caption: '64 fans, one winner' },
    tone: 'gold',
    photo: 'stadiumHigh',
    title: 'Enter this weekend’s Weekly Cup knockout',
    label: 'Weekly Cup',
    action: { type: 'link', href: '#cup' },
  },
  {
    id: 'leagues',
    tile: { over: 'Club', word: 'Leagues', caption: 'Play your mates' },
    tone: 'sky',
    photo: 'fansStand',
    title: 'Start a Club League and play your mates every day',
    label: 'Club Leagues',
    action: { type: 'link', href: '#waitlist' },
  },
];
