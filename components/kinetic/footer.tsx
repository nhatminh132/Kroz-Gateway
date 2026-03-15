"use client"

const footerLinks = [
  {
    title: "Product",
    links: ["Features", "Pricing", "GitHub"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API Reference", "Status"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms"],
  },
]

export function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground py-20 md:py-32">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm md:text-base font-bold uppercase tracking-widest mb-4 md:mb-6 text-accent-foreground/60">
                {section.title}
              </h3>
              <ul className="space-y-2 md:space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-base md:text-lg font-medium hover:underline underline-offset-4 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t-2 border-accent-foreground/20 pt-8 md:pt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-2">
              Kroz Gateway
            </h2>
            <p className="text-accent-foreground/60 text-sm md:text-base uppercase tracking-widest">
              The Groq API Gateway
            </p>
          </div>
          <p className="text-accent-foreground/60 text-sm md:text-base">
            &copy; 2026 Kroz Gateway. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
