'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#05060a] text-[#f4f6fb] min-h-screen flex items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md flex flex-col items-center gap-4">
          <h2 className="text-2xl font-bold">Critical Application Error</h2>
          <p className="text-sm text-gray-400">
            A critical system error occurred. Please reload the application.
          </p>
          <button
            onClick={() => reset()}
            className="px-6 py-3 rounded-xl bg-[#c6ff3d] text-[#05060a] font-semibold text-sm min-h-[44px]"
          >
            Reload application
          </button>
        </div>
      </body>
    </html>
  );
}
