import { ImageResponse } from 'next/og';

export const size = {
  width: 192,
  height: 192,
};

export const contentType = 'image/png';

export default function Icon() {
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
          borderRadius: '32px',
          border: '6px solid #0F3F22',
          color: '#FFFFFF',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            fontSize: '74px',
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
            width: '88px',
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
