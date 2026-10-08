import React from 'react';

export interface OgImageProps {
  title: string;
  subtext?: string;
  badge?: string;
}

export function renderOgLayout({
  title,
  subtext = 'Websites, apps, AI and cloud for growing businesses in India and worldwide.',
  badge = 'Lumavane · AI · SOFTWARE · CLOUD · GROWTH',
}: OgImageProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lumavane.com';

  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#05060a',
        padding: '72px',
        position: 'relative',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Background glow effects */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(198, 255, 61, 0.12) 0%, rgba(5, 6, 10, 0) 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(123, 92, 255, 0.14) 0%, rgba(5, 6, 10, 0) 70%)',
        }}
      />

      {/* Header with Mark & Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', zIndex: 10 }}>
        <svg width="64" height="64" viewBox="0 0 48 48">
          <rect x="1" y="1" width="46" height="46" rx="12" fill="#0b0d14" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path d="M10 33 L19 22 L27 28 L38 14" fill="none" stroke="#c6ff3d" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="22" r="2.5" fill="#c6ff3d" />
          <circle cx="38" cy="14" r="4" fill="#7b5cff" />
        </svg>
        <span
          style={{
            fontSize: '18px',
            fontWeight: 600,
            letterSpacing: '0.18em',
            color: '#c6ff3d',
            textTransform: 'uppercase',
          }}
        >
          {badge}
        </span>
      </div>

      {/* Main Title & Subtitle */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 10, maxWidth: '1050px' }}>
        <h1
          style={{
            fontSize: '56px',
            fontWeight: 700,
            lineHeight: 1.1,
            color: '#f4f6fb',
            margin: 0,
            letterSpacing: '-0.03em',
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontSize: '24px',
            lineHeight: 1.5,
            color: 'rgba(244, 246, 251, 0.68)',
            margin: 0,
          }}
        >
          {subtext}
        </p>
      </div>

      {/* Footer info */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          paddingTop: '24px',
        }}
      >
        <span style={{ fontSize: '20px', color: '#c6ff3d', fontWeight: 600 }}>
          {siteUrl.replace(/^https?:\/\//, '')}
        </span>
        <span style={{ fontSize: '18px', color: 'rgba(244, 246, 251, 0.4)' }}>
          Tirupati, India · Global Remote
        </span>
      </div>
    </div>
  );
}
