import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

function generateToken(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let token = "kgw_"
  for (let i = 0; i < 32; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return token
}

export async function POST() {
  try {
    const supabase = await createClient()
    
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const adminClient = createAdminClient()

    const { data: existingToken } = await adminClient
      .from("tokens")
      .select("*")
      .eq("user_id", user.id)
      .single()

    if (existingToken) {
      return NextResponse.json({
        token: existingToken.token,
        plan: existingToken.plan,
        daily_limit: existingToken.daily_limit,
        usage_today: existingToken.usage_today,
        last_reset_date: existingToken.last_reset_date,
      })
    }

    const newToken = generateToken()
    const today = new Date().toISOString().split("T")[0]

    const { data, error } = await adminClient
      .from("tokens")
      .insert({
        user_id: user.id,
        token: newToken,
        plan: "free",
        daily_limit: 100,
        usage_today: 0,
        last_reset_date: today,
      })
      .select()
      .single()

    if (error) {
      console.error("Insert error:", error)
      return NextResponse.json(
        { error: "Failed to generate token" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      token: data.token,
      plan: data.plan,
      daily_limit: data.daily_limit,
      usage_today: data.usage_today,
      last_reset_date: data.last_reset_date,
    })
  } catch (error) {
    console.error("Generate token error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
