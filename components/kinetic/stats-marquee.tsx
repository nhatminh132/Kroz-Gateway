"use client"

import Marquee from "react-fast-marquee"

const stats = [
  { number: "10M+", label: "Requests Routed" },
  { number: "ZERO", label: "Downtime" },
  { number: "99.9%", label: "Uptime" },
  { number: "<50MS", label: "Latency" },
  { number: "∞", label: "Key Rotation" },
]

export function StatsMarquee() {
  return (
    <section className="bg-accent py-4 md:py-6 border-y-2 border-border marquee-wrapper">
      <Marquee
        speed={80}
        gradient={false}
        autoFill={true}
        className="overflow-hidden"
      >
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="flex items-center gap-4 md:gap-8 mx-8 md:mx-16"
          >
            <span className="text-[2rem] md:text-[3rem] lg:text-[4rem] font-bold text-accent-foreground leading-none tracking-tighter">
              {stat.number}
            </span>
            <span className="text-accent-foreground/80 text-xs md:text-sm lg:text-base uppercase tracking-widest font-medium">
              {stat.label}
            </span>
            <span className="text-accent-foreground text-lg md:text-2xl" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  )
}
