import type { Metadata } from "next";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";
import ParallaxMotion from "../components/ParallaxMotion";

export const metadata: Metadata = {
  title: "Running Gear & Campaign Merchandise",
  description: "Preview The African 24 technical running gear, performance headwear and campaign merchandise inspired by the 24-hour record journey.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Running Gear & Campaign Merchandise | The African 24",
    description: "Preview running gear and campaign merchandise created for supporters of The African 24.",
    url: "/shop",
  },
};

const products = [
  {
    number: "01",
    name: "Record Run Tee",
    type: "Technical running shirt",
    image: "/shop/record-run-tee.png",
    description: "A lightweight performance layer carrying the campaign colours and The African 24 mark.",
  },
  {
    number: "02",
    name: "Movement Run Cap",
    type: "Performance headwear",
    image: "/shop/movement-run-cap.png",
    description: "A streamlined running cap designed around visibility, purpose and everyday training.",
  },
  {
    number: "03",
    name: "24 Hydration Bottle",
    type: "Training essential",
    image: "/shop/24-hydration-bottle.png",
    description: "A matte-black training bottle finished with the campaign’s high-visibility neon identity.",
  },
] as const;

export default function ShopPage() {
  return (
    <main>
      <ParallaxMotion />
      <CampaignHeader />

      <section className="shop-hero">
        <div className="shop-hero-copy">
          <p className="eyebrow">Official movement gear</p>
          <h1>Wear the<br />message.<br /><i>Run with purpose.</i></h1>
          <p>Early merchandise concepts for the runners, supporters and partners carrying The African 24 forward.</p>
          <a className="btn" href="#collection">Explore the collection ↓</a>
        </div>
        <div className="shop-hero-mark" aria-hidden="true">24</div>
        <div className="shop-hero-meta"><span>THE AFRICAN 24</span><small>PLACEHOLDER COLLECTION · 2026</small></div>
      </section>

      <section className="shop-intro section reveal-section">
        <div>
          <p className="eyebrow">The first drop</p>
          <h2>Built for the road.<br /><i>Designed for impact.</i></h2>
        </div>
        <div>
          <p>This preview collection translates the campaign’s black, white and neon identity into focused running essentials. The products are visual placeholders while the final range is being developed.</p>
          <span className="shop-status">Preview range · Coming soon</span>
        </div>
      </section>

      <section className="shop-collection section" id="collection">
        <div className="section-head">
          <div><p className="eyebrow">Concept merchandise</p><h2>The movement<br /><i>in motion.</i></h2></div>
          <p>Final products, specifications and pricing will be announced closer to launch.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card reveal-section" key={product.name}>
              <div className="product-image">
                <img src={product.image} alt={`${product.name} merchandise concept`} />
                <span>{product.number}</span>
              </div>
              <div className="product-info">
                <small>{product.type}</small>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div><b>COMING SOON</b><span>PREVIEW ITEM</span></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shop-banner">
        <p className="eyebrow">One continent · One mindset · One record</p>
        <h2>More than merchandise.<br /><i>A visible commitment.</i></h2>
      </section>

      <section className="page-cta section">
        <div><p className="eyebrow">Be first in line</p><h2>Get the drop<br /><i>announcement.</i></h2></div>
        <div><a className="btn" href="/contact">Register interest →</a><a className="ghost" href="/get-involved">Join the movement</a></div>
      </section>

      <CampaignFooter />
    </main>
  );
}
