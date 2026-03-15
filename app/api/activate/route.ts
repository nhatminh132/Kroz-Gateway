import { kv } from '@vercel/kv'
import { NextRequest, NextResponse } from 'next/server'

function generateToken(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let token = 'kgw_'
  for (let i = 0; i < 32; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return token
}

export async function POST(request: NextRequest) {
  try {
    const { email, name, intendedUse } = await request.json()

    if (!email || !name) {
      return NextResponse.json(
        { error: 'Email and name are required' },
        { status: 400 }
      )
    }

    const existingToken = await kv.get<string>(`token:${email}`)

    if (existingToken) {
      const userData = await kv.get(`token:${email}`) as { plan: string; dailyLimit: number } | null
      
      return NextResponse.json({
        token: existingToken,
        plan: userData?.plan || 'free',
        dailyLimit: userData?.dailyLimit || 100,
      })
    }

    const newToken = generateToken()
    const today = new Date().toISOString().split('T')[0]

    const userData = {
      token: newToken,
      name,
      email,
      intendedUse: intendedUse || '',
      createdAt: new Date().toISOString(),
      plan: 'free',
      dailyLimit: 100,
      usageToday: 0,
      lastResetDate: today,
    }

    await kv.set(`token:${email}`, JSON.stringify(userData))
    await kv.set(`lookup:${newToken}`, email)

    return NextResponse.json({
      token: newToken,
      plan: 'free',
      dailyLimit: 100,
    })
  } catch (error) {
    console.error('Activate error:', error)
    return NextResponse.json(
      { error: 'Failed to activate key' },
      { status: 500 }
    )
  }
}
