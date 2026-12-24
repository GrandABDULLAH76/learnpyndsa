'use client'

let audioCtx: AudioContext | null = null
let noiseBuffer: AudioBuffer | null = null

export function ensureAudio(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
    // Pre-build a short white-noise burst buffer for realistic mechanical switch texture
    const length = Math.floor(audioCtx.sampleRate * 0.04)
    noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.25))
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function playKeyClick(isErase = false) {
  const ctx = audioCtx
  if (!ctx || ctx.state !== 'running') return

  const now = ctx.currentTime

  // 1) Tactile switch "thock" body
  const thock = ctx.createOscillator()
  const thockGain = ctx.createGain()
  thock.type = 'triangle'
  const startFreq = isErase ? 150 + Math.random() * 20 : 210 + Math.random() * 45
  thock.frequency.setValueAtTime(startFreq, now)
  thock.frequency.exponentialRampToValueAtTime(isErase ? 58 : 72, now + 0.032)

  thockGain.gain.setValueAtTime(isErase ? 0.055 : 0.085, now)
  thockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04)

  thock.connect(thockGain)
  thockGain.connect(ctx.destination)
  thock.start(now)
  thock.stop(now + 0.042)

  // 2) Crisp mechanical keycap snap via bandpass-filtered noise burst
  if (noiseBuffer) {
    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(isErase ? 1400 : 2400 + Math.random() * 500, now)
    filter.Q.setValueAtTime(2.2, now)

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(isErase ? 0.04 : 0.075, now)
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028)

    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(ctx.destination)
    noise.start(now)
    noise.stop(now + 0.032)
  }
}
