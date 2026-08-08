import type { Metadata } from "next";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Read the terms governing use of The African 24 website, campaign information, content and third-party links.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <main>
      <CampaignHeader />
      <header className="legal-hero">
        <p className="eyebrow">Website terms</p>
        <h1>Terms &amp;<br /><i>Conditions.</i></h1>
        <p>These terms govern your use of The African 24 website and its campaign information.</p>
        <small>Last updated: 2 August 2026</small>
      </header>

      <article className="legal-document section">
        <section>
          <span>01</span>
          <div><h2>Acceptance of these terms</h2><p>By accessing or using this website, you agree to these Terms and Conditions and our Privacy Policy. If you do not agree, please stop using the website.</p></div>
        </section>
        <section>
          <span>02</span>
          <div><h2>About the campaign</h2><p>The African 24 is an initiative of Men&apos;s Healing Miles NPC. The website shares information about the campaign, training journey, planned record attempt, participation opportunities, media and merchandise concepts.</p></div>
        </section>
        <section>
          <span>03</span>
          <div><h2>Information and event changes</h2><p>Campaign schedules, routes, participants, products, sponsorship opportunities and event details may change as planning develops. We aim to keep information accurate, but website content is provided for general information and should not be treated as a guaranteed commitment unless confirmed in a written agreement.</p></div>
        </section>
        <section>
          <span>04</span>
          <div><h2>Participation and sponsorship</h2><p>Submitting an enquiry, selecting a kilometre or downloading a proposal does not by itself create a binding sponsorship, purchase or participation agreement. Any financial contribution, partnership deliverable or formal participation arrangement must be confirmed through the campaign&apos;s approved process and, where applicable, separate written terms.</p></div>
        </section>
        <section>
          <span>05</span>
          <div><h2>Acceptable use</h2><p>You may not misuse the website, interfere with its operation, attempt unauthorised access, upload harmful material, impersonate another person, or use campaign content in a misleading, unlawful or damaging way.</p></div>
        </section>
        <section>
          <span>06</span>
          <div><h2>Intellectual property</h2><p>The African 24 name, campaign identity, website design, written content, images and other materials are owned by or licensed to Men&apos;s Healing Miles NPC unless stated otherwise. You may view and share official page links for personal, editorial or campaign-support purposes, but you may not reproduce or commercially exploit protected material without permission.</p></div>
        </section>
        <section>
          <span>07</span>
          <div><h2>Third-party services and links</h2><p>The website may link to services such as YouTube, WhatsApp, email applications and external websites. Those services operate under their own terms and privacy practices. We are not responsible for third-party content, availability or conduct.</p></div>
        </section>
        <section>
          <span>08</span>
          <div><h2>Website availability</h2><p>We may update, suspend or change parts of the website without notice. We do not guarantee uninterrupted access or that every feature will always be free from errors, although we work to maintain a reliable experience.</p></div>
        </section>
        <section>
          <span>09</span>
          <div><h2>Responsibility and liability</h2><p>To the extent permitted by law, Men&apos;s Healing Miles NPC is not liable for indirect or consequential loss arising from reliance on general website information, third-party services or temporary unavailability. Nothing in these terms excludes rights or responsibilities that cannot legally be excluded.</p></div>
        </section>
        <section>
          <span>10</span>
          <div><h2>Governing law and contact</h2><p>These terms are governed by the laws of South Africa. Questions may be sent to <a href="mailto:info@menshealingmiles.com">info@menshealingmiles.com</a> or discussed with the campaign team at +27 73 413 0491.</p></div>
        </section>
      </article>
      <CampaignFooter />
    </main>
  );
}
