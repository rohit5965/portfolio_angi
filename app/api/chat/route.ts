import { NextResponse } from 'next/server'
import { askGeminiPortfolio } from '@/lib/gemini'

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json()
    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }
    const answer = await askGeminiPortfolio(prompt)
    return NextResponse.json({ answer })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process AI chat request' }, { status: 500 })
  }
}
