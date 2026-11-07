import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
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
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#b42332',
          borderRadius: '8px',
          position: 'relative',
        }}
      >
        {/* หมวกรับปริญญา */}
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="white"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13.18v4L12 21l7-3.82v-4" />
        </svg>
      </div>
    ),
    { ...size }
  );
}