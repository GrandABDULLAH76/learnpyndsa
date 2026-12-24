import { ImageResponse } from 'next/og'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#14181f',
          color: '#faf9f5',
          gap: 18,
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: '-0.03em' }}>StackCraft</div>
        <div style={{ fontSize: 32, color: '#a1a8b8' }}>Learn Python, C++20 &amp; DSA in your browser</div>
      </div>
    ),
    size,
  )
}
