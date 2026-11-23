export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faq: readonly FaqItem[] = [
  {
    id: 'f1',
    question: 'Is PitchIQ free to play?',
    answer:
      'Yes. Duels, the Daily Kickoff and the Weekly Cup are free. An optional Season Pass adds extra modes and stats, and never sells answers or advantages.',
  },
  {
    id: 'f2',
    question: 'How does matchmaking work?',
    answer:
      'Every player has a rating. Win and it goes up, lose and it drops, so you are always matched with fans at a similar level.',
  },
  {
    id: 'f3',
    question: 'Can I challenge my friends directly?',
    answer:
      'Yes. Send a challenge link, start a private Club League, or compare Daily Kickoff scores at the end of the day.',
  },
  {
    id: 'f4',
    question: 'What do the questions cover?',
    answer:
      'Players, clubs and national teams, cups and trophies, and legendary matches from the 1930s to today. Every question is fact-checked by our editors.',
  },
  {
    id: 'f5',
    question: 'Can I play without the timer?',
    answer:
      'Yes. Relaxed mode turns off the clock for practice and accessibility. Ranked duels use the timer so everyone plays on equal terms.',
  },
  {
    id: 'f6',
    question: 'Is PitchIQ affiliated with any club or league?',
    answer:
      'No. PitchIQ is an independent fan product and is not affiliated with or endorsed by any club, league or federation.',
  },
];
