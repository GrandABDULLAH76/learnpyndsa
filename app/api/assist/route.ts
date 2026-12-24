const hits = new Map<string, number[]>()

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60000)
  if (recent.length >= 10) return Response.json({ answer: 'Too many questions. Wait a minute.' }, { status: 429 })
  hits.set(ip, [...recent, now])

  const key = process.env.GEMINI_API_KEY
  if (!key) return Response.json({ answer: 'The AI assistant is not set up yet.' })
  try {
    const { messages = [], code = '', output = '' } = await req.json()
    if (JSON.stringify(messages).length + code.length + output.length > 20000) return Response.json({ answer: 'That is too long.' })
    const system = `You are a friendly Python, C++ and DSA tutor for students. Be brief. Give hints before full solutions.\n\nStudent code:\n${code}\n\nProgram output:\n${output}`
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || 'gemini-flash-latest'}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: messages.map((m: { role: string; text: string }) => ({ role: m.role === 'model' ? 'model' : 'user', parts: [{ text: m.text }] })),
      }),
    })
    const d = await res.json()
    if (!res.ok) return Response.json({ answer: `Gemini error ${res.status}: ${d.error?.message}` })
    const answer = d.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('')
    return Response.json({ answer: answer || 'The assistant could not answer. Try again later.' })
  } catch {
    return Response.json({ answer: 'The assistant could not be reached.' })
  }
}
