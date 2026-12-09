import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#14532D',
          color: '#FFFFFF',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            fontSize: '68px',
            fontWeight: 700,
            letterSpacing: '-2px',
            lineHeight: 1,
          }}
        >
          NEJ
        </div>
        <div
          style={{
            marginTop: '10px',
            width: '82px',
            height: '3px',
            background: '#D1FAE5',
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
