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
  const svgScale = isMaskable ? 0.72 : 0.85;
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
          backgroundColor: '#05060a',
        }}
      >
        <svg width={iconSize} height={iconSize} viewBox="0 0 48 48">
          <rect x="1" y="1" width="46" height="46" rx="12" fill="#0b0d14" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path d="M10 33 L19 22 L27 28 L38 14" fill="none" stroke="#c6ff3d" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="22" r="2.5" fill="#c6ff3d" />
          <circle cx="38" cy="14" r="4" fill="#7b5cff" />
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
