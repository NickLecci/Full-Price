import Navbar from "@/components/Navbar";
import HeroTitle from "@/components/HeroTitle";
import ScrollyVideo from "@/components/ScrollyVideo";
import EditorialStatement from "@/components/EditorialStatement";
import EditorialRevenue from "@/components/EditorialRevenue";
import EditorialPullQuote from "@/components/EditorialPullQuote";
import EditorialServices from "@/components/EditorialServices";
import EditorialProcess from "@/components/EditorialProcess";
import EditorialClose from "@/components/EditorialClose";
import EditorialFooter from "@/components/EditorialFooter";
import CursorTrail from "@/components/CursorTrail";
import StickyBookCTA from "@/components/StickyBookCTA";

export default function Home() {
  return (
    <main className="relative">
      <CursorTrail />
      <Navbar />
      <HeroTitle />
      <ScrollyVideo />
      <div className="editorial">
        <EditorialStatement />
        <EditorialRevenue />
        <EditorialPullQuote />
        <EditorialServices />
        <EditorialProcess />
        <EditorialClose />
        <EditorialFooter />
      </div>
      <StickyBookCTA />
    </main>
  );
}
