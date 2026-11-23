export interface Fixture {
  home: string;
  away: string;
  /** Scores are null for fixtures not yet played. */
  homeScore: number | null;
  awayScore: number | null;
}

export interface Round {
  name: string;
  fixtures: readonly Fixture[];
}

/** Last week's knockout stage (fictional players). */
export const bracket: readonly Round[] = [
  {
    name: 'Quarter-finals',
    fixtures: [
      { home: 'Kofi_Nine', away: 'Freya_Box2Box', homeScore: 720, awayScore: 540 },
      { home: 'Lena_Libero', away: 'Hamid.Wing', homeScore: 610, awayScore: 630 },
      { home: 'Amara10', away: 'Luca.Regista', homeScore: 690, awayScore: 480 },
      { home: 'Marta.Tiki', away: 'Yuki_Volley', homeScore: 650, awayScore: 645 },
    ],
  },
  {
    name: 'Semi-finals',
    fixtures: [
      { home: 'Kofi_Nine', away: 'Hamid.Wing', homeScore: 700, awayScore: 560 },
      { home: 'Amara10', away: 'Marta.Tiki', homeScore: 590, awayScore: 610 },
    ],
  },
  {
    name: 'Final',
    fixtures: [{ home: 'Kofi_Nine', away: 'Marta.Tiki', homeScore: 735, awayScore: 700 }],
  },
];

/** Next Saturday 18:00 UTC: when the next Weekly Cup kicks off. */
export function nextKickoff(from = new Date()): Date {
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate(), 18));
  const daysUntilSaturday = (6 - d.getUTCDay() + 7) % 7;
  d.setUTCDate(d.getUTCDate() + daysUntilSaturday);
  if (d <= from) d.setUTCDate(d.getUTCDate() + 7);
  return d;
}
