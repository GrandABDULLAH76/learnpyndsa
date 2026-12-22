export async function POST(req: Request) {
  try {
    const { code = '', stdin = '' } = await req.json()
    if (code.length + stdin.length > 20000) return Response.json({ output: 'Program is too long.' })
    const res = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ compiler: 'gcc-head', code, stdin }),
      signal: AbortSignal.timeout(25000),
    })
    const d = await res.json()
    const output = [d.compiler_error, d.program_output, d.program_error, d.signal].filter(Boolean).join('\n')
    return Response.json({ output: output || '(no output)' })
  } catch {
    return Response.json({ output: 'The C++ service did not respond. Try again.' })
  }
}
