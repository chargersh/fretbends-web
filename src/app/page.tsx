import { Process } from "@/components/demo/process";
import { Hero } from "@/components/landing/hero";
import { Marquee } from "@/components/landing/marquee";
import { Header, Footer } from "@/components/landing/navigation";
import { Offer, Questions } from "@/components/landing/offer";
import { Results } from "@/components/landing/results";
import { Comparison, Course } from "@/components/landing/story";
import { Instruments } from "@/components/studio/instruments";

export default function Home() {
  return (
    <main data-edition="live" id="top">
      <Header />
      <Hero />
      <Marquee />
      <Results />
      <Comparison />
      <Process />
      <Instruments />
      <Course />
      <Offer />
      <Questions />
      <Footer />
    </main>
  );
}
