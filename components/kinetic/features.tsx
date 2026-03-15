"use client"

import { useState } from "react"

const features = [
  {
    number: "01",
    title: "Key Rotation",
    description: "Automatic failover when a key hits quota. Zero interruption, seamless switch.",
  },
  {
    number: "02",
    title: "Streaming",
    description: "Real-time token streaming straight to your app. Responses feel instant, no buffering.",
  },
  {
    number: "03",
    title: "Rate Limit Shield",
    description: "Detects 429s before they reach you. Retries silently in the background.",
  },
  {
    number: "04",
    title: "Usage Limits",
    description: "Set daily request caps per access token. Stay in control of your gateway.",
  },
  {
    number: "05",
    title: "Token Activation",
    description: "Get your access token in seconds via the web dashboard.",
  },
  {
    number: "06",
    title: "Open & Free",
    description: "Free tier available. Bring your own Groq keys or use ours.",
  },
]

export function Features() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-20 md:py-32 border-b-2 border-border">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-4">
          Features
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl mb-12 md:mb-20 max-w-2xl">
          Everything you need to build, test, and deploy faster than ever before.
        </p>
        
        <div className="space-y-4">
          {features.map((feature, index) => {
            const baseZIndex = (index + 1) * 10
            const isHovered = hoveredIndex === index
            return (
              <div
                key={feature.number}
                className="group sticky top-24 md:top-32"
                style={{ zIndex: isHovered ? 999 : baseZIndex }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="border-2 border-border bg-background p-8 md:p-12 transition-all duration-300 group-hover:bg-accent group-hover:border-accent">
                  <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
                    <span 
                      className="text-[4rem] md:text-[6rem] lg:text-[8rem] font-bold text-muted leading-none tracking-tighter transition-colors duration-300 group-hover:text-accent-foreground/30"
                      aria-hidden="true"
                    >
                      {feature.number}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl lg:text-5xl font-bold uppercase tracking-tighter mb-4 transition-all duration-300 group-hover:text-accent-foreground group-hover:translate-x-4 md:group-hover:translate-x-8">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl leading-tight opacity-100 md:opacity-0 transition-all duration-300 md:group-hover:opacity-100 group-hover:text-accent-foreground/80 max-w-2xl">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
