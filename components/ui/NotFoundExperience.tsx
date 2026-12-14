'use client';

import React from 'react';
import Link from 'next/link';
import LetsConnectCard from '@/components/sections/LetsConnectCard';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundExperience() {
  return (
    <div className="relative w-full min-h-[84vh] flex flex-col items-center justify-center px-4 sm:px-6 py-24 max-w-7xl mx-auto gap-6">
      <LetsConnectCard locationTag="connect-fallback" />

      <Link
        href="/"
        className="px-5 py-2.5 rounded-full border border-hair bg-bg-2 hover:border-signal/60 text-xs font-semibold text-ink inline-flex items-center gap-2 shadow-1 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-signal" />
        <span>Back to AutenTech Home</span>
      </Link>
    </div>
  );
}
