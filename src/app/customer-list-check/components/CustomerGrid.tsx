"use client";

import { cn } from "@/lib/utils";
import type { TileStatus } from "../lib/types";

type Tile = {
  id: number;
  name: string;
  status: TileStatus;
  faded: boolean;
};

type CustomerGridProps = {
  tiles: Tile[];
  selectedId: number;
  /** Delay added per tile so that they change one after another */
  staggerMs: number;
  onSelect: (id: number) => void;
};

const STATUS_LABELS: Record<TileStatus, string> = {
  missing: "missing details",
  ready: "ready",
  noReply: "no reply yet",
  merged: "merged repeat",
};

const STATUS_STYLES: Record<TileStatus, string> = {
  missing: "bg-red-500 dark:bg-red-400",
  ready: "bg-green-600 dark:bg-green-400",
  noReply: "bg-amber-500 dark:bg-amber-400",
  merged: "scale-[0.7] bg-red-500 opacity-[0.16] dark:bg-red-400 dark:opacity-30",
};

export default function CustomerGrid({ tiles, selectedId, staggerMs, onSelect }: CustomerGridProps) {
  return (
    <div role="group" aria-label="50 sample customers" className="grid grid-cols-10 gap-[5px] sm:gap-[7px]">
      {tiles.map(({ id, name, status, faded }, index) => {
        const label = `${name}, ${STATUS_LABELS[status]}`;
        return (
          <button
            key={id}
            type="button"
            aria-label={label}
            aria-pressed={id === selectedId}
            title={label}
            onClick={() => onSelect(id)}
            style={{ transitionDelay: `${index * staggerMs}ms` }}
            className={cn(
              "relative aspect-[1/1.2] rounded-md transition-[background-color,transform,opacity] duration-300 hover:-translate-y-[3px] motion-reduce:transition-none",
              "before:absolute before:left-[18%] before:right-[18%] before:top-[28%] before:h-0.5 before:bg-white/75",
              "after:absolute after:left-[18%] after:right-[42%] after:top-[44%] after:h-0.5 after:bg-white/75",
              STATUS_STYLES[status],
              faded && "opacity-[0.17] dark:opacity-[0.17]",
              id === selectedId &&
                "ring-[3px] ring-slate-800 ring-offset-2 ring-offset-blue-50 dark:ring-slate-100 dark:ring-offset-slate-900"
            )}
          />
        );
      })}
    </div>
  );
}
