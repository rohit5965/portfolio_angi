import { NextResponse } from 'next/server'
import { explainProjectAi } from '@/lib/gemini'

export async function POST(req: Request) {
  try {
    const { projectId, mode } = await req.json()
    if (!projectId || !mode) {
      return NextResponse.json({ error: 'projectId and mode are required' }, { status: 400 })
    }
    const explanation = await explainProjectAi(projectId, mode)
    return NextResponse.json({ explanation })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process AI project explanation' }, { status: 500 })
  }
}
