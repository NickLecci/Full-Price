import Navbar from "@/components/Navbar";
import HeroMaximise from "@/components/HeroMaximise";
import HeroSceneDust from "@/components/HeroSceneDust";
import HeroTitle from "@/components/HeroTitle";
import ScrollyVideo from "@/components/ScrollyVideo";
import WorldMap from "@/components/WorldMap";
import EditorialStatement from "@/components/EditorialStatement";
import EditorialRevenue from "@/components/EditorialRevenue";
import EditorialPullQuote from "@/components/EditorialPullQuote";
import EditorialVisionMission from "@/components/EditorialVisionMission";
import EditorialAdvantage from "@/components/EditorialAdvantage";
import ScrollyTeam from "@/components/ScrollyTeam";
import EditorialClose from "@/components/EditorialClose";
import EditorialFooter from "@/components/EditorialFooter";
import CursorTrail from "@/components/CursorTrail";
import StickyBookCTA from "@/components/StickyBookCTA";

export default function Home() {
  return (
    <main className="relative">
      {/* <CursorTrail /> diagnostic disable */}
      <Navbar />
      <HeroMaximise />
      <HeroSceneDust />
      <HeroTitle />
      <ScrollyVideo />
      <div className="editorial">
        <EditorialStatement />
        <WorldMap />
        <EditorialRevenue />
        <EditorialPullQuote />
        <EditorialVisionMission />
        <EditorialAdvantage />
        <ScrollyTeam />
        <EditorialClose />
        <EditorialFooter />
      </div>
      <StickyBookCTA />
    </main>
  );
}
