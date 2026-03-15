"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Copy, Check } from "lucide-react"

interface TokenData {
  token: string
  plan: string
  daily_limit: number
  usage_today: number
  last_reset_date: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [token, setToken] = useState<TokenData | null>(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push("/login")
        return
      }
      setUser(user)

      const { data: tokenData } = await supabase
        .from("tokens")
        .select("*")
        .eq("user_id", user.id)
        .single()

      if (tokenData) {
        setToken(tokenData)
      }
      setLoading(false)
    }

    getUser()
  }, [supabase, router])

  const generateToken = async () => {
    setGenerating(true)
    try {
      const res = await fetch("/api/generate-token", {
        method: "POST",
      })
      const data = await res.json()
      if (data.token) {
        setToken(data)
      }
    } catch (error) {
      console.error(error)
    }
    setGenerating(false)
  }

  const copyToken = () => {
    if (token?.token) {
      navigator.clipboard.writeText(token.token)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    router.push("/login")
  }

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const usagePercent = token ? (token.usage_today / token.daily_limit) * 100 : 0

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090B] flex items-center justify-center">
        <p className="text-[#A1A1AA]">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
      {/* Header */}
      <header className="h-16 border-b border-[#3F3F46] flex items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-bold text-lg tracking-tight">
            KROZ GATEWAY
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/docs" className="text-[#A1A1AA] hover:text-[#FAFAFA] text-sm transition-colors">
              Docs
            </Link>
            <Link href="/status" className="text-[#A1A1AA] hover:text-[#FAFAFA] text-sm transition-colors">
              Status
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[#A1A1AA] text-sm hidden md:block">{user?.email}</span>
          <button
            onClick={signOut}
            className="h-9 px-4 border border-[#3F3F46] bg-transparent text-[#FAFAFA] text-sm font-medium rounded-lg transition-colors hover:bg-[#27272A]"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Welcome Row */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-lg font-medium">
            Welcome back, <span className="text-[#A1A1AA]">{user?.email}</span>
          </p>
          <p className="text-[#A1A1AA] text-sm">{currentDate}</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-[#27272A] border border-[#3F3F46] rounded-lg p-6">
            <p className="text-[#A1A1AA] text-sm mb-2">Requests Today</p>
            <p className="text-2xl font-semibold">
              {token ? `${token.usage_today} / ${token.daily_limit}` : "—"}
            </p>
          </div>
          <div className="bg-[#27272A] border border-[#3F3F46] rounded-lg p-6">
            <p className="text-[#A1A1AA] text-sm mb-2">Plan</p>
            <p className="text-2xl font-semibold">
              {token ? (
                <span className="bg-[#DFE104] text-black px-2 py-0.5 rounded text-sm font-bold">FREE</span>
              ) : (
                "—"
              )}
            </p>
          </div>
          <div className="bg-[#27272A] border border-[#3F3F46] rounded-lg p-6">
            <p className="text-[#A1A1AA] text-sm mb-2">Token Status</p>
            <p className="text-2xl font-semibold">
              {token ? (
                <span className="text-[#DFE104]">ACTIVE</span>
              ) : (
                <span className="text-[#A1A1AA]">NONE</span>
              )}
            </p>
          </div>
        </div>

        {/* Token Card */}
        <div className="bg-[#27272A] border border-[#3F3F46] rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Your Access Token</h2>
          
          {!token ? (
            <div className="flex flex-col items-center justify-center py-8">
              <p className="text-[#A1A1AA] mb-4">You don&apos;t have an access token yet</p>
              <button
                onClick={generateToken}
                disabled={generating}
                className="h-12 px-8 bg-[#DFE104] text-black font-semibold rounded-lg transition-all hover:opacity-90 disabled:opacity-50"
              >
                {generating ? "Generating..." : "Generate Token"}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <code className="flex-1 bg-[#09090B] border border-[#3F3F46] rounded p-3 text-sm font-mono overflow-x-auto">
                  {token.token}
                </code>
                <button
                  onClick={copyToken}
                  className="h-10 px-4 bg-[#DFE104] text-black font-medium rounded-lg transition-all hover:opacity-90 flex items-center gap-2"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-[#A1A1AA]">Daily limit: {token.daily_limit} requests</span>
                  <span className="text-[#A1A1AA]">Used: {token.usage_today}</span>
                </div>
                <div className="h-2 bg-[#09090B] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#DFE104] transition-all"
                    style={{ width: `${usagePercent}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Start Card */}
        <div className="bg-[#27272A] border border-[#3F3F46] rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Start</h2>
          
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-[#DFE104] font-bold">1.</span>
              <p className="text-[#A1A1AA]">Copy your access token above</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#DFE104] font-bold">2.</span>
              <p className="text-[#A1A1AA]">Add the header: <code className="bg-[#09090B] px-2 py-0.5 rounded text-[#DFE104]">Authorization: Bearer YOUR_TOKEN</code></p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-[#DFE104] font-bold">3.</span>
              <p className="text-[#A1A1AA]">POST to: <code className="bg-[#09090B] px-2 py-0.5 rounded text-[#DFE104]">https://kroz-gateway.vercel.app/api/chat</code></p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#09090B] border border-[#3F3F46] rounded-lg overflow-x-auto">
            <pre className="text-sm font-mono text-[#DFE104]">
{`curl -X POST https://kroz-gateway.vercel.app/api/chat \\
  -H "Authorization: Bearer ${token?.token || 'YOUR_TOKEN'}" \\
  -H "Content-Type: application/json" \\
  -d '{"messages": [{"role": "user", "content": "Hello!"}]}'`}
            </pre>
          </div>
        </div>
      </main>
    </div>
  )
}
