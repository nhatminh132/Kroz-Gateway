"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

export default function ActivatePage() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [intendedUse, setIntendedUse] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [token, setToken] = useState("")
  const [copied, setCopied] = useState(false)

  const generateToken = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setToken("")

    try {
      const res = await fetch("/api/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, intendedUse }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Failed to activate key")
      }

      setToken(data.token)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const copyToken = () => {
    navigator.clipboard.writeText(token)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-background text-foreground pt-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-20 md:py-32">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-4">
          Activate Your Key
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground uppercase tracking-wide mb-12 md:mb-20">
          Get access to the Kroz Gateway in seconds
        </p>

        {!token ? (
          <form onSubmit={generateToken} className="space-y-8">
            <div>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-24 text-4xl font-bold uppercase bg-transparent border-b-2 border-border placeholder:text-muted-foreground/50 focus:border-accent outline-none transition-colors"
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full h-24 text-4xl font-bold uppercase bg-transparent border-b-2 border-border placeholder:text-muted-foreground/50 focus:border-accent outline-none transition-colors"
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Intended use"
                value={intendedUse}
                onChange={(e) => setIntendedUse(e.target.value)}
                className="w-full h-24 text-4xl font-bold uppercase bg-transparent border-b-2 border-border placeholder:text-muted-foreground/50 focus:border-accent outline-none transition-colors"
              />
            </div>

            {error && (
              <p className="text-destructive text-lg uppercase tracking-wide">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="h-16 px-12 bg-accent text-accent-foreground font-bold uppercase tracking-tighter text-xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Activating..." : "Activate Key →"}
            </button>
          </form>
        ) : (
          <div className="space-y-8">
            <div className="border-2 border-accent p-8">
              <p className="text-lg uppercase tracking-wide text-muted-foreground mb-4">
                Your Access Token
              </p>
              <div className="flex items-center gap-4">
                <code className="flex-1 text-2xl md:text-3xl font-mono bg-background p-4 border border-border overflow-x-auto">
                  {token}
                </code>
                <button
                  onClick={copyToken}
                  className="h-14 px-6 bg-accent text-accent-foreground font-bold uppercase tracking-tighter transition-all hover:scale-105 active:scale-95 shrink-0"
                >
                  {copied ? <Check size={24} /> : <Copy size={24} />}
                </button>
              </div>
            </div>

            <div className="border-2 border-border p-8">
              <p className="text-lg uppercase tracking-wide text-muted-foreground mb-2">
                Usage Limit
              </p>
              <p className="text-3xl font-bold uppercase">
                100 requests/day <span className="text-accent">(Free Tier)</span>
              </p>
              <p className="text-muted-foreground mt-2">
                Upgrade to Pro for unlimited requests
              </p>
            </div>

            <button
              onClick={() => {
                setToken("")
                setEmail("")
                setName("")
                setIntendedUse("")
              }}
              className="h-14 px-8 border-2 border-border bg-transparent text-foreground font-bold uppercase tracking-tighter text-lg transition-all hover:bg-foreground hover:text-background"
            >
              Generate New Token
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
