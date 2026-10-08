import React from 'react';
import Link from 'next/link';
import { SITE_NAME } from '@/data/site';

export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const markSize = size === 'sm' ? 26 : size === 'lg' ? 40 : 32;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus-visible:outline-signal"
      aria-label="Lumavane Home"
    >
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Lumavane Mark"
        className="transition-transform duration-200 group-hover:scale-105"
      >
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="12"
          fill="#0b0d14"
          stroke="rgba(255,255,255,.12)"
          strokeWidth="1"
        />
        <path
          d="M10 33 L19 22 L27 28 L38 14"
          fill="none"
          stroke="#c6ff3d"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="22" r="2.5" fill="#c6ff3d" />
        <circle cx="38" cy="14" r="4" fill="#7b5cff" />
      </svg>
      <span
        className={`font-display font-bold tracking-tight text-ink ${textSize} transition-colors group-hover:text-signal`}
      >
        {SITE_NAME}
      </span>
    </Link>
  );
}
