'use server'

import HeroSection from "@/components/elements/landing/hero-section";
import { getUser } from "@/src/actions/getUserSession";

export default async function Home() {
  const user = await getUser()
  return (
    <>

      <HeroSection/>

    </>

  );
}         
