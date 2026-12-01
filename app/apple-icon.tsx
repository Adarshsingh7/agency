import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FACC15',
        }}
      >
        <svg width="140" height="140" viewBox="0 0 64 64">
          <path
            d="M44 19C38 12 21 13 21 23C21 33 44 29 44 41C44 52 25 53 19 45"
            fill="none"
            stroke="#141414"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    size
  );
}
