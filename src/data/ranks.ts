export interface Division {
  id: string;
  name: string;
  from: number;
}

/** Rating thresholds for each division, lowest first. */
export const divisions: readonly [Division, ...Division[]] = [
  { id: 'sunday', name: 'Sunday League', from: 0 },
  { id: 'semi', name: 'Semi-Pro', from: 1000 },
  { id: 'pro', name: 'Pro', from: 1500 },
  { id: 'world', name: 'World Class', from: 2200 },
  { id: 'goat', name: 'GOAT', from: 2700 },
];

export function divisionFor(rating: number): Division {
  return [...divisions].reverse().find((d) => rating >= d.from) ?? divisions[0];
}

export type BadgeIcon = 'flame' | 'shield' | 'hourglass' | 'globe' | 'zap' | 'crown';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: BadgeIcon;
  unlocked: boolean;
}

export const achievements: readonly Achievement[] = [
  {
    id: 'hattrick',
    name: 'Hat-trick',
    description: 'Win 3 duels in a row',
    icon: 'flame',
    unlocked: true,
  },
  {
    id: 'clean',
    name: 'Clean Sheet',
    description: 'Answer a full duel without a miss',
    icon: 'shield',
    unlocked: true,
  },
  {
    id: 'time',
    name: 'Time Traveller',
    description: '50 legendary-game questions right',
    icon: 'hourglass',
    unlocked: true,
  },
  {
    id: 'globe',
    name: 'Globetrotter',
    description: 'Beat rivals from 10 countries',
    icon: 'globe',
    unlocked: false,
  },
  {
    id: 'blitz',
    name: 'Lightning Boots',
    description: 'Score 20+ in Blitz 60',
    icon: 'zap',
    unlocked: false,
  },
  {
    id: 'cup',
    name: 'Golden Boot',
    description: 'Win a Weekly Cup',
    icon: 'crown',
    unlocked: false,
  },
];
