import { ImageResponse } from 'next/og'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(<div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#14181f', color: '#faf9f5', fontSize: 64 }}>Forge: learn Python, C++ and DSA</div>, size)
}
