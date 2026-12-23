export type CppResult = { ok: boolean; stdout: string; error: string }
let worker: Worker | null = null
let queue: Promise<unknown> = Promise.resolve()

function once(code: string, stdin: string) {
  return new Promise<CppResult>((resolve) => {
    const w = (worker ??= new Worker('/cpp-worker.js', { type: 'module' }))
    const stop = (error: string) => { w.terminate(); worker = null; clearTimeout(timer); resolve({ ok: false, stdout: '', error }) }
    let timer = setTimeout(() => stop('Compiler took too long. Check your connection and retry.'), 120000)
    w.onerror = () => stop('Could not load the C++ compiler.')
    w.onmessage = ({ data }) => {
      clearTimeout(timer)
      if (data.type === 'running') timer = setTimeout(() => stop('Time limit (8s). Infinite loop?'), 8000)
      else resolve(data)
    }
    w.postMessage({ code, stdin })
  })
}

export function runCpp(code: string, stdin = '') {
  const next = queue.then(() => once(code, stdin))
  queue = next
  return next
}
