export async function POST(req: Request) {
  try {
    const { code = '', stdin = '' } = await req.json()
    if (typeof code !== 'string' || typeof stdin !== 'string') {
      return Response.json({ ok: false, stdout: '', error: 'Invalid request payload.' }, { status: 400 })
    }
    if (code.length + stdin.length > 20000) {
      return Response.json({ ok: false, stdout: '', error: 'Program is too long.' }, { status: 400 })
    }

    const res = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        compiler: 'gcc-head',
        code,
        stdin,
        'compiler-option-raw': '-std=c++20\n-O2\n-Wall',
      }),
      signal: AbortSignal.timeout(25000),
    })

    if (!res.ok) {
      return Response.json({
        ok: false,
        stdout: '',
        error: `C++ compiler service returned HTTP ${res.status}. Please try again.`,
      })
    }

    const d = (await res.json()) as {
      status?: string
      signal?: string
      compiler_error?: string
      compiler_message?: string
      program_output?: string
      program_error?: string
    }

    const compileErr = (d.compiler_error || '').trim()
    const stdout = d.program_output ?? ''
    const runtimeErr = [d.program_error, d.signal].filter(Boolean).join('\n').trim()
    const exitOk = d.status === '0' && !compileErr && !d.signal

    if (compileErr) {
      return Response.json({ ok: false, stdout, error: compileErr })
    }

    if (!exitOk) {
      const msg = runtimeErr || (d.status ? `Program exited with code ${d.status}.` : 'Execution failed.')
      return Response.json({ ok: false, stdout, error: msg })
    }

    return Response.json({ ok: true, stdout, error: runtimeErr })
  } catch (err) {
    const timedOut = err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')
    return Response.json({
      ok: false,
      stdout: '',
      error: timedOut
        ? 'Compilation or execution timed out. Check for infinite loops and try again.'
        : 'The C++ compiler service could not be reached. Please try again.',
    })
  }
}
