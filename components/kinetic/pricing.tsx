"use client"

const plans = [
  {
    name: "Free",
    badge: "MANAGED",
    badgeClass: "bg-accent text-accent-foreground",
    badgeSubtitle: "We provide keys",
    price: "$0",
    period: "/month",
    description: "Perfect for testing and small projects.",
    features: [
      "100 req/day",
      "10 RPM",
      "Standard models",
      "Key rotation",
      "Streaming",
      "Community support",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    badge: "MANAGED",
    badgeClass: "bg-accent text-accent-foreground",
    badgeSubtitle: "We provide keys",
    price: "$1.99",
    period: "/month",
    description: "For power users who need more.",
    features: [
      "10,000 req/day",
      "1,000 RPM",
      "All models",
      "Key rotation",
      "Streaming",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
    featured: true,
  },
  {
    name: "Starter",
    badge: "BYOK",
    badgeClass: "border border-white text-white",
    badgeSubtitle: "Use your own keys",
    price: "$3.99",
    period: "/month",
    description: "Bring your own Groq keys.",
    features: [
      "3 Groq keys",
      "20,000 req/day",
      "200 RPM",
      "Key rotation",
      "Streaming",
      "Basic analytics",
      "Email support",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Business",
    badge: "BYOK",
    badgeClass: "border border-white text-white",
    badgeSubtitle: "Use your own keys",
    price: "$4.99",
    period: "/month",
    description: "For high-volume usage.",
    features: [
      "Unlimited keys",
      "Unlimited req/day",
      "Unlimited RPM",
      "Key rotation",
      "Streaming",
      "Advanced analytics",
      "Priority support",
    ],
    cta: "Contact Us",
    featured: false,
  },
  {
    name: "Self-Host",
    badge: "ONE-TIME",
    badgeClass: "bg-muted text-muted-foreground",
    price: "$0.99",
    period: "one-time",
    description: "Deploy on your own infrastructure.",
    features: [
      "Full source code",
      "Deploy anywhere",
      "Unlimited everything",
      "Lifetime updates",
      "Community support",
    ],
    cta: "Get Source Code",
    note: "One-time payment, not subscription",
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-32 border-b-2 border-border">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-4">
          Pricing
        </h2>
        <p className="text-muted-foreground text-sm md:text-base uppercase tracking-wide text-center mb-8">
          MANAGED — We provide the API keys. BYOK — Bring Your Own Groq keys, we handle the infrastructure.
        </p>
        <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl mb-12 md:mb-20 max-w-2xl">
          Start free, scale as you grow. No hidden fees, no surprises.
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-px bg-border">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`group p-6 md:p-8 transition-all duration-300 hover:bg-accent hover:text-accent-foreground ${
                plan.featured ? "bg-muted" : "bg-background"
              }`}
            >
              {plan.popular && (
                <span className="inline-block text-xs uppercase tracking-widest font-bold mb-2 px-2 py-1 bg-accent text-accent-foreground group-hover:bg-background group-hover:text-foreground">
                  Most Popular
                </span>
              )}
              
              <span className={`inline-block text-xs uppercase tracking-widest font-bold mb-1 px-2 py-1 ${plan.badgeClass} group-hover:bg-background group-hover:text-foreground`}>
                {plan.badge}
              </span>
              {plan.badgeSubtitle && (
                <p className="text-muted-foreground text-[10px] uppercase tracking-wider mb-3 transition-colors duration-300 group-hover:text-accent-foreground/60">
                  {plan.badgeSubtitle}
                </p>
              )}
              
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter mb-2 transition-colors duration-300 group-hover:text-accent-foreground">
                {plan.name}
              </h3>
              
              <div className="mb-4">
                <span className="text-[2.5rem] md:text-[3rem] font-bold tracking-tighter leading-none transition-colors duration-300 group-hover:text-accent-foreground">
                  {plan.price}
                </span>
                <span className="block text-muted-foreground text-xs md:text-sm uppercase tracking-widest transition-colors duration-300 group-hover:text-accent-foreground/70">
                  {plan.period}
                </span>
              </div>
              
              <p className="text-muted-foreground text-sm md:text-base mb-4 transition-colors duration-300 group-hover:text-accent-foreground/80">
                {plan.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, index) => (
                  <li 
                    key={index}
                    className="text-muted-foreground text-xs md:text-sm flex items-center gap-2 transition-colors duration-300 group-hover:text-accent-foreground/80"
                  >
                    <span className="text-accent group-hover:text-accent-foreground" aria-hidden="true">/</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full h-12 px-4 font-bold uppercase tracking-tighter text-sm transition-all hover:scale-105 active:scale-95 ${
                  plan.featured 
                    ? "bg-accent text-accent-foreground group-hover:bg-background group-hover:text-foreground" 
                    : "border-2 border-border bg-transparent text-foreground group-hover:bg-background group-hover:text-foreground group-hover:border-background"
                }`}
              >
                {plan.cta}
              </button>

              {plan.note && (
                <p className="text-muted-foreground text-xs mt-2 text-center transition-colors duration-300 group-hover:text-accent-foreground/60">
                  {plan.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
