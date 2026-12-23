import { runClang } from 'https://cdn.jsdelivr.net/npm/@yowasp/clang@21.1.4-3/gen/bundle.js'
import { WASI, File, OpenFile, ConsoleStdout } from 'https://cdn.jsdelivr.net/npm/@bjorn3/browser_wasi_shim@0.4.1/dist/index.js'

self.onmessage = async ({ data: { code, stdin } }) => {
  let log = '', out = ''
  const dec = new TextDecoder()
  const add = (b) => { if (b) log += dec.decode(b) }
  let wasm
  try {
    const files = await runClang(['clang++', '-std=c++20', '-O1', 'main.cpp', '-o', 'main.wasm'], { 'main.cpp': code }, { stdout: add, stderr: add })
    wasm = files['main.wasm']
  } catch (e) {
    return self.postMessage({ type: 'done', ok: false, stdout: '', error: log || String(e) })
  }
  self.postMessage({ type: 'running' })
  try {
    const print = () => new ConsoleStdout((b) => {
      out += new TextDecoder().decode(b)
      if (out.length > 20000) throw new Error('Too much output')
    })
    const wasi = new WASI(['main'], [], [new OpenFile(new File(new TextEncoder().encode(stdin))), print(), print()])
    const { instance } = await WebAssembly.instantiate(wasm, { wasi_snapshot_preview1: wasi.wasiImport })
    const exit = wasi.start(instance)
    self.postMessage({ type: 'done', ok: exit === 0, stdout: out, error: exit ? 'Exited with code ' + exit : '' })
  } catch (e) {
    self.postMessage({ type: 'done', ok: false, stdout: out, error: 'Runtime error: ' + e.message })
  }
}
