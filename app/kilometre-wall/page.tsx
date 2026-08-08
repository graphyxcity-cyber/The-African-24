import type { Metadata } from "next";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";
import ParallaxMotion from "../components/ParallaxMotion";
import KilometreWall from "../components/KilometreWall";

export const metadata: Metadata = {
  title: "Wall of Kilometres",
  description: "Choose and sponsor a kilometre on The African 24 journey toward the December 2027 continental record attempt.",
  alternates: { canonical: "/kilometre-wall" },
  openGraph: {
    title: "Sponsor a Kilometre | The African 24",
    description: "Choose one of 300 kilometres and add your name, organisation or dedication to the record journey.",
    url: "/kilometre-wall",
  },
};

export default function KilometreWallPage() {
  return (
    <main>
      <ParallaxMotion />
      <CampaignHeader />
      <section className="subhero km-wall-hero">
        <div className="subhero-layer" />
        <div className="subhero-copy">
          <p className="eyebrow">Sponsor a kilometre</p>
          <h1>One wall.<br />300 moments.<br /><i>Your mark.</i></h1>
          <p>Choose your kilometre, place your name or dedication on the journey, and help carry The African 24 toward December 2027.</p>
        </div>
        <div className="subhero-index"><span>04</span><small>Wall of Kilometres</small></div>
      </section>
      <KilometreWall />
      <section className="page-cta section">
        <div><p className="eyebrow">Partnerships beyond the wall</p><h2>Carry more of<br /><i>the mission.</i></h2></div>
        <div><a className="btn" href="/get-involved">Explore sponsorship →</a><a className="ghost" href="/stories">Follow the journey</a></div>
      </section>
      <CampaignFooter />
    </main>
  );
}
