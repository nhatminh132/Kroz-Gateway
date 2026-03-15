import { Hero } from "@/components/kinetic/hero"
import { StatsMarquee } from "@/components/kinetic/stats-marquee"
import { Features } from "@/components/kinetic/features"
import { Pricing } from "@/components/kinetic/pricing"
import { FAQ } from "@/components/kinetic/faq"
import { Footer } from "@/components/kinetic/footer"
import { NoiseTexture } from "@/components/kinetic/noise-texture"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-20">
      <NoiseTexture />
      <Hero />
      <StatsMarquee />
      <div id="features">
        <Features />
      </div>
      <div id="pricing">
        <Pricing />
      </div>
      <FAQ />
      <Footer />
    </main>
  )
}
