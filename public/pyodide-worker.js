/* Runs Python in the browser with Pyodide inside a Web Worker so infinite loops can be terminated. */
importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js')

const HARNESS = `
import sys, traceback, builtins, json, copy, ast, inspect

_MAX_OUT = 20000

def _fmt_exc():
    etype, e, tb = sys.exc_info()
    if tb is not None:
        tb = tb.tb_next
    return "".join(traceback.format_exception(etype, e, tb)).strip()

def _set_stdin(text):
    lines = iter(text.split("\\n") if text else [])
    def _input(prompt=""):
        print(prompt, end="")
        try:
            return next(lines)
        except StopIteration:
            raise EOFError("input() ran out of lines. Add values in the stdin box below the editor.")
    builtins.input = _input

async def _run(code, stdin):
    _set_stdin(stdin)
    ns = {"__name__": "__main__"}
    try:
        compiled = compile(code, "main.py", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        result = eval(compiled, ns)
        if inspect.iscoroutine(result):
            await result
        return ""
    except BaseException:
        return _fmt_exc()

def _norm(x):
    if isinstance(x, (list, tuple, set)):
        return sorted((_norm(i) for i in x), key=repr)
    return x

def _test(code, fn, tests, unordered):
    _set_stdin("")
    ns = {"__name__": "solution"}
    try:
        exec(compile(code, "main.py", "exec"), ns)
    except BaseException:
        return json.dumps({"fatal": _fmt_exc()})
    f = ns.get(fn)
    if f is None or not callable(f):
        return json.dumps({"fatal": "Define a function named \`" + fn + "\` so the tests can call it."})
    results = []
    for t in tests:
        entry = {"args": t["args"], "expected": "", "got": "", "ok": False, "error": ""}
        try:
            args = eval("(" + t["args"] + ",)", {})
            expected = eval(t["expected"], {})
            entry["expected"] = repr(expected)
            got = f(*copy.deepcopy(args))
            entry["got"] = repr(got)
            if unordered:
                entry["ok"] = _norm(got) == _norm(expected)
            elif isinstance(expected, float) or isinstance(got, float):
                try:
                    entry["ok"] = abs(got - expected) < 1e-6
                except TypeError:
                    entry["ok"] = False
            else:
                entry["ok"] = got == expected and type(got) == type(expected)
        except BaseException:
            entry["error"] = _fmt_exc().split("\\n")[-1]
        results.append(entry)
    return json.dumps({"results": results})
`

let pyodideReady = null

async function init() {
  if (!pyodideReady) {
    pyodideReady = (async () => {
      const pyodide = await loadPyodide()
      pyodide.runPython(HARNESS)
      return pyodide
    })()
  }
  return pyodideReady
}

self.onmessage = async (event) => {
  const msg = event.data
  if (msg.type === 'init') {
    try {
      await init()
      self.postMessage({ type: 'ready' })
    } catch (err) {
      self.postMessage({ type: 'init-error', error: String(err) })
    }
    return
  }

  const pyodide = await init()
  const chunks = []
  let size = 0
  const push = (line) => {
    if (size > 20000) return
    size += line.length
    chunks.push(line)
  }
  pyodide.setStdout({ batched: push })
  pyodide.setStderr({ batched: push })

  try {
    if (msg.type === 'run') {
      const run = pyodide.globals.get('_run')
      const error = await run(msg.code, msg.stdin || '')
      run.destroy()
      self.postMessage({ type: 'result', id: msg.id, stdout: chunks.join('\n'), error })
    } else if (msg.type === 'test') {
      const test = pyodide.globals.get('_test')
      const payload = test(msg.code, msg.fn, pyodide.toPy(msg.tests), msg.unordered)
      test.destroy()
      self.postMessage({ type: 'test-result', id: msg.id, stdout: chunks.join('\n'), payload })
    }
  } catch (err) {
    self.postMessage({ type: 'result', id: msg.id, stdout: chunks.join('\n'), error: String(err) })
  }
}
