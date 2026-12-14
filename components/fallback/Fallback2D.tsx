'use client';

import React from 'react';

export default function Fallback2D() {
  return (
    <div className="fallback-mesh-bg" aria-hidden="true">
      {/* Decorative SVG Signal Thread for 2D Mode (§2.1 item 3, §22.2) */}
      <svg
        viewBox="0 0 120 4000"
        preserveAspectRatio="none"
        className="absolute left-0 top-0 w-24 h-full pointer-events-none opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 55 0 Q 85 400 45 800 T 75 1600 T 35 2400 T 65 3200 T 45 4000"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}
