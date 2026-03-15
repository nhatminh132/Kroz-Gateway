import { validateToken } from "@/lib/validate-token"
import { NextRequest, NextResponse } from "next/server"

const GROQ_API_BASE = "https://api.groq.com/openai/v1/chat/completions"

const exhaustedKeys = new Map<string, number>()
const KEY_COOLDOWN_MS = 60 * 1000

function getApiKeys(): string[] {
  const keys: string[] = []
  let i = 1
  while (process.env[`GROQ_API_KEY_${i}`]) {
    const key = process.env[`GROQ_API_KEY_${i}`]!
    if (key.trim()) {
      keys.push(key.trim())
    }
    i++
  }
  return keys
}

function isKeyExhausted(key: string): boolean {
  const exhaustedAt = exhaustedKeys.get(key)
  if (!exhaustedAt) return false
  if (Date.now() - exhaustedAt > KEY_COOLDOWN_MS) {
    exhaustedKeys.delete(key)
    return false
  }
  return true
}

function markKeyExhausted(key: string) {
  exhaustedKeys.set(key, Date.now())
}

function getNextKeyIndex(keys: string[], currentIndex: number): number {
  const totalKeys = keys.length
  for (let i = 1; i <= totalKeys; i++) {
    const nextIndex = (currentIndex + i) % totalKeys
    if (!isKeyExhausted(keys[nextIndex])) {
      return nextIndex
    }
  }
  return -1
}

async function forwardToGroq(
  apiKey: string,
  body: any,
  stream: boolean
): Promise<Response> {
  const response = await fetch(GROQ_API_BASE, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...body,
      stream: stream ?? false,
    }),
  })

  return response
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(),
  })
}

export async function POST(request: NextRequest) {
  const headers = corsHeaders()

  try {
    const authHeader = request.headers.get("Authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: { message: "Missing token", type: "invalid_request_error" } },
        { status: 401, headers }
      )
    }

    const token = authHeader.replace("Bearer ", "")
    const validation = await validateToken(token)

    if (!validation.valid) {
      return NextResponse.json(
        { error: { message: validation.error, type: "invalid_request_error" } },
        { status: validation.status, headers }
      )
    }

    const body = await request.json()
    const shouldStream = body.stream !== false

    const keys = getApiKeys()
    if (keys.length === 0) {
      return NextResponse.json(
        { error: { message: "No API keys configured", type: "server_error" } },
        { status: 503, headers }
      )
    }

    let currentKeyIndex = getNextKeyIndex(keys, Math.floor(Math.random() * keys.length))
    if (currentKeyIndex === -1) {
      return NextResponse.json(
        { error: { message: "All API keys exhausted, try again later", type: "rate_limit_error" } },
        { status: 503, headers }
      )
    }

    const maxRetries = keys.length
    let lastError: any = null

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      const apiKey = keys[currentKeyIndex]

      if (isKeyExhausted(apiKey)) {
        currentKeyIndex = getNextKeyIndex(keys, currentKeyIndex)
        if (currentKeyIndex === -1) {
          break
        }
        continue
      }

      const response = await forwardToGroq(apiKey, body, shouldStream)

      if (response.status === 401) {
        markKeyExhausted(apiKey)
        currentKeyIndex = getNextKeyIndex(keys, currentKeyIndex)
        if (currentKeyIndex === -1) {
          break
        }
        continue
      }

      if (response.status === 429 || response.status === 498) {
        markKeyExhausted(apiKey)
        currentKeyIndex = getNextKeyIndex(keys, currentKeyIndex)
        if (currentKeyIndex === -1) {
          lastError = { status: response.status, body: await response.json() }
          break
        }
        continue
      }

      if (response.status >= 500 && response.status <= 503 && attempt < maxRetries - 1) {
        currentKeyIndex = getNextKeyIndex(keys, currentKeyIndex)
        if (currentKeyIndex === -1) {
          break
        }
        continue
      }

      if (response.status >= 400 && response.status < 500 && response.status !== 401) {
        const errorBody = await response.json()
        return NextResponse.json(errorBody, { status: response.status, headers })
      }

      if (shouldStream) {
        const stream = new ReadableStream({
          async start(controller) {
            const reader = response.body?.getReader()
            if (!reader) {
              controller.close()
              return
            }

            try {
              while (true) {
                const { done, value } = await reader.read()
                if (done) break
                controller.enqueue(value)
              }
            } catch (e) {
              console.error("Stream error:", e)
            } finally {
              controller.close()
            }
          },
        })

        return new NextResponse(stream, {
          status: response.status,
          headers: {
            ...headers,
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        })
      }

      const data = await response.json()
      return NextResponse.json(data, { status: response.status, headers })
    }

    if (lastError) {
      return NextResponse.json(lastError.body, { status: lastError.status, headers })
    }

    return NextResponse.json(
      { error: { message: "All API keys exhausted, try again later", type: "rate_limit_error" } },
      { status: 503, headers }
    )
  } catch (error) {
    console.error("Gateway error:", error)
    return NextResponse.json(
      { error: { message: "Internal server error", type: "server_error" } },
      { status: 500, headers }
    )
  }
}
