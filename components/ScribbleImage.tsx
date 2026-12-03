'use client';

import React, { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { PenTool } from 'lucide-react';

interface ScribbleImageProps {
  src: StaticImageData | string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ScribbleImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 640px',
}: ScribbleImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-on-surface border-2 border-ink p-6 text-center ${className}`}
      >
        <PenTool className="w-7 h-7 text-light-primary" aria-hidden="true" />
        <span className="font-hand text-hand-md text-light-primary leading-tight max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  // Images added from the dashboard come from any host, so they skip the
  // next/image optimizer (which only allows configured hosts).
  if (typeof src === 'string') {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
