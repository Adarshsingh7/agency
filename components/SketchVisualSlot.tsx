import React from 'react';
import type { VisualSlot } from '@/lib/scribble-data';
import { ScribbleImage } from './ScribbleImage';

interface SketchVisualSlotProps {
  visual: VisualSlot;
  heightClass?: string;
  contain?: boolean;
  priority?: boolean;
}

export function SketchVisualSlot({
  visual,
  heightClass = 'h-56',
  contain = false,
  priority = false,
}: SketchVisualSlotProps) {
  if (visual.kind === 'photo') {
    return (
      <ScribbleImage
        src={visual.src}
        alt={visual.alt}
        priority={priority}
        className={
          contain
            ? `w-full ${heightClass} object-contain mx-auto mix-blend-multiply brightness-105 contrast-105`
            : `w-full ${heightClass} object-cover torn-edge-1 grayscale contrast-125 border-2 border-ink`
        }
      />
    );
  }

  const toneClass =
    visual.tone === 'ochre'
      ? 'bg-ochre text-on-ochre'
      : visual.tone === 'blush'
        ? 'bg-blush text-on-blush'
        : 'bg-light-primary text-light-on-primary';

  return (
    <div
      className={`w-full ${heightClass} ${toneClass} border-2 border-ink torn-edge-1 p-gutter-lg flex flex-col justify-between text-left`}
    >
      <span
        className={`font-label text-label-sm uppercase ${
          visual.tone === 'periwinkle' ? 'text-ochre' : 'text-light-primary'
        }`}
      >
        {visual.kicker}
      </span>
      <span className="font-display text-display-lg uppercase tracking-tight tabular-nums leading-none">
        {visual.headline}
      </span>
      <span className="font-hand text-hand-md leading-tight">
        {visual.subnote}
      </span>
    </div>
  );
}
