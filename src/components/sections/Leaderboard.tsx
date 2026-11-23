import { Flame } from 'lucide-react';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { boards, leaderboard, you, type Board, type Player } from '../../data/leaderboard';
import { divisionFor } from '../../data/ranks';
import { cn } from '../../lib/cn';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

const podium = ['text-gold', 'text-ink', 'text-[#9a4f1f] dark:text-[#e8a06a]'];

function Row({ player, rank, isYou }: { player: Player; rank: number; isYou?: boolean }) {
  // Weekly points are not ratings, so only show a division for rating-based boards.
  const division = player.rating >= 1000 ? divisionFor(player.rating).name : null;
  return (
    <tr className={cn('border-t border-line/10', isYou ? 'bg-volt/10' : 'hover:bg-ink/5')}>
      <td
        className={cn('display w-14 py-3 pl-4 text-3xl sm:pl-6', podium[rank - 1] ?? 'text-muted')}
      >
        {rank.toLocaleString('en-US')}
      </td>
      <td className="py-3">
        <div className="flex items-center gap-3">
          <Avatar name={player.name} />
          <div className="min-w-0">
            <p className={cn('truncate font-semibold', isYou && 'text-volt')}>{player.name}</p>
            <p className="text-xs text-muted">{player.country}</p>
          </div>
        </div>
      </td>
      <td className="hidden py-3 md:table-cell">
        {division && <Badge tone={division === 'GOAT' ? 'gold' : 'neutral'}>{division}</Badge>}
      </td>
      <td className="display py-3 text-right text-2xl tabular-nums">
        {player.rating.toLocaleString('en-US')}
      </td>
      <td className="hidden py-3 text-right tabular-nums text-muted sm:table-cell">
        {player.wins}–{player.losses}
      </td>
      <td className="py-3 pr-4 text-right sm:pr-6">
        {player.streak > 0 ? (
          <span className="inline-flex items-center gap-1 font-display text-xl font-bold text-blaze">
            <Flame className="size-4" aria-hidden="true" />
            {player.streak}
          </span>
        ) : (
          <span className="text-muted">–</span>
        )}
      </td>
    </tr>
  );
}

export default function Leaderboard() {
  const [board, setBoard] = useState<Board>('Global');
  const baseId = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  // Tablist keyboard pattern: arrows move between tabs and select them.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const nextIndex = (index + delta + boards.length) % boards.length;
    setBoard(boards[nextIndex] ?? 'Global');
    tabs.current[nextIndex]?.focus();
  };

  const rows = leaderboard[board];
  const pinYou = board !== 'Friends';

  return (
    <Section
      id="leaderboard"
      kicker="Leaderboard"
      title={
        <>
          Who knows <span className="text-gold">the most?</span>
        </>
      }
      subtitle="Every duel moves the table. Climb the global rankings, top this week's chart, or just beat your mates."
    >
      <Reveal>
        <div className="overflow-hidden rounded-2xl border border-line/10 bg-surface shadow-card">
          <div
            role="tablist"
            aria-label="Leaderboard"
            className="flex gap-1 border-b border-line/10 bg-bg/50 p-2"
          >
            {boards.map((b, i) => (
              <button
                key={b}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                type="button"
                id={`${baseId}-tab-${i}`}
                aria-selected={board === b}
                aria-controls={`${baseId}-panel`}
                tabIndex={board === b ? 0 : -1}
                onClick={() => setBoard(b)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  'min-h-11 flex-1 rounded-lg px-4 font-display text-lg font-bold uppercase tracking-wide transition sm:flex-none',
                  board === b ? 'bg-volt text-volt-ink' : 'text-muted hover:text-ink',
                )}
              >
                {b}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${boards.indexOf(board)}`}
            className="overflow-x-auto"
          >
            <table className="w-full text-left text-sm">
              <caption className="sr-only">{board} leaderboard (fictional players)</caption>
              <thead className="font-display text-sm uppercase tracking-widest text-muted">
                <tr>
                  <th scope="col" className="py-3 pl-4 font-bold sm:pl-6">
                    #
                  </th>
                  <th scope="col" className="py-3 font-bold">
                    Player
                  </th>
                  <th scope="col" className="hidden py-3 font-bold md:table-cell">
                    Division
                  </th>
                  <th scope="col" className="py-3 text-right font-bold">
                    {board === 'This week' ? 'Points' : 'Rating'}
                  </th>
                  <th scope="col" className="hidden py-3 text-right font-bold sm:table-cell">
                    W–L
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-bold sm:pr-6">
                    Streak
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p, i) => (
                  <Row key={p.name} player={p} rank={i + 1} isYou={p.name === 'You'} />
                ))}
                {pinYou && (
                  <Row
                    player={{ name: 'You', country: 'CAN', ...you }}
                    rank={board === 'Global' ? you.rank : 2140}
                    isYou
                  />
                )}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
