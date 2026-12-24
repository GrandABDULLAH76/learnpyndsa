const hits = new Map<string, number[]>()
const reply = (answer: string, status = 200) => Response.json({ answer }, { status })

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60000)
  if (recent.length >= 10) return reply('Too many questions. Wait a minute.', 429)
  hits.set(ip, [...recent, now])

  const key = process.env.GEMINI_API_KEY
  if (!key) return reply('The AI assistant is not set up yet.')
  try {
    const { messages = [], code = '', output = '' } = await req.json()
    if (JSON.stringify(messages).length + code.length + output.length > 20000) return reply('That is too long.')
    const system = `You are a friendly Python, C++ and DSA tutor for students. Be brief. Give hints before full solutions.\n\nStudent code:\n${code}\n\nProgram output:\n${output}`
    const body = JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map((m: { role: string; text: string }) => ({ role: m.role === 'model' ? 'model' : 'user', parts: [{ text: m.text }] })),
    })

    const models = [process.env.GEMINI_MODEL || 'gemini-flash-latest', 'gemini-flash-lite-latest']
    for (const model of models) {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body,
      })
      const d = await res.json()
      const answer = d.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('')
      if (answer) return reply(answer)
      console.error(model, res.status, d.error?.message)
    }
    return reply('The AI tutor is busy right now. Try again in a minute.')
  } catch {
    return reply('The assistant could not be reached.')
  }
}
