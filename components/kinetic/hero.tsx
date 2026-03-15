"use client"

import { useScroll, useTransform, motion } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-20"
    >
      {/* Background decorative number */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <motion.span 
          style={{ scale, opacity: textOpacity }}
          className="text-[10rem] md:text-[15rem] lg:text-[20rem] font-bold text-muted leading-none"
        >
          G
        </motion.span>
      </div>
      
      <div className="relative z-10 w-full max-w-[95vw] mx-auto px-4 md:px-8 text-center">
        <motion.div style={{ opacity: textOpacity }}>
          <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl uppercase tracking-widest mb-4 md:mb-8">
            THE GROQ API GATEWAY
          </p>
          
          <h1 className="text-[clamp(2rem,6vw,7rem)] font-bold uppercase tracking-tighter leading-[0.8] mb-4 md:mb-8">
            <span className="block">Route.</span>
            <span className="block text-accent">Rotate.</span>
            <span className="block">Run.</span>
          </h1>
          
          <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto mb-8 md:mb-12 leading-tight">
            Manage your Groq API keys effortlessly. Auto-rotate on rate limits, stream responses, and never hit a quota wall again.
          </p>
        </motion.div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/register" className="h-14 px-8 flex items-center justify-center bg-accent text-accent-foreground font-bold uppercase tracking-tighter text-lg transition-all hover:scale-105 active:scale-95">
            Activate Key
          </Link>
          <Link href="/docs" className="h-14 px-8 flex items-center justify-center border-2 border-[#3F3F46] bg-transparent text-foreground font-bold uppercase tracking-tighter text-lg transition-all hover:bg-foreground hover:text-background">
            View Docs
          </Link>
        </div>
      </div>
    </section>
  )
}
