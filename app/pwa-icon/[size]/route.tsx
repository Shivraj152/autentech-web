import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ size: '192' }, { size: '512' }, { size: '512-maskable' }];
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ size: string }> }
) {
  const { size } = await params;
  const isMaskable = size.includes('maskable');
  const dim = size.startsWith('192') ? 192 : 512;
  const svgScale = isMaskable ? 0.72 : 0.84;
  const iconSize = Math.round(dim * svgScale);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0B192C',
        }}
      >
        <svg width={iconSize} height={iconSize} viewBox="0 0 48 48">
          <polygon
            points="24,3.5 41.8,13.75 41.8,34.25 24,44.5 6.2,34.25 6.2,13.75"
            fill="none"
            stroke="#F8FAFC"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M24 12.5 L15.4 30.2 M24 12.5 L28.8 22.6 M19.2 22.6 L33.8 22.6 M25.2 22.6 L25.2 31.8"
            fill="none"
            stroke="#10B981"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14.4" cy="32.2" r="2.3" fill="#0B192C" stroke="#10B981" strokeWidth="2.1" />
          <circle cx="36" cy="22.6" r="2.3" fill="#0B192C" stroke="#10B981" strokeWidth="2.1" />
          <circle cx="25.2" cy="34" r="2.3" fill="#0B192C" stroke="#10B981" strokeWidth="2.1" />
        </svg>
      </div>
    ),
    {
      width: dim,
      height: dim,
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    }
  );
}
