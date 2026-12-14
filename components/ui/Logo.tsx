import React from 'react';
import Link from 'next/link';
import { SITE_NAME } from '@/data/site';

export function AutenTechMark({
  size = 36,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${SITE_NAME} Circuit Mark`}
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="autentechTeal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>
      {/* Outer Hexagon Frame matching uploaded AutenTech brand mark */}
      <polygon
        points="24,3.5 41.8,13.75 41.8,34.25 24,44.5 6.2,34.25 6.2,13.75"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Inner AT Circuit Monogram */}
      <path
        d="M24 12.5 L15.4 30.2 M24 12.5 L28.8 22.6 M19.2 22.6 L33.8 22.6 M25.2 22.6 L25.2 31.8"
        fill="none"
        stroke="url(#autentechTeal)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 3 Open Circuit Terminal Nodes */}
      <circle cx="14.4" cy="32.2" r="2.3" fill="var(--bg)" stroke="url(#autentechTeal)" strokeWidth="2.1" />
      <circle cx="36" cy="22.6" r="2.3" fill="var(--bg)" stroke="url(#autentechTeal)" strokeWidth="2.1" />
      <circle cx="25.2" cy="34" r="2.3" fill="var(--bg)" stroke="url(#autentechTeal)" strokeWidth="2.1" />
    </svg>
  );
}

export default function Logo({
  size = 'md',
  showSubtitle = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}) {
  const markSize = size === 'sm' ? 30 : size === 'lg' ? 44 : 36;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const showTagline = showSubtitle || size === 'lg';

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus-visible:outline-signal"
      aria-label={`${SITE_NAME} Home`}
    >
      <AutenTechMark
        size={markSize}
        className="transition-transform duration-200 group-hover:scale-105"
      />

      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight ${textSize}`}>
          <span className="text-ink transition-colors group-hover:opacity-90">Auten</span>
          <span className="text-[#10B981]">Tech</span>
        </span>
        {showTagline && (
          <span className="text-[9px] font-mono tracking-[0.22em] text-ink-soft uppercase mt-1">
            BUILD &amp; TRUST TECHNOLOGY
          </span>
        )}
      </span>
    </Link>
  );
}
