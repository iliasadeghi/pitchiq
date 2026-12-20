import { Search } from 'lucide-react';
import type { PhotoKey } from '../../../data/images';
import { categories, questions } from '../../../data/questions';
import type { Pick } from '../../../lib/duel';
import { cn } from '../../../lib/cn';
import { Button } from '../../ui/Button';
import { Photo } from '../../ui/Photo';
import { Toggle } from '../../ui/Toggle';

const tiles: readonly { pick: Pick; photo: PhotoKey }[] = [
  { pick: 'Mixed', photo: 'stadiumHigh' },
  { pick: 'Players', photo: 'ballBoot' },
  { pick: 'Teams', photo: 'crowd' },
  { pick: 'Cups', photo: 'trophyWall' },
  { pick: 'Legendary games', photo: 'floodlight' },
];

const countFor = (pick: Pick) =>
  pick === 'Mixed' ? questions.length : questions.filter((q) => q.category === pick).length;

interface DuelLobbyProps {
  pick: Pick;
  onPick: (pick: Pick) => void;
  relaxed: boolean;
  onRelaxed: (relaxed: boolean) => void;
  onStart: () => void;
}

export function DuelLobby({ pick, onPick, relaxed, onRelaxed, onStart }: DuelLobbyProps) {
  return (
    <div className="p-5 sm:p-8">
      <h3 className="text-2xl">Pick your category</h3>
      <p className="mt-2 text-muted">
        {categories.length} categories plus a mixed bag. Five questions per duel.
      </p>

      <div
        role="group"
        aria-label="Question category"
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
      >
        {tiles.map(({ pick: p, photo }) => {
          const selected = p === pick;
          return (
            <button
              key={p}
              type="button"
              aria-pressed={selected}
              onClick={() => onPick(p)}
              className={cn(
                'dark-zone group relative isolate flex h-32 flex-col justify-end overflow-hidden rounded-tile border-2 p-3 text-left transition first:col-span-2 sm:first:col-span-1',
                selected ? 'border-volt shadow-volt' : 'border-transparent hover:border-line/40',
              )}
            >
              <Photo
                photo={photo}
                alt=""
                widths={[320, 480]}
                sizes="(min-width: 1024px) 15vw, 50vw"
                className={cn(
                  '-z-10 transition duration-500 group-hover:scale-110',
                  !selected && 'grayscale-[60%]',
                )}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-black/10"
              />
              <span className="display text-2xl leading-none">{p}</span>
              <span className="text-xs text-ink/75">{countFor(p)} questions</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-line/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Toggle checked={relaxed} onChange={onRelaxed} label="Relaxed mode (no timer)" />
          <p className="text-xs text-muted">
            Timed duels give 15 seconds a question and a speed bonus. Press 1–4 to answer.
          </p>
        </div>
        <Button size="lg" onClick={onStart} data-find-opponent>
          <Search className="size-5" aria-hidden="true" /> Find opponent
        </Button>
      </div>
    </div>
  );
}
