"use client"

import { useEffect, useState } from "react"
import { Footer } from "@/components/kinetic/footer"

interface StatusData {
  gateway: string
  groq: "operational" | "degraded"
  keyRotation: "active" | "inactive"
  responseTime: number
  uptime: string | null
  checkedAt: string
}

export default function StatusPage() {
  const [status, setStatus] = useState<StatusData | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/status")
      const data = await res.json()
      setStatus(data)
    } catch (error) {
      console.error("Failed to fetch status:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStatus()
    const interval = setInterval(fetchStatus, 30000)
    return () => clearInterval(interval)
  }, [])

  const isAllOperational = status?.gateway === "operational" && 
                          status?.groq === "operational" && 
                          status?.keyRotation === "active"

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleString()
  }

  if (loading || !status) {
    return (
      <main className="min-h-screen bg-background text-foreground pt-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-20 md:py-32 flex items-center justify-center">
          <p className="text-xl uppercase tracking-widest text-muted-foreground">Loading...</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background text-foreground pt-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-20 md:py-32">
        {/* Hero */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-4">
            System Status
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground uppercase tracking-wide">
            Last checked: {formatTime(status.checkedAt)}
          </p>
        </div>

        {/* Overall Banner */}
        <div className={`p-6 md:p-8 mb-12 ${isAllOperational ? "bg-accent text-accent-foreground" : "bg-red-600 text-white"}`}>
          <p className="text-2xl md:text-4xl font-bold uppercase tracking-tighter text-center">
            {isAllOperational ? "All Systems Operational" : "Degraded Performance"}
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="border-2 border-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-3 h-3 ${status.gateway === "operational" ? "bg-accent" : "bg-red-500"} shrink-0`} />
              <span className="text-sm text-muted-foreground uppercase tracking-wide">Status</span>
            </div>
            <p className="text-xl md:text-2xl font-bold uppercase mb-2">
              API Gateway
            </p>
            <p className={`text-lg uppercase tracking-wide ${status.gateway === "operational" ? "text-accent" : "text-red-500"}`}>
              {status.gateway === "operational" ? "Operational" : "Degraded"}
            </p>
          </div>

          <div className="border-2 border-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-3 h-3 ${status.groq === "operational" ? "bg-accent" : "bg-red-500"} shrink-0`} />
              <span className="text-sm text-muted-foreground uppercase tracking-wide">Status</span>
            </div>
            <p className="text-xl md:text-2xl font-bold uppercase mb-2">
              Groq Connection
            </p>
            <p className={`text-lg uppercase tracking-wide ${status.groq === "operational" ? "text-accent" : "text-red-500"}`}>
              {status.groq === "operational" ? "Operational" : "Degraded"}
            </p>
          </div>

          <div className="border-2 border-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-3 h-3 ${status.keyRotation === "active" ? "bg-accent" : "bg-red-500"} shrink-0`} />
              <span className="text-sm text-muted-foreground uppercase tracking-wide">Status</span>
            </div>
            <p className="text-xl md:text-2xl font-bold uppercase mb-2">
              Key Rotation
            </p>
            <p className={`text-lg uppercase tracking-wide ${status.keyRotation === "active" ? "text-accent" : "text-red-500"}`}>
              {status.keyRotation === "active" ? "Active" : "Inactive"}
            </p>
          </div>
        </div>

        {/* Response Time & Uptime */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="border-2 border-border p-6">
            <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
              Response Time
            </p>
            <p className="text-2xl font-bold uppercase">
              {status.responseTime}ms
            </p>
          </div>
          <div className="border-2 border-border p-6">
            <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
              Uptime
            </p>
            <p className="text-2xl font-bold uppercase">
              {status.uptime ? `${status.uptime}%` : "—"} 
              {status.uptime && <span className="text-muted-foreground text-base font-normal"> last 30 days</span>}
            </p>
          </div>
        </div>

        {/* Note */}
        <p className="text-muted-foreground text-sm uppercase tracking-wide">
          Status updates every 30 seconds. For real-time updates follow our status page.
        </p>
      </div>

      <Footer />
    </main>
  )
}
