import React from 'react';

export default function Avatar({
  name,
  photo,
  size = 64,
}: {
  name: string;
  photo?: string;
  size?: number;
}) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (photo) {
    return (
      <div
        className="inline-flex items-center justify-center rounded-full overflow-hidden ring-2 ring-signal/60 shadow-1 select-none bg-bg-2"
        style={{ width: size, height: size }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={name}
          width={size}
          height={size}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] ring-2 ring-[#3B82F6]/60 shadow-1 select-none"
      style={{ width: size, height: size }}
      aria-label={`Avatar of ${name}`}
    >
      <span
        className="font-display font-semibold text-white"
        style={{ fontSize: Math.round(size * 0.38) }}
      >
        {initials}
      </span>
    </div>
  );
}
