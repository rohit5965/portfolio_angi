import { NextResponse } from 'next/server'
import { classifyContactAi } from '@/lib/gemini'

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json()
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }
    const classification = await classifyContactAi(message)
    return NextResponse.json({
      success: true,
      classification,
      message: 'Message processed successfully'
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to classify contact message' }, { status: 500 })
  }
}
