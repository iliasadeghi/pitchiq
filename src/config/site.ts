/** Single place to rebrand the site: name, copy, navigation and CTA labels. */
export const site = {
  name: 'PitchIQ',
  tagline: 'Prove your ball knowledge.',
  description:
    'The competitive soccer quiz app. Duel fans head-to-head on players, teams, cups and legendary matches.',
  livePlayers: 12483,
  cta: {
    nav: 'Play now',
    primary: 'Start a duel',
    secondary: 'Challenge a friend',
    waitlist: 'Get early access',
  },
  nav: [
    { id: 'modes', label: 'Modes' },
    { id: 'play', label: 'Play' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'ranks', label: 'Ranks' },
    { id: 'cup', label: 'Weekly Cup' },
  ],
  footer: [
    { title: 'Play', links: ['Duels', 'Daily Kickoff', 'Weekly Cup', 'Club Leagues'] },
    { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
    { title: 'Support', links: ['Help centre', 'Fair play', 'Privacy', 'Terms'] },
  ],
  socials: ['X', 'Instagram', 'YouTube', 'Discord'],
} as const;
