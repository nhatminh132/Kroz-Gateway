"use client"

import Marquee from "react-fast-marquee"

const testimonials = [
  {
    quote: "Pulse AI has completely transformed how we ship products. What used to take weeks now takes days.",
    author: "Sarah Chen",
    role: "CTO, Rapid Scale",
  },
  {
    quote: "The AI code generation is insanely good. It understands context better than any tool I've used.",
    author: "Marcus Johnson",
    role: "Lead Developer, TechFlow",
  },
  {
    quote: "Our team's productivity increased by 300% in the first month. This is the future of development.",
    author: "Elena Rodriguez",
    role: "Engineering Manager, CloudBase",
  },
  {
    quote: "Finally, a tool that actually delivers on its promises. The automated testing alone saved us hundreds of hours.",
    author: "David Kim",
    role: "Founder, ShipFast",
  },
  {
    quote: "I was skeptical at first, but Pulse AI has become essential to our workflow. Can't imagine coding without it.",
    author: "Alex Thompson",
    role: "Senior Engineer, DataDrive",
  },
]

export function TestimonialsMarquee() {
  return (
    <section className="py-20 md:py-32 border-b-2 border-border marquee-wrapper">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8 mb-12 md:mb-16">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-4">
          What They Say
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl max-w-2xl">
          Join thousands of developers who are already shipping faster with Pulse AI.
        </p>
      </div>
      
      <Marquee
        speed={40}
        gradient={false}
        autoFill={true}
        className="overflow-hidden"
      >
        {testimonials.map((testimonial, index) => (
          <div 
            key={index}
            className="mx-4 md:mx-8 w-[320px] md:w-[480px] border-2 border-border p-6 md:p-8 bg-background"
          >
            <blockquote className="text-foreground text-lg md:text-xl lg:text-2xl leading-tight mb-6">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <div className="border-t-2 border-border pt-4">
              <p className="text-foreground font-bold uppercase tracking-tighter text-base md:text-lg">
                {testimonial.author}
              </p>
              <p className="text-muted-foreground text-sm md:text-base uppercase tracking-widest">
                {testimonial.role}
              </p>
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  )
}
