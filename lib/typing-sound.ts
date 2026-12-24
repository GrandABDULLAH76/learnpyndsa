'use client'

let audioCtx: AudioContext | null = null

export function ensureAudio(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) audioCtx = new Ctx()
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function playKeyClick(isErase = false) {
  const ctx = audioCtx
  if (!ctx || ctx.state !== 'running') return

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  // Crisp subtle mechanical switch click (higher/lighter for type, softer/lower for backspace)
  osc.type = 'triangle'
  const baseFreq = isErase ? 185 : 310 + Math.random() * 90
  osc.frequency.setValueAtTime(baseFreq, now)
  osc.frequency.exponentialRampToValueAtTime(75, now + 0.022)

  gain.gain.setValueAtTime(isErase ? 0.022 : 0.032, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + 0.03)
}
