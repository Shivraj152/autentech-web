'use client';

import React from 'react';

export default function Fallback2D() {
  return (
    <div className="fallback-mesh-bg" aria-hidden="true">
      {/* Decorative SVG Signal Thread for 2D Mode (§2.1 item 3, §22.2) */}
      <svg
        className="absolute left-0 top-0 w-full h-full pointer-events-none opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 50 0 Q 80 400 40 800 T 70 1600 T 30 2400 T 60 3200 T 40 4000"
          fill="none"
          stroke="#c6ff3d"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}
