import Navbar from "@/components/Navbar";
import HeroTitle from "@/components/HeroTitle";
import FeaturedHouse from "@/components/FeaturedHouse";
import ComparisonBar from "@/components/ComparisonBar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import WorldMap from "@/components/WorldMap";
import About from "@/components/About";
import Process from "@/components/Process";
import Results from "@/components/Results";
import VideoCarousel from "@/components/VideoCarousel";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import CursorTrail from "@/components/CursorTrail";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <CursorTrail />
      <Navbar />
      <HeroTitle />
      <FeaturedHouse />
      <ComparisonBar />
      <Hero />
      <Ticker />
      <Stats />
      <Services />
      <WorldMap />
      <About />
      <Process />
      <Results />
      <VideoCarousel />
      <CTA />
      <Footer />
    </main>
  );
}
