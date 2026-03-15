import { createAdminClient } from "@/lib/supabase/admin"

interface ValidationResult {
  valid: boolean
  error?: string
  status?: number
  remaining?: number
  userData?: {
    token: string
    user_id: string
    plan: string
    daily_limit: number
    usage_today: number
    last_reset_date: string
  }
}

export async function validateToken(token: string): Promise<ValidationResult> {
  if (!token) {
    return { valid: false, error: "Missing token", status: 401 }
  }

  const supabase = createAdminClient()

  const { data: tokenData, error } = await supabase
    .from("tokens")
    .select("*")
    .eq("token", token)
    .single()

  if (error || !tokenData) {
    return { valid: false, error: "Invalid token", status: 401 }
  }

  const today = new Date().toISOString().split("T")[0]
  let usageToday = tokenData.usage_today

  if (tokenData.last_reset_date !== today) {
    usageToday = 0
    await supabase
      .from("tokens")
      .update({
        usage_today: 0,
        last_reset_date: today,
      })
      .eq("token", token)
  }

  if (usageToday >= tokenData.daily_limit) {
    return { 
      valid: false, 
      error: "Daily limit exceeded", 
      status: 429,
      remaining: 0
    }
  }

  usageToday += 1
  await supabase
    .from("tokens")
    .update({ usage_today: usageToday })
    .eq("token", token)

  const remaining = tokenData.daily_limit - usageToday

  return {
    valid: true,
    remaining,
    userData: {
      token: tokenData.token,
      user_id: tokenData.user_id,
      plan: tokenData.plan,
      daily_limit: tokenData.daily_limit,
      usage_today: usageToday,
      last_reset_date: today,
    }
  }
}
