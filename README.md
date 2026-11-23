# PitchIQ: competitive soccer quiz app (landing page)

A frontend-only landing page for **PitchIQ**, a (placeholder) app where fans duel each other on their ball
knowledge: players, teams, cups and legendary matches. It includes a **playable head-to-head duel** against a
simulated rival, a leaderboard, ranked divisions, badges and a Weekly Cup countdown.

All data is static and fictional (players, results, leaderboards). Forms are simulated in the browser; nothing
is sent anywhere. No backend, API, database or auth.

## Tech stack

React 18, Vite, TypeScript (strict), Tailwind CSS 3, Framer Motion, lucide-react. Fonts are self-hosted via
`@fontsource` (Barlow Condensed for the sporty display type, Inter for body text). ESLint (with jsx-a11y) and
Prettier.

## Setup

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
npm run lint
npm run format
```

## Page structure

Live results ticker and sticky nav, hero with a live duel scoreboard, stats bar, game modes (photo bento grid),
**Play** (the interactive duel), leaderboard (Global / This week / Friends tabs), ranks and badges, Weekly Cup
(countdown and last week's bracket), FAQ, early-access sign-up, footer.

## The duel demo

- Pick a category (Players, Teams, Cups, Legendary games or Mixed) and press **Find opponent**.
- Five questions, 15 seconds each. Right answers score 100 plus up to 50 for speed; the rival is simulated
  (about 65% accuracy, answering after 2.5 to 11.5 seconds). See `src/lib/duel.ts`.
- Press 1 to 4 to answer from the keyboard. **Relaxed mode** turns the timer off.
- Questions live in `src/data/questions.ts` (8 per category, each with a short fact shown after answering).

## Customizing

- **Brand name, tagline, nav, CTA text, footer:** `src/config/site.ts`. Page title and meta tags: `index.html`.
- **Colors:** CSS variables in `src/styles/index.css` (`--volt` for you / primary actions, `--blaze` for the
  rival and live states, `--gold` for trophies), mapped to Tailwind names in `tailwind.config.ts`. `:root`
  holds the light palette and `.dark` the dark one; `.dark-zone` keeps photo-backed areas dark in both.
- **Theme:** dark by default, or light if the system prefers it on a first visit. The navbar toggle reveals
  the new theme as an expanding circle and remembers the choice in `localStorage` (`pitchiq-theme`).
- **Photos:** `src/data/images.ts` lists Unsplash photo ids. They are free to use under the
  [Unsplash license](https://unsplash.com/license) and are served, resized, from Unsplash's image CDN. Swap an
  id to change a photo. No photo shows identifiable players, club crests or league logos.
- **Content:** game modes, leaderboard, ranks, Weekly Cup bracket and FAQ are in `src/data/`.
- **Demo error state:** submit an email ending in `@fail.test` to see the sign-up error.

## Deployment

- **Vercel:** zero config. Vercel detects Vite, runs `npm run build` and serves `dist/`.
  From this folder: `npx vercel --prod`.
- **GitHub Pages:** `.github/workflows/deploy.yml` builds with `BASE_PATH=/<repo-name>/` on every push to `main`.
