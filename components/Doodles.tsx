import React from 'react';

export function NavUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 8"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 5.5C22 2 55 1.5 78 5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleArrowDownRight({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 8C14 3 28 6 38 18M38 18L30 19M38 18L37 10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleArrowUpRight({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 14C14 18 28 14 38 4M38 4L30 5M38 4L37 12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleArrowDownLeft({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M40 6C28 4 14 10 6 22M6 22L14 23M6 22L7 14"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleStar({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M18 2L21.5 14.5L34 18L21.5 21.5L18 34L14.5 21.5L2 18L14.5 14.5L18 2Z"
        stroke="#141414"
        strokeWidth="2"
      />
    </svg>
  );
}

export function DoodleDoubleUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 5C30 3 68 3 98 5M12 9C40 8 72 8 92 9.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodlePaperclip({
  className = '',
  outlined = false,
}: {
  className?: string;
  outlined?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 32"
      fill="none"
      aria-hidden="true"
    >
      {outlined && (
        <path
          d="M18 16H48C53 16 56 12 56 8C56 4 53 2 48 2H14C7 2 2 7 2 14C2 21 7 26 14 26H44"
          stroke="#141414"
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}
      <path
        d="M18 16H48C53 16 56 12 56 8C56 4 53 2 48 2H14C7 2 2 7 2 14C2 21 7 26 14 26H44"
        stroke="currentColor"
        strokeWidth={outlined ? '3.5' : '4'}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleLoopScribble({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 28C10 14 28 8 36 18C44 28 24 44 16 34C8 24 28 12 42 26C48 32 38 46 28 42"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleSquiggle({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 24C8 12 24 6 32 16C40 26 22 40 14 30C6 20 24 10 38 22"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
