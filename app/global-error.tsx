'use client';

import React from 'react';

export default function GlobalError({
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
            className="px-6 py-3 rounded-xl bg-[#3B82F6] text-white font-semibold text-sm min-h-[44px]"
          >
            Reload application
          </button>
        </div>
      </body>
    </html>
  );
}
