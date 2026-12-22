export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY
  if (!key) return Response.json({ answer: 'The AI assistant is not set up yet.' })
  try {
    const { code = '', output = '', question = '' } = await req.json()
    if (code.length + output.length + question.length > 12000) return Response.json({ answer: 'That is too long.' })
    const model = process.env.GEMINI_MODEL || 'gemini-flash-latest'
    const prompt = `You are a C++ tutor for beginners. Explain briefly and give hints before full solutions.\n\nCode:\n${code}\n\nOutput:\n${output}\n\nQuestion: ${question}`
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    })
    const d = await res.json()
    const answer = d.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('')
    return Response.json({ answer: answer || 'The assistant could not answer. Try again later.' })
  } catch {
    return Response.json({ answer: 'The assistant could not be reached.' })
  }
}
