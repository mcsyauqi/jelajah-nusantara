import Hero from "@/components/sections/Hero";
import DestinationsCarousel from "@/components/sections/DestinationsCarousel";
import PackagesGrid from "@/components/sections/PackagesGrid";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <DestinationsCarousel />
      <PackagesGrid />
      <Features />
      <Testimonials />
      <CTA />
    </>
  );
}
