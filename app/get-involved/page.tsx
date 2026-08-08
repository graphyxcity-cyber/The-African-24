import type { Metadata } from "next";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";
import ParallaxMotion from "../components/ParallaxMotion";

export const metadata: Metadata = {
  title: "Get Involved - Sponsor, Volunteer or Partner",
  description: "Support The African 24 by sponsoring a kilometre, volunteering with the life crew or becoming a campaign partner for the 2027 record attempt.",
  alternates: { canonical: "/get-involved" },
  openGraph: {
    title: "Get Involved with The African 24",
    description: "Sponsor a kilometre, volunteer or build a purpose-led partnership around the 2027 record attempt.",
    url: "/get-involved",
  },
};

const ways = [
  ["Sponsor a kilometre", "Choose one or more of the 300 kilometres at R500 each and place your name, company or dedication on the journey.", "/kilometre-wall", "Choose your KM"],
  ["Join the life crew", "Volunteer your time, professional skill or event-day energy to help the campaign move with purpose.", "/contact", "Volunteer"],
  ["Become a partner", "Build a tailored partnership around performance, social impact, youth programmes or Pan-African reach.", "/downloads/the-african-24-sponsorship-proposal.pdf", "Partner with us"],
];

export default function GetInvolvedPage() {
  return (
    <main>
      <ParallaxMotion />
      <CampaignHeader />
      <section className="subhero involved-hero">
        <div className="subhero-layer" />
        <div className="subhero-copy">
          <p className="eyebrow">Sponsorship &amp; participation</p>
          <h1>Your step<br />moves the<br /><i>mission.</i></h1>
          <p>Sponsor a kilometre, join the crew or build a partnership that helps carry The African 24 toward December 2027.</p>
        </div>
        <div className="subhero-index"><span>02</span><small>Get involved</small></div>
      </section>

      <section className="section involvement">
        <div className="section-head"><div><p className="eyebrow">Choose your role</p><h2>There is more than<br /><i>one way to move.</i></h2></div><p>Individuals, communities and organisations can all take a meaningful place in the campaign.</p></div>
        <div className="way-grid">
          {ways.map(([title, copy, href, label], index) => (
            <article className="reveal-section" key={title}>
              <b>0{index + 1}</b>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a
                href={href}
                download={title === "Become a partner" ? "The African 24 Sponsorship Proposal.pdf" : undefined}
              >
                {label} →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="parallax-break community-break">
        <div><p className="eyebrow">Built by people</p><h2>No record is<br /><i>ever run alone.</i></h2></div>
      </section>

      <section className="section reveal-section">
        <div className="section-head"><div><p className="eyebrow">Sponsor-a-KM tiers</p><h2>From one kilometre<br /><i>to a full block.</i></h2></div><p>Every level contributes directly to the R150,000 kilometre campaign target.</p></div>
        <div className="tier-grid">
          <article><span>Bronze</span><strong>1–9 KM</strong><p>For individuals, families and small teams taking a personal place on the wall.</p><em>From R500</em></article>
          <article><span>Silver</span><strong>10–29 KM</strong><p>For growing teams and organisations that want a larger visible campaign footprint.</p><em>From R5,000</em></article>
          <article className="featured"><span>Gold</span><strong>30+ KM</strong><p>For major supporters committing to an extended block of the record journey.</p><em>From R15,000</em></article>
        </div>
        <div className="center-action"><a className="btn" href="/kilometre-wall">Open the kilometre wall →</a></div>
      </section>

      <section className="section partner-detail">
        <div><p className="eyebrow">Partnership value</p><h2>Purpose that<br /><i>can be measured.</i></h2></div>
        <div className="partner-points">
          <article><b>01</b><span>Campaign storytelling and brand alignment</span></article>
          <article><b>02</b><span>Community and employee participation</span></article>
          <article><b>03</b><span>Progress reporting and shared impact moments</span></article>
          <article><b>04</b><span>Continental visibility around the 2027 attempt</span></article>
        </div>
      </section>

      <section className="page-cta section">
        <div><p className="eyebrow">Start the conversation</p><h2>Tell us how you<br /><i>want to contribute.</i></h2></div>
        <a className="btn" href="mailto:hello@menshealingmiles.com?subject=Get%20Involved%20-%20The%20African%2024">Contact the campaign →</a>
      </section>
      <CampaignFooter />
    </main>
  );
}
