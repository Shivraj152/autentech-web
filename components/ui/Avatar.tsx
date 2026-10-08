import React from 'react';

export default function Avatar({
  name,
  size = 64,
}: {
  name: string;
  size?: number;
}) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div
      className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-violet to-bg-2 ring-2 ring-signal shadow-1 select-none"
      style={{ width: size, height: size }}
      aria-label={`Avatar of ${name}`}
    >
      <span
        className="font-display font-semibold text-ink"
        style={{ fontSize: Math.round(size * 0.38) }}
      >
        {initials}
      </span>
    </div>
  );
}
