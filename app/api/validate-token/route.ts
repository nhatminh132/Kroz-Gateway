import { validateToken } from "@/lib/validate-token"
import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()

    if (!token) {
      return NextResponse.json(
        { valid: false, reason: "Token is required" },
        { status: 400 }
      )
    }

    const result = await validateToken(token)

    if (!result.valid) {
      return NextResponse.json(
        { valid: false, reason: result.error },
        { status: result.status }
      )
    }

    return NextResponse.json({
      valid: true,
      remaining: result.remaining,
    })
  } catch (error) {
    console.error("Validate token error:", error)
    return NextResponse.json(
      { valid: false, reason: "Internal server error" },
      { status: 500 }
    )
  }
}
