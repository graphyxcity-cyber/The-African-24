import type { Metadata } from "next";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";
import ParallaxMotion from "../components/ParallaxMotion";

export const metadata: Metadata = {
  title: "Documentaries, Training Stories & Campaign News",
  description: "Watch The African 24 documentary episodes and follow training stories, campaign news and behind-the-scenes updates from the road to December 2027.",
  alternates: { canonical: "/stories" },
  openGraph: {
    title: "Documentaries & Stories | The African 24",
    description: "Follow documentary episodes, training diaries and campaign updates from the road to December 2027.",
    url: "/stories",
  },
};

const stories = [
  ["Episode 12", "Midnight long run", "Inside the quiet hours where consistency, crew rhythm and purpose meet.", "video-story hero-card"],
  ["Training note", "Track session", "A controlled speed session and a closer look at how the team reads progress.", "video-story track-card"],
  ["Route journal", "The road ahead", "Scouting the landscape, logistics and atmosphere around the record journey.", "video-story route-card"],
];

export default function StoriesPage() {
  return (
    <main>
      <ParallaxMotion />
      <CampaignHeader />
      <section className="subhero stories-hero">
        <div className="subhero-layer" />
        <div className="subhero-copy">
          <p className="eyebrow">News, video &amp; media</p>
          <h1>The journey.<br />Raw. real.<br /><i>Unfiltered.</i></h1>
          <p>Training diaries, campaign news and behind-the-scenes moments from the road to December 2027.</p>
        </div>
        <div className="subhero-index"><span>03</span><small>News &amp; media</small></div>
      </section>

      <section className="section featured-story reveal-section">
        <div className="featured-visual"><span>▶</span></div>
        <div><p className="eyebrow">Featured film</p><h2>The road<br /><i>after midnight.</i></h2><p>A cinematic look at the long-session discipline behind The African 24-where the crew, the athlete and the mission settle into one rhythm.</p><span className="status-tag">Film coming soon</span></div>
      </section>

      <section className="section">
        <div className="section-head"><div><p className="eyebrow">Latest from the road</p><h2>Watch. Read.<br /><i>Move with us.</i></h2></div><p>New chapters will be added as the training journey develops.</p></div>
        <div className="story-grid">
          {stories.map(([meta, title, copy, className]) => (
            <article className={`${className} reveal-section`} key={title}><div className="story-play">▶</div><div><small>{meta}</small><h3>{title}</h3><p>{copy}</p><span>Coming soon</span></div></article>
          ))}
        </div>
      </section>

      <section className="media-strip reveal-section">
        <div><strong>PRESS</strong><span>Campaign updates and official announcements</span></div>
        <div><strong>PHOTO</strong><span>Training, community and event galleries</span></div>
        <div><strong>VIDEO</strong><span>Documentary episodes and session diaries</span></div>
      </section>

      <section className="section newsletter-panel">
        <div><p className="eyebrow">Stay close to the journey</p><h2>Get the next<br /><i>chapter first.</i></h2></div>
        <form action="mailto:hello@menshealingmiles.com?subject=Newsletter%20Signup%20-%20The%20African%2024">
          <label>Email address<input type="email" required placeholder="you@example.com" /></label>
          <button className="btn" type="submit">Join the newsletter →</button>
        </form>
      </section>

      <section className="page-cta section">
        <div><p className="eyebrow">Media enquiries</p><h2>Help tell the story<br /><i>with purpose.</i></h2></div>
        <a className="btn" href="mailto:hello@menshealingmiles.com?subject=Media%20Enquiry%20-%20The%20African%2024">Contact the media team →</a>
      </section>
      <CampaignFooter />
    </main>
  );
}
