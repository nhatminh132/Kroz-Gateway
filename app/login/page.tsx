"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
    } else {
      router.push("/dashboard")
    }

    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-center mb-4">
          Welcome Back
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground uppercase tracking-wide text-center mb-12">
          Sign in to your account
        </p>

        <form onSubmit={handleLogin} className="space-y-8">
          <div>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-16 text-xl font-bold uppercase bg-transparent border-b-2 border-border placeholder:text-muted-foreground/50 focus:border-accent outline-none transition-colors"
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full h-16 text-xl font-bold uppercase bg-transparent border-b-2 border-border placeholder:text-muted-foreground/50 focus:border-accent outline-none transition-colors"
            />
          </div>

          {error && (
            <p className="text-destructive text-lg uppercase tracking-wide text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-16 bg-accent text-accent-foreground font-bold uppercase tracking-tighter text-xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>
        </form>

        <p className="text-center text-lg mt-8 text-muted-foreground">
          No account?{" "}
          <Link href="/register" className="text-accent hover:underline uppercase font-bold">
            Register
          </Link>
        </p>
      </div>
    </main>
  )
}
