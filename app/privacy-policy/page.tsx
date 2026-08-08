import type { Metadata } from "next";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read how The African 24 and Men's Healing Miles NPC handle personal information, website preferences and third-party media.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <CampaignHeader />
      <header className="legal-hero">
        <p className="eyebrow">Legal &amp; privacy</p>
        <h1>Privacy<br /><i>Policy.</i></h1>
        <p>How The African 24 and Men&apos;s Healing Miles NPC collect, use and protect information connected to this website.</p>
        <small>Last updated: 2 August 2026</small>
      </header>

      <article className="legal-document section">
        <section>
          <span>01</span>
          <div><h2>Who we are</h2><p>The African 24 is an initiative operated by Men&apos;s Healing Miles NPC in South Africa. For questions about this policy or your personal information, email <a href="mailto:info@menshealingmiles.com">info@menshealingmiles.com</a>.</p></div>
        </section>
        <section>
          <span>02</span>
          <div><h2>Information we receive</h2><p>We may receive information you choose to provide when contacting the campaign, requesting sponsorship information, volunteering, joining a mailing list or engaging with campaign activities. This can include your name, contact details, organisation and message.</p><p>The current contact form prepares an email in your own email application. The website does not directly store that form submission.</p></div>
        </section>
        <section>
          <span>03</span>
          <div><h2>Website and device information</h2><p>Our hosting provider may process limited technical information needed to deliver and secure the website, such as an IP address, browser type, requested page, date and time. We also use local browser storage to remember your cookie and embedded-media preferences.</p></div>
        </section>
        <section>
          <span>04</span>
          <div><h2>How we use information</h2><p>We use information to respond to enquiries, coordinate participation, manage partnership conversations, communicate campaign news, improve website performance, protect the website and meet applicable legal obligations. We do not sell personal information.</p></div>
        </section>
        <section>
          <span>05</span>
          <div><h2>Cookies and embedded media</h2><p>Essential storage remembers your privacy selection. If you allow embedded media and choose to play a video, YouTube may receive technical information and apply its own privacy practices. You can change this choice at any time through Cookie Settings in the footer.</p></div>
        </section>
        <section>
          <span>06</span>
          <div><h2>Sharing and service providers</h2><p>Information may be processed by trusted providers that help us host the website, deliver communications or operate campaign services. We may also disclose information when required by law or necessary to protect people, the campaign or our legal rights.</p></div>
        </section>
        <section>
          <span>07</span>
          <div><h2>Retention and security</h2><p>We retain personal information only for as long as reasonably needed for the purpose it was collected, our legitimate operational needs and legal requirements. We use reasonable organisational and technical safeguards, but no online service can guarantee absolute security.</p></div>
        </section>
        <section>
          <span>08</span>
          <div><h2>Your rights</h2><p>Subject to applicable law, including South Africa&apos;s Protection of Personal Information Act, you may ask to access, correct or delete your personal information, object to certain processing, or withdraw consent. Contact us using the email address above so we can assess and respond to your request.</p></div>
        </section>
        <section>
          <span>09</span>
          <div><h2>Children&apos;s information</h2><p>This website is intended for a general audience. We do not knowingly request personal information from children without appropriate involvement from a parent or guardian where required by law.</p></div>
        </section>
        <section>
          <span>10</span>
          <div><h2>Policy updates</h2><p>We may update this policy as the campaign, website or legal requirements change. The latest version and its effective date will remain available on this page.</p></div>
        </section>
      </article>
      <CampaignFooter />
    </main>
  );
}
