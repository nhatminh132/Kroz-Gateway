"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

export function Navbar() {
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b-2 border-border">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold uppercase tracking-tighter">
          Kroz Gateway
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="/#features" className="text-lg font-medium uppercase tracking-wide hover:text-accent transition-colors">
            Features
          </a>
          <a href="/#pricing" className="text-lg font-medium uppercase tracking-wide hover:text-accent transition-colors">
            Pricing
          </a>
          <Link href="/docs" className="text-lg font-medium uppercase tracking-wide hover:text-accent transition-colors">
            Docs
          </Link>
          <Link href="/status" className="text-lg font-medium uppercase tracking-wide hover:text-accent transition-colors">
            Status
          </Link>
        </div>

        {user ? (
          <Link 
            href="/dashboard" 
            className="h-12 px-6 flex items-center justify-center bg-accent text-accent-foreground font-bold uppercase tracking-tighter text-lg transition-all hover:scale-105 active:scale-95"
          >
            Dashboard
          </Link>
        ) : (
          <Link 
            href="/register" 
            className="h-12 px-6 flex items-center justify-center bg-accent text-accent-foreground font-bold uppercase tracking-tighter text-lg transition-all hover:scale-105 active:scale-95"
          >
            Activate Key
          </Link>
        )}
      </div>
    </nav>
  )
}
