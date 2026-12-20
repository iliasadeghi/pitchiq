/** All players are fictional. Country codes are FIFA-style three-letter codes. */
export interface Player {
  name: string;
  country: string;
  rating: number;
  wins: number;
  losses: number;
  streak: number;
}

export const boards = ['Global', 'This week', 'Friends'] as const;
export type Board = (typeof boards)[number];

export const leaderboard: Record<Board, readonly Player[]> = {
  Global: [
    { name: 'Kofi_Nine', country: 'GHA', rating: 2841, wins: 1412, losses: 388, streak: 14 },
    { name: 'Marta.Tiki', country: 'BRA', rating: 2796, wins: 1290, losses: 402, streak: 9 },
    { name: 'TheGaffer88', country: 'ENG', rating: 2754, wins: 1188, losses: 431, streak: 3 },
    { name: 'Lena_Libero', country: 'GER', rating: 2731, wins: 1104, losses: 377, streak: 7 },
    { name: 'Ramos.Tactico', country: 'ESP', rating: 2702, wins: 998, losses: 365, streak: 2 },
    { name: 'Yuki_Volley', country: 'JPN', rating: 2688, wins: 1021, losses: 410, streak: 5 },
    { name: 'Amara10', country: 'NGA', rating: 2650, wins: 902, losses: 344, streak: 11 },
    { name: 'Luca.Regista', country: 'ITA', rating: 2633, wins: 955, losses: 399, streak: 1 },
  ],
  'This week': [
    { name: 'Amara10', country: 'NGA', rating: 412, wins: 61, losses: 9, streak: 11 },
    { name: 'Sami_Falso9', country: 'MAR', rating: 398, wins: 58, losses: 12, streak: 6 },
    { name: 'Kofi_Nine', country: 'GHA', rating: 377, wins: 55, losses: 14, streak: 14 },
    { name: 'Nico.Enganche', country: 'ARG', rating: 351, wins: 49, losses: 11, streak: 4 },
    { name: 'Ivy_Sweeper', country: 'USA', rating: 340, wins: 47, losses: 13, streak: 2 },
    { name: 'Marta.Tiki', country: 'BRA', rating: 322, wins: 44, losses: 15, streak: 9 },
    { name: 'Hamid.Wing', country: 'IRN', rating: 309, wins: 41, losses: 12, streak: 3 },
    { name: 'Freya_Box2Box', country: 'SWE', rating: 297, wins: 40, losses: 16, streak: 0 },
  ],
  Friends: [
    { name: 'Dani_Pressing', country: 'CAN', rating: 1984, wins: 402, losses: 211, streak: 4 },
    { name: 'You', country: 'CAN', rating: 1876, wins: 318, losses: 190, streak: 3 },
    { name: 'Omar.Libero', country: 'EGY', rating: 1802, wins: 287, losses: 205, streak: 0 },
    { name: 'Chloe_Nutmeg', country: 'FRA', rating: 1755, wins: 260, losses: 198, streak: 2 },
    { name: 'Big_Sam_Fan', country: 'SCO', rating: 1610, wins: 201, losses: 230, streak: 1 },
  ],
};

/** The visitor's own (fictional) standing, pinned under the Global and weekly tables. */
export const you = { rank: 1284, rating: 1876, wins: 318, losses: 190, streak: 3 };

/** Simulated opponents for the playable duel. */
export type Rival = Pick<Player, 'name' | 'country' | 'rating'>;
export const rivals: readonly [Rival, ...Rival[]] = [
  { name: 'Marta.Tiki', country: 'BRA', rating: 1902 },
  { name: 'Lena_Libero', country: 'GER', rating: 1868 },
  { name: 'Sami_Falso9', country: 'MAR', rating: 1891 },
  { name: 'Nico.Enganche', country: 'ARG', rating: 1845 },
];

/** Headline chips under the navigation (fictional). */
export interface Headline {
  text: string;
  icon: 'swords' | 'trophy' | 'flame' | 'calendar';
  href: string;
}

export const headlines: readonly Headline[] = [
  {
    text: 'Kofi_Nine beats Lena_Libero 640–520 in a Players duel',
    icon: 'swords',
    href: '#leaderboard',
  },
  { text: 'Weekly Cup draw: 64 fans, kick-off Saturday', icon: 'trophy', href: '#cup' },
  { text: 'TheGaffer88 extends win streak to 22', icon: 'flame', href: '#leaderboard' },
  { text: 'Daily Kickoff: 48,210 fans played today', icon: 'calendar', href: '#quizzes' },
];
