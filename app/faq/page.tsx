import type { Metadata } from "next";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";
import ParallaxMotion from "../components/ParallaxMotion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about The African 24 record attempt, training journey, sponsorship, participation and campaign updates.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Frequently Asked Questions | The African 24",
    description: "Answers about the record attempt, training journey, sponsorship and ways to participate.",
    url: "/faq",
  },
};

const faqs = [
  {
    question: "What is The African 24?",
    answer: "The African 24 is a Pan-African endurance campaign working toward a 24-hour continental running record attempt. The journey combines elite preparation, public storytelling and a wider message about men’s mental wellness.",
  },
  {
    question: "When will the record attempt take place?",
    answer: "The main 24-hour record attempt is planned for December 2027. Confirmed venue, route and spectator information will be announced as the event programme develops.",
  },
  {
    question: "How does the campaign support men’s mental wellness?",
    answer: "The campaign uses running, honest conversation and community participation to encourage men to stay connected, speak openly and build dependable support circles.",
  },
  {
    question: "How can I get involved?",
    answer: "You can support the campaign as an individual supporter, volunteer, media collaborator or corporate partner. Visit the Get Involved page to choose the role that best fits you or your organisation.",
  },
  {
    question: "What is the Sponsor-a-Kilometre wall?",
    answer: "The kilometre wall divides the campaign journey into 300 visible kilometres. Supporters can choose a kilometre and attach their name, organisation or dedication to that part of the record journey.",
  },
  {
    question: "Where can I follow the training journey?",
    answer: "Training progress appears on the Races & Training page and the Living Dashboard. Documentary episodes, campaign films and behind-the-scenes updates are published on the Documentaries page.",
  },
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <main>
      <ParallaxMotion />
      <CampaignHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="subhero faq-hero">
        <div className="subhero-layer" />
        <div className="subhero-copy">
          <p className="eyebrow">Frequently asked questions</p>
          <h1>Questions.<br />Answers.<br /><i>One mission.</i></h1>
          <p>Everything you need to know about the record journey, the movement and the different ways to take part.</p>
        </div>
        <div className="subhero-index"><span>07</span><small>FAQs</small></div>
      </section>

      <section className="section faq-section">
        <div className="faq-intro">
          <div>
            <p className="eyebrow">Know the journey</p>
            <h2>Clear answers.<br /><i>Real purpose.</i></h2>
          </div>
          <p>Open a question below to learn more. If your question is not covered, the campaign team is ready to help.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={faq.question} open={index === 0}>
              <summary>
                <span>0{index + 1}</span>
                <strong>{faq.question}</strong>
                <i aria-hidden="true">+</i>
              </summary>
              <div className="faq-answer"><p>{faq.answer}</p></div>
            </details>
          ))}
        </div>
      </section>

      <section className="page-cta section faq-cta">
        <div><p className="eyebrow">Still have a question?</p><h2>Let&apos;s continue<br /><i>the conversation.</i></h2></div>
        <a className="btn" href="/contact">Contact the campaign →</a>
      </section>

      <CampaignFooter />
    </main>
  );
}
