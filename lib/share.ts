export interface SharedSnippet {
  lang: 'python' | 'cpp'
  code: string
}

export function encodeShare(snippet: SharedSnippet): string {
  const bytes = new TextEncoder().encode(JSON.stringify(snippet))
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeShare(hash: string): SharedSnippet | null {
  try {
    const raw = hash.replace(/^#?share=/, '')
    if (!raw || hash.indexOf('share=') === -1) return null
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/')
    const bin = atob(b64)
    const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Partial<SharedSnippet>
    if ((parsed.lang === 'python' || parsed.lang === 'cpp') && typeof parsed.code === 'string') {
      return { lang: parsed.lang, code: parsed.code }
    }
    return null
  } catch {
    return null
  }
}
