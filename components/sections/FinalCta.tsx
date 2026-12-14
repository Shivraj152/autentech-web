'use client';

import React from 'react';
import LetsConnectCard from './LetsConnectCard';

export default function FinalCta() {
  return (
    <section
      id="cta"
      className="relative py-20 px-4 sm:px-6 max-w-7xl mx-auto z-10 scroll-mt-20"
    >
      <LetsConnectCard locationTag="final-cta" />
    </section>
  );
}
