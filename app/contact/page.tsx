"use client";

import { FormEvent, useState } from "react";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";
import ParallaxMotion from "../components/ParallaxMotion";

export default function ContactPage() {
  const [prepared, setPrepared] = useState(false);

  function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `The African 24 enquiry - ${form.get("enquiryType")}`;
    const body = [
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Phone: ${form.get("phone")}`,
      `Organisation: ${form.get("organisation") || "Not provided"}`,
      `Enquiry type: ${form.get("enquiryType")}`,
      "",
      "Message:",
      String(form.get("message")),
    ].join("\n");

    setPrepared(true);
    window.location.href = `mailto:info@menshealingmiles.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main>
      <ParallaxMotion />
      <CampaignHeader />

      <section className="subhero contact-hero">
        <div className="subhero-layer" />
        <div className="subhero-copy">
          <p className="eyebrow">Contact The African 24</p>
          <h1>Start the<br />conversation.<br /><i>Move with us.</i></h1>
          <p>Whether you want to support the record attempt, partner with the campaign, volunteer or share the story, our team is ready to hear from you.</p>
        </div>
        <div className="subhero-index"><span>06</span><small>Contact</small></div>
      </section>

      <section className="section contact-page-intro">
        <div>
          <p className="eyebrow">Reach the campaign</p>
          <h2>One message can<br /><i>start a movement.</i></h2>
        </div>
        <p>Tell us what you would like to discuss and the right member of The African 24 team will take the conversation forward.</p>
      </section>

      <section className="section contact-page-grid">
        <aside className="contact-details" aria-label="Campaign contact details">
          <div>
            <span>General enquiries</span>
            <a href="mailto:info@menshealingmiles.com">info@menshealingmiles.com</a>
          </div>
          <div>
            <span>Call the team</span>
            <a href="tel:+27734130491">+27 73 413 0491</a>
            <a href="tel:+27797583209">+27 79 758 3209</a>
          </div>
          <div>
            <span>WhatsApp</span>
            <a href="https://wa.me/27734130491?text=Hello%20The%20African%2024%20team" target="_blank" rel="noreferrer">Start a WhatsApp chat →</a>
          </div>
          <div>
            <span>Campaign</span>
            <p>The African 24<br />A Men&apos;s Healing Miles NPC initiative<br />South Africa</p>
          </div>
        </aside>

        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <p className="eyebrow">Send an enquiry</p>
            <h2>How can we<br /><i>help?</i></h2>
          </div>
          <form className="full-contact-form" onSubmit={prepareEnquiry}>
            <label>
              Full name
              <input required name="name" autoComplete="name" placeholder="Your full name" />
            </label>
            <label>
              Email address
              <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" />
            </label>
            <label>
              Phone number
              <input required type="tel" name="phone" autoComplete="tel" placeholder="+27" />
            </label>
            <label>
              Organisation <small>(optional)</small>
              <input name="organisation" autoComplete="organization" placeholder="Company or organisation" />
            </label>
            <label className="form-wide">
              Enquiry type
              <select name="enquiryType" defaultValue="General enquiry">
                <option>General enquiry</option>
                <option>Corporate partnership</option>
                <option>Sponsorship</option>
                <option>Volunteer opportunity</option>
                <option>Media and press</option>
                <option>Documentary collaboration</option>
                <option>Shop enquiry</option>
              </select>
            </label>
            <label className="form-wide">
              Message
              <textarea required name="message" rows={7} placeholder="Tell us how you would like to connect with The African 24." />
            </label>
            <label className="form-consent form-wide">
              <input required type="checkbox" name="consent" />
              <span>I agree that The African 24 may use these details to respond to my enquiry.</span>
            </label>
            <div className="form-submit form-wide">
              <button className="btn" type="submit">Prepare enquiry →</button>
              <p>{prepared ? "Your email app is opening with the enquiry ready to send." : "Submitting prepares your message in your email app so you can review and send it."}</p>
            </div>
          </form>
        </div>
      </section>

      <CampaignFooter />
    </main>
  );
}
