'use server'

import AboutUsSection from "@/components/elements/landing/about-us-section";
import HeroSection from "@/components/elements/landing/hero-section";
import { Testimonials } from "@/components/elements/landing/testimonials";
import UniversityStats from "@/components/elements/landing/university-stats";
import { getUser } from "@/src/actions/getUserSession";

export default async function Home() {
  const user = await getUser()
  return (
    <>

      <HeroSection />
      <UniversityStats />
      <AboutUsSection />
      <Testimonials />

    </>

  );
}         
