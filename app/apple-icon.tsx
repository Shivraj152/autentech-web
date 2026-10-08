import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#05060a',
          borderRadius: '36px',
        }}
      >
        <svg width="120" height="120" viewBox="0 0 48 48">
          <rect x="1" y="1" width="46" height="46" rx="12" fill="#0b0d14" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path d="M10 33 L19 22 L27 28 L38 14" fill="none" stroke="#c6ff3d" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="22" r="2.5" fill="#c6ff3d" />
          <circle cx="38" cy="14" r="4" fill="#7b5cff" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
