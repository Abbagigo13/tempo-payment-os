import { Nav } from './Nav'
import { Hero } from './Hero'
import { HowItWorks } from './HowItWorks'
import { Features } from './Features'
import { Developers } from './Developers'
import { Docs } from './Docs'
import { Security } from './Security'
import { Faqs } from './Faqs'
import { CtaBand, Footer } from './Footer'

export function Landing() {
  return (
    <div className="min-h-dvh bg-ink text-white">
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Developers />
        <Docs />
        <Security />
        <Faqs />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
