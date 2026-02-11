import { HeroSection } from "@/components/hero-section"
import { FeaturedCars } from "@/components/featured-cars"
import { WhyChooseUs } from "@/components/why-choose-us"
import { CtaSection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCars />
      <WhyChooseUs />
      <CtaSection />
    </>
  )
}
