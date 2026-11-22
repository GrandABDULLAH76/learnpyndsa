import type { TestCase } from './types'

export interface RunResult {
  stdout: string
  error: string
  timedOut: boolean
}

export interface TestResult {
  args: string
  expected: string
  got: string
  ok: boolean
  error: string
}

export interface TestRun {
  fatal?: string
  results: TestResult[]
  stdout: string
  timedOut: boolean
}

let worker: Worker | null = null
let ready: Promise<Worker> | null = null
let counter = 0

function boot(): Promise<Worker> {
  if (ready) return ready
  ready = new Promise<Worker>((resolve, reject) => {
    const w = new Worker('/pyodide-worker.js')
    const onMessage = (event: MessageEvent) => {
      if (event.data.type === 'ready') {
        w.removeEventListener('message', onMessage)
        worker = w
        resolve(w)
      } else if (event.data.type === 'init-error') {
        w.terminate()
        ready = null
        reject(new Error(event.data.error))
      }
    }
    w.addEventListener('message', onMessage)
    w.addEventListener('error', () => {
      ready = null
      reject(new Error('Could not start the Python engine. Check your connection and try again.'))
    })
    w.postMessage({ type: 'init' })
  })
  return ready
}

export function preloadPython() {
  boot().catch(() => {})
}

function call<T>(message: Record<string, unknown>, timeoutMs: number): Promise<{ data: T | null; timedOut: boolean }> {
  return boot().then(
    (w) =>
      new Promise((resolve) => {
        const id = ++counter
        const timer = setTimeout(() => {
          w.terminate()
          worker = null
          ready = null
          resolve({ data: null, timedOut: true })
        }, timeoutMs)
        const onMessage = (event: MessageEvent) => {
          if (event.data.id !== id) return
          clearTimeout(timer)
          w.removeEventListener('message', onMessage)
          resolve({ data: event.data as T, timedOut: false })
        }
        w.addEventListener('message', onMessage)
        w.postMessage({ ...message, id })
      }),
  )
}

export async function runPython(code: string, stdin = ''): Promise<RunResult> {
  try {
    const { data, timedOut } = await call<{ stdout: string; error: string }>({ type: 'run', code, stdin }, 8000)
    if (timedOut || !data) {
      return {
        stdout: '',
        error: 'Timed out after 8 seconds. Your code may contain an infinite loop.',
        timedOut: true,
      }
    }
    return { stdout: data.stdout, error: data.error, timedOut: false }
  } catch (err) {
    return { stdout: '', error: err instanceof Error ? err.message : String(err), timedOut: false }
  }
}

export async function runTests(
  code: string,
  fn: string,
  tests: TestCase[],
  unordered = false,
): Promise<TestRun> {
  try {
    const { data, timedOut } = await call<{ stdout: string; payload: string }>(
      { type: 'test', code, fn, tests, unordered },
      10000,
    )
    if (timedOut || !data) {
      return {
        fatal: 'Timed out after 10 seconds. Your solution may be too slow or contain an infinite loop.',
        results: [],
        stdout: '',
        timedOut: true,
      }
    }
    const parsed = JSON.parse(data.payload) as { fatal?: string; results?: TestResult[] }
    return { fatal: parsed.fatal, results: parsed.results ?? [], stdout: data.stdout, timedOut: false }
  } catch (err) {
    return {
      fatal: err instanceof Error ? err.message : String(err),
      results: [],
      stdout: '',
      timedOut: false,
    }
  }
}
