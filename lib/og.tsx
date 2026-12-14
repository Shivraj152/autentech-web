import React from 'react';

export interface OgImageProps {
  title: string;
  subtext?: string;
  badge?: string;
}

export function renderOgLayout({
  title,
  subtext = 'Websites, apps, AI and cloud for growing businesses in India and worldwide.',
  badge = 'AutenTech · BUILD & TRUST TECHNOLOGY',
}: OgImageProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://autentech.com';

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
          <polygon points="24,3.5 41.8,13.75 41.8,34.25 24,44.5 6.2,34.25 6.2,13.75" fill="#0B192C" stroke="#F8FAFC" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M24 12.5 L15.4 30.2 M24 12.5 L28.8 22.6 M19.2 22.6 L33.8 22.6 M25.2 22.6 L25.2 31.8" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14.4" cy="32.2" r="2.3" fill="#0B192C" stroke="#10B981" strokeWidth="2.1" />
          <circle cx="36" cy="22.6" r="2.3" fill="#0B192C" stroke="#10B981" strokeWidth="2.1" />
          <circle cx="25.2" cy="34" r="2.3" fill="#0B192C" stroke="#10B981" strokeWidth="2.1" />
        </svg>
        <span
          style={{
            fontSize: '18px',
            fontWeight: 600,
            letterSpacing: '0.18em',
            color: '#10B981',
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
        <span style={{ fontSize: '20px', color: '#10B981', fontWeight: 600 }}>
          {siteUrl.replace(/^https?:\/\//, '')}
        </span>
        <span style={{ fontSize: '18px', color: 'rgba(244, 246, 251, 0.4)' }}>
          Service Area: India and Worldwide
        </span>
      </div>
    </div>
  );
}
