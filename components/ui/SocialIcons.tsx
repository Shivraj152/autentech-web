import React from 'react';

export function LinkedinIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.46 1.46 0 1 0 0-2.92 1.46 1.46 0 0 0 0 2.92M7.86 18.5V10.13H5.07V18.5h2.79z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
    </svg>
  );
}

export function YoutubeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function WhatsAppBrandIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M16 6.2c-5.3 0-9.6 4.2-9.6 9.5 0 1.8.5 3.5 1.4 5l-1.5 5.4 5.6-1.5c1.4.8 3 1.2 4.7 1.2 5.3 0 9.6-4.2 9.6-9.5 0-5.4-4.3-10.1-10.2-10.1zm5.5 13.4c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.7-3-1.3-5-4.3-5.1-4.5-.2-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5.2.6.9 2.1.9 2.2.1.2.1.3 0 .5-.1.2-.2.3-.3.5-.2.2-.3.4-.5.5-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.2.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.8.9 2.1 1 .3.2.5.2.6.4.1.2.1.9-.1 1.5z"
      />
    </svg>
  );
}

export function GmailBrandIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 88 66" className={className} aria-hidden="true">
      {/* White M interior fill */}
      <path fill="#FFFFFF" d="M20 66V27l24 18 24-18v39H20z" />
      {/* Left vertical blue pillar */}
      <path fill="#4285F4" d="M0 19v41c0 3.3 2.7 6 6 6h14V34L0 19z" />
      {/* Right vertical green pillar */}
      <path fill="#34A853" d="M68 34v32h14c3.3 0 6-2.7 6-6V19L68 34z" />
      {/* Right top yellow wing */}
      <path
        fill="#FBBC04"
        d="M68 11v23l20-15v-8c0-7.4-8.5-11.7-14.4-7.2L68 11z"
      />
      {/* Center red V chevron */}
      <path fill="#EA4335" d="M20 34V11l24 18 24-18v23L44 52 20 34z" />
      {/* Left top dark-red wing */}
      <path
        fill="#C5221F"
        d="M0 11v8l20 15V11L14.4 3.8C8.5-.7 0 3.6 0 11z"
      />
    </svg>
  );
}
