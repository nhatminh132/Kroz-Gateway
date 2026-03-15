import { NextResponse } from "next/server"

const GROQ_API_BASE = "https://api.groq.com/openai/v1/models"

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

async function checkGroqConnection(): Promise<{ status: "operational" | "degraded"; responseTime: number }> {
  const keys = getApiKeys()
  
  if (keys.length === 0) {
    return { status: "degraded", responseTime: 0 }
  }

  const apiKey = keys[0]
  const startTime = Date.now()

  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 3000)

    const response = await fetch(GROQ_API_BASE, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
    })

    clearTimeout(timeoutId)
    const responseTime = Date.now() - startTime

    if (response.status === 200) {
      return { status: "operational", responseTime }
    } else {
      return { status: "degraded", responseTime }
    }
  } catch (error) {
    return { status: "degraded", responseTime: Date.now() - startTime }
  }
}

async function checkUptime(): Promise<string | null> {
  const apiKey = process.env.UPTIMEROBOT_API_KEY

  if (!apiKey || !apiKey.trim()) {
    return null
  }

  try {
    const response = await fetch("https://api.uptimerobot.com/v2/getMonitors", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_key: apiKey,
        custom_uptime_ratios: "30",
        format: "json",
      }),
    })

    const data = await response.json()

    if (data.monitors && data.monitors.length > 0) {
      return data.monitors[0].custom_uptime_ratio || null
    }

    return null
  } catch (error) {
    console.error("UptimeRobot error:", error)
    return null
  }
}

export async function GET() {
  try {
    const keys = getApiKeys()
    const keyRotation = keys.length >= 1 ? "active" : "inactive"

    const groqCheck = await checkGroqConnection()
    const uptime = await checkUptime()

    return NextResponse.json({
      gateway: "operational",
      groq: groqCheck.status,
      keyRotation,
      responseTime: groqCheck.responseTime,
      uptime,
      checkedAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Status check error:", error)
    return NextResponse.json(
      {
        gateway: "operational",
        groq: "degraded",
        keyRotation: "inactive",
        responseTime: 0,
        uptime: null,
        checkedAt: new Date().toISOString(),
      },
      { status: 200 }
    )
  }
}
