export type CppResult = { ok: boolean; stdout: string; error: string }

let queue: Promise<unknown> = Promise.resolve()

async function execute(code: string, stdin: string): Promise<CppResult> {
  try {
    const res = await fetch('/api/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, stdin }),
    })
    const data = (await res.json()) as Partial<CppResult> & { output?: string }
    if (typeof data.ok === 'boolean') {
      return {
        ok: data.ok,
        stdout: data.stdout ?? '',
        error: data.error ?? '',
      }
    }
    return { ok: res.ok, stdout: data.output ?? '', error: '' }
  } catch {
    return { ok: false, stdout: '', error: 'Could not reach the C++ compiler. Check your connection and retry.' }
  }
}

export function runCpp(code: string, stdin = ''): Promise<CppResult> {
  const next = queue.then(() => execute(code, stdin))
  queue = next
  return next
}
