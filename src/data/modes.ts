import type { PhotoKey } from './images';

export type ModeIcon = 'swords' | 'calendar' | 'heart' | 'timer' | 'trophy' | 'users';

export interface GameMode {
  id: string;
  name: string;
  tag: string;
  description: string;
  icon: ModeIcon;
  photo: PhotoKey;
  /** Shown as a large tile in the bento grid. */
  featured?: boolean;
}

export const modes: readonly GameMode[] = [
  {
    id: 'duel',
    name: 'Head-to-Head',
    tag: '1v1 · Ranked',
    description:
      'Get matched with a fan at your level. Same questions, same clock. Fastest correct answer takes the points.',
    icon: 'swords',
    photo: 'flareFans',
    featured: true,
  },
  {
    id: 'daily',
    name: 'Daily Kickoff',
    tag: 'Daily · 10 questions',
    description: 'One fresh set a day for everyone. Compare your score with friends at full-time.',
    icon: 'calendar',
    photo: 'kickoff',
  },
  {
    id: 'survival',
    name: 'Sudden Death',
    tag: 'Solo · 3 lives',
    description: 'Keep answering until you miss three. How deep can your knowledge go?',
    icon: 'heart',
    photo: 'ballNight',
  },
  {
    id: 'blitz',
    name: 'Blitz 60',
    tag: 'Solo · 60 seconds',
    description: 'As many right answers as you can in one minute. Pure reflexes.',
    icon: 'timer',
    photo: 'stadiumGreen',
  },
  {
    id: 'cup',
    name: 'Weekly Cup',
    tag: 'Knockout · 64 fans',
    description:
      'Group stage on Saturday, final on Sunday night. Winners take the Golden Boot badge.',
    icon: 'trophy',
    photo: 'trophyWall',
  },
  {
    id: 'leagues',
    name: 'Club Leagues',
    tag: 'Private · Friends',
    description:
      'Start a league with your mates, play a fixture every day and settle who knows best.',
    icon: 'users',
    photo: 'crowd',
  },
];
