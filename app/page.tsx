"use client";

import { useEffect, useState } from "react";
import CampaignHeader from "./components/CampaignHeader";
import CampaignFooter from "./components/CampaignFooter";
import ParallaxMotion from "./components/ParallaxMotion";
import { COOKIE_PREFERENCE_KEY } from "./components/CookieSettings";

type DashboardData = {
  connected: boolean;
  athleteName: string | null;
  updatedAt: string | null;
  temporarilyUnavailable?: boolean;
  stats: Array<{ label: string; value: string; unit: string }>;
  recentActivities: Array<{ id: number; name: string; date: string; distance: string }>;
};

const pendingDashboard: DashboardData = {
  connected: false,
  athleteName: null,
  updatedAt: null,
  stats: [
    { label: "Weekly distance", value: "-", unit: "KM" },
    { label: "Longest this week", value: "-", unit: "KM" },
    { label: "Weekly time", value: "-", unit: "" },
    { label: "Average pace", value: "-", unit: "/KM" },
    { label: "Elevation gain", value: "-", unit: "M" },
  ],
  recentActivities: [],
};

const milestones = [
  ["01", "12-hour simulation", "August 2026", "Test the body. Train the mind."],
  ["02", "Comrades Marathon", "June 2027", "One road. A continental message."],
  ["03", "24-hour record attempt", "26 December 2027", "The moment Africa moves."],
];

const campaignLaunchDate = new Date("2026-10-04T00:00:00+02:00").getTime();
const recordAttemptDate = new Date("2027-12-26T00:00:00+02:00").getTime();

type CountdownStage = {
  days: number;
  heading: string;
  detail: string;
  label: string;
};

export default function Home() {
  const [countdown, setCountdown] = useState<CountdownStage | null>(null);
  const [mediaAllowed, setMediaAllowed] = useState(false);
  const [dashboard, setDashboard] = useState<DashboardData>(pendingDashboard);
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState<{
    id: string;
    title: string;
    label: string;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/strava/dashboard", { signal: controller.signal })
      .then((response) => response.json())
      .then((data: DashboardData) => setDashboard(data))
      .catch((error) => {
        if (error instanceof Error && error.name !== "AbortError") {
          setDashboard({ ...pendingDashboard, temporarilyUnavailable: true });
        }
      })
      .finally(() => setDashboardLoading(false));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const campaignHasLaunched = now >= campaignLaunchDate;
      const targetDate = campaignHasLaunched ? recordAttemptDate : campaignLaunchDate;

      setCountdown({
        days: Math.max(0, Math.ceil((targetDate - now) / 86_400_000)),
        heading: campaignHasLaunched ? "African record attempt" : "The African 24 campaign",
        detail: campaignHasLaunched ? "24-hour running challenge" : "Official campaign launch",
        label: campaignHasLaunched ? "Countdown to 26 Dec 2027" : "Launch date · 4 Oct 2026",
      });
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const readMediaPreference = () => {
      try {
        const saved = window.localStorage.getItem(COOKIE_PREFERENCE_KEY);
        setMediaAllowed(saved ? Boolean(JSON.parse(saved).embeddedMedia) : false);
      } catch {
        setMediaAllowed(false);
      }
    };
    const updateMediaPreference = (event: Event) => {
      const preferences = (event as CustomEvent<{ embeddedMedia: boolean }>).detail;
      setMediaAllowed(Boolean(preferences?.embeddedMedia));
    };

    readMediaPreference();
    window.addEventListener("cookie-preferences-changed", updateMediaPreference);
    return () => window.removeEventListener("cookie-preferences-changed", updateMediaPreference);
  }, []);

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeVideo]);

  return (
    <main>
      <ParallaxMotion />
      <CampaignHeader />

      <section className="hero" id="home">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero.png"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/african-24-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-marquee">
          <h1>
            <span>Running louder than their silence. <i>•</i></span>
            <span aria-hidden="true">Running louder than their silence. <i>•</i></span>
          </h1>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">One continent · One mindset · One record</p>
          <div className="hero-message">
            <p className="hero-lead">More than an endurance challenge, The African 24 is a movement for men&apos;s mental health.</p>
            <p>In 2027, one runner will run continuously for 24 hours in pursuit of a new African record-using every kilometre to confront depression, anxiety, suicide, and the struggles too many men carry alone.</p>
            <p>Born from personal loss and founded by Men&apos;s Healing Miles NPC, the mission is simple: no man should face life&apos;s hardest miles alone. Every lap opens a conversation. Every step proves that asking for help is courage.</p>
          </div>
          <div className="actions"><a className="btn" href="/get-involved">Join the movement <span>→</span></a><a className="ghost" href="/stories">▶ Watch the journey</a></div>
        </div>
        <aside className="event-card"><small>{countdown?.heading ?? "The African 24 campaign"}</small><span>{countdown?.detail ?? "Official campaign launch"}</span><hr /><em>{countdown?.label ?? "Launch date · 4 Oct 2026"}</em><strong className="event-countdown"><b>{countdown?.days ?? "-"}</b><span>Days to go</span></strong></aside>
        <a className="scroll" href="#about">SCROLL TO DISCOVER ↓</a>
      </section>

      {activeVideo && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="video-dialog">
            <div className="video-modal-head">
              <div>
                <p>{activeVideo.label}</p>
                <h2 id="video-modal-title">{activeVideo.title}</h2>
              </div>
              <button className="video-modal-close" type="button" onClick={() => setActiveVideo(null)} autoFocus aria-label="Close video player">×</button>
            </div>
            <div className="video-ratio">
              {mediaAllowed ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="media-consent">
                  <span>▶</span>
                  <h3>Allow embedded media to watch</h3>
                  <p>YouTube content stays blocked until you allow optional embedded media.</p>
                  <button className="btn" type="button" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>Review cookie settings →</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <section className="intro section" id="about">
        <div><p className="eyebrow">The mission</p><h2>One athlete.<br />A continent <i>behind him.</i></h2></div>
        <div className="intro-copy">
          <p>Our mission is to inspire hope, encourage men to speak up, build supportive communities, and demonstrate that true strength is found not only in endurance, but also in vulnerability.</p>
          <div className="mission-refrain" aria-label="This is more than a run. This is more than a record attempt. This is a movement. Running louder than their silence.">
            <p>This is more than a run.</p>
            <p>This is more than a record attempt.</p>
            <p>This is a movement.</p>
            <strong>Running louder than their silence.</strong>
          </div>
        </div>
        <div className="big-number"><strong>24</strong><span>Hours of purpose</span></div>
      </section>

      <section className="story" id="challenge">
        <div className="story-image" />
        <div className="story-copy">
          <p className="eyebrow">The why</p>
          <h2>The Silence We Need to Break</h2>
          <div className="silence-copy">
            <p>Every day, countless men wake up carrying burdens no one else can see. They go to work. They provide for their families. They smile when they&apos;re expected to. They tell everyone they&apos;re “fine.”</p>
            <p>But behind those words are battles with depression, anxiety, grief, trauma, addiction, loneliness, and thoughts they are too afraid to speak aloud.</p>
            <p>For generations, many men have been taught to stay strong, keep quiet, and solve every problem alone. Too often, that silence becomes suffering. Too often, suffering becomes despair. And too often, despair ends in tragedy.</p>
            <p>In the short minute or two it has taken you to read this far down the page, another brother, father, husband, or son has been lost to suicide somewhere in the world. The silence is claiming lives faster than we can speak.</p>
            <p>The greatest challenge facing many men isn&apos;t finding the strength to carry on-it&apos;s finding the courage to say, “I&apos;m not okay.” The African 24 exists to challenge that belief.</p>
          </div>
          <a className="text-link" href="/challenge">Explore the challenge →</a>
        </div>
        <div className="pledge"><span>THE PLEDGE</span><strong>Check in.<br />Speak honestly.<br />Keep moving.</strong><div className="pledge-copy"><p>We believe that strength is not measured by how much pain a man can hide, but by his willingness to reach out, to speak honestly, and to allow others to walk beside him.</p><p>Every conversation has the power to change a life.</p><p>Every person who listens has the power to give hope.</p></div></div>
      </section>

      <section className="founder-story section" aria-labelledby="founder-story-title">
        <div className="founder-video">
          <iframe src="https://www.youtube.com/embed/opvJQiTzChY?rel=0" title="The Founder&apos;s Story - The African 24" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
        </div>
        <div className="founder-copy">
          <p className="eyebrow">The Founder&apos;s Story</p>
          <h2 id="founder-story-title">Where the movement began.</h2>
          <p>This space will share the personal journey behind The African 24-the loss, purpose, and conviction that transformed one man&apos;s experience into a movement for men everywhere.</p>
          <p>The full founder&apos;s story is coming soon.</p>
        </div>
      </section>

      <section className="voices-section" aria-labelledby="voices-title">
        <div className="voices-heading section">
          <p className="eyebrow">Stories that move us</p>
          <h2 id="voices-title">Voices of the Movement</h2>
        </div>
        <div className="hero-filmstrip" aria-label="Voices of the Movement videos">
          <div className="film-rail film-rail-top" aria-hidden="true" />
          <button className="film-frame film-one" type="button" onClick={() => setActiveVideo({ id: "opvJQiTzChY", title: "Kace Chimedza, Finding Hope in the Dark - Why I Run", label: "The African 24 Diary" })} aria-label="Play Kace Chimedza, Finding Hope in the Dark - Why I Run">
            <span className="film-number">EPISODE 01</span><span className="film-play">▶</span><span className="film-caption"><b>Kace Chimedza,<br />Finding Hope in the Dark - Why I Run</b><small>The African 24 Diary</small></span>
          </button>
          <button className="film-frame film-two" type="button" onClick={() => setActiveVideo({ id: "LFXyD5m9kJE", title: "Jim O'Dell - My Story", label: "The African 24 Diary" })} aria-label="Play Jim O'Dell - My Story - The African 24 Diary">
            <span className="film-number">EPISODE 02</span><span className="film-play">▶</span><span className="film-caption"><b>Jim O&apos;Dell - My Story</b><small>The African 24 Diary</small></span>
          </button>
          <button className="film-frame film-three" type="button" onClick={() => setActiveVideo({ id: "MW6b5z0U8z8", title: "Kace Chimedza", label: "The African 24 Diary" })} aria-label="Play Kace Chimedza - The African 24 Diary">
            <span className="film-number">EPISODE 03</span><span className="film-play">▶</span><span className="film-caption"><b>Kace Chimedza</b><small>The African 24 Diary</small></span>
          </button>
          <div className="film-rail film-rail-bottom" aria-hidden="true" />
        </div>
      </section>

      <section className="home-involved section" aria-labelledby="home-involved-title">
        <div className="involved-intro">
          <p className="eyebrow">Get involved</p>
          <h2 id="home-involved-title">How will you<br /><i>make an impact?</i></h2>
          <p>Become part of a growing community committed to changing the conversation around men&apos;s mental health. Whether you run, volunteer, partner, give, or share your story, your voice matters.</p>
        </div>
        <div className="involved-options">
          <article><span>01</span><h3>I&apos;m a Runner</h3><p>Join the movement and use every step to carry a message of hope, courage, and honest conversation.</p><a href="/get-involved">Join the movement →</a></article>
          <article><span>02</span><h3>I Want to Volunteer</h3><p>Help organise events, support runners, coordinate logistics, create content, or lend your professional skills. Every role makes a difference.</p><a href="/contact">Join the life crew →</a></article>
          <article><span>03</span><h3>I&apos;m a Potential Sponsor</h3><p>Help us reach more communities and deliver a world-class awareness campaign-from one sponsored kilometre to a full block.</p><a href="/kilometre-wall">Sponsor a kilometre →</a></article>
          <article><span>04</span><h3>I&apos;m an Organisation</h3><p>If your business, school, running club, or NGO shares our vision, let&apos;s work together to create lasting, measurable impact.</p><a href="/get-involved">Become a partner →</a></article>
          <article><span>05</span><h3>I Want to Share My Story</h3><p>Stories can save lives. By sharing your journey, you remind others they are not alone and encourage more men to speak openly.</p><a href="/contact">Share your story →</a></article>
          <article><span>06</span><h3>I Want to Donate</h3><p>Every contribution helps grow the movement, host community initiatives, and reach more men who need hope and support.</p><a href="/get-involved">Support the movement →</a></article>
        </div>
        <div className="follow-journey"><div><p className="eyebrow">Follow the journey</p><h3>The road to 2027 is happening now.</h3></div><p>Follow the training, milestones, behind-the-scenes moments, and stories shaping The African 24.</p><a className="btn" href="/stories">Follow the journey →</a></div>
      </section>

      <section className="movement section" id="movement">
        <div className="movement-image" />
        <div className="movement-copy"><p className="eyebrow">The movement</p><h2>You can&apos;t do this alone.<br /><i>Neither can he.</i></h2><p>An ultra-runner needs a pit crew. Every man needs a life crew. Let&apos;s build a culture of check-ins, honesty, encouragement and brotherhood.</p><a className="btn" href="/get-involved">Be part of the life crew →</a></div>
      </section>

      <section className="dashboard section" id="training">
        <div className="section-head"><div><p className="eyebrow">Live performance</p><h2>The living dashboard.</h2><p>Real data. Real training. Real progress.</p></div><span className={`pulse ${dashboard.connected ? "is-connected" : "is-pending"}`}>● {dashboardLoading ? "CHECKING STRAVA" : dashboard.connected ? "LIVE FROM STRAVA" : dashboard.temporarilyUnavailable ? "SYNC TEMPORARILY PAUSED" : "STRAVA CONNECTION PENDING"}</span></div>
        <div className={`stat-grid ${dashboardLoading ? "is-loading" : ""}`}>{dashboard.stats.map(({ label,value,unit }) => <article key={label}><small>{label}</small><strong>{value}</strong><em>{unit}</em><div className="spark">⌁⌁⌁</div></article>)}</div>
        <div className="dashboard-source">
          <span>{dashboard.connected ? `Training data for ${dashboard.athleteName ?? "The African 24 athlete"}` : "The secure single-athlete connection is ready for authorisation."}</span>
          <small>{dashboard.updatedAt ? `Last synced ${new Date(dashboard.updatedAt).toLocaleString("en-ZA", { dateStyle: "medium", timeStyle: "short" })}` : "Data powered by Strava"}</small>
        </div>
        <div className="milestones"><h3>Key milestones</h3>{milestones.map(([n,title,date]) => <div key={n}><b>{n}</b><span><strong>{title}</strong><small>{date}</small></span><i>→</i></div>)}</div>
      </section>

      <section className="km-home-cta section">
        <div>
          <p className="eyebrow">The Wall of Kilometres</p>
          <h2>Choose your number.<br /><i>Leave your mark.</i></h2>
        </div>
        <div>
          <p>Three hundred kilometres form the journey to December 2027. Sponsor one, add your name or dedication, and become part of the record attempt.</p>
          <a className="btn" href="/kilometre-wall">Open the KM Wall →</a>
        </div>
      </section>

      <section className="journey section" id="journey">
        <div className="section-head"><div><p className="eyebrow">Documenting history</p><h2>The journey.<br />Raw. Real. Unfiltered.</h2></div><p>Training diaries, road notes and behind-the-scenes moments from the road to December 2027.</p></div>
        <div className="video-grid"><article className="video v1"><button aria-label="Play midnight long run">▶</button><span>MIDNIGHT LONG RUN<small>Episode 12</small></span></article><article className="video v2"><button aria-label="Play track session">▶</button><span>TRACK WORKOUT<small>Speed session</small></span></article><article className="video v3"><button aria-label="Play route preview">▶</button><span>ROUTE PREVIEW<small>South Africa</small></span></article></div>
      </section>

      <section className="partners section" id="partners">
        <div className="partner-intro"><p className="eyebrow">Partner with purpose</p><h2>Build lasting<br /><i>impact together.</i></h2><p>The African 24 is measured not only by kilometres covered or records broken, but by lives reached, conversations started, and hope restored.</p><a className="btn" href="/get-involved">Become a partner →</a></div>
        <div className="impact-goals">
          <div className="impact-grid">
            <article><b>01</b><h3>Start the Conversation</h3><p>Break the stigma surrounding men&apos;s mental health through honest, courageous conversations in homes, workplaces, schools, sports clubs, and communities across Africa.</p></article>
            <article><b>02</b><h3>Remind Men They Are Not Alone</h3><p>Create a movement where asking for help is recognised as a sign of strength, and support is always within reach.</p></article>
            <article><b>03</b><h3>Build a Community of Hope</h3><p>Unite runners, supporters, volunteers, professionals, organisations, and everyday people so no man has to walk life&apos;s hardest miles alone.</p></article>
            <article><b>04</b><h3>Inspire Through Action</h3><p>Use endurance sport to demonstrate resilience, perseverance, vulnerability, and hope-turning every kilometre into a message that lives are worth fighting for.</p></article>
            <article><b>05</b><h3>Raise Awareness Across Africa</h3><p>Spark a continent-wide conversation through storytelling, community events, partnerships, schools, workplaces, traditional media, and digital platforms.</p></article>
            <article><b>06</b><h3>Empower Men to Seek Help Earlier</h3><p>Help men recognise emotional struggle, speak openly, and access support before reaching a crisis point.</p></article>
          </div>
          <div className="legacy-block"><div><p className="eyebrow">Create a lasting legacy</p><h3>One run can break a record.<br /><i>One movement can change lives.</i></h3></div><p>Our goal is to build The African 24 into an enduring movement that keeps creating awareness, inspiring hope, and supporting men&apos;s mental health long after the finish line is crossed.</p></div>
          <div className="vision-block"><p className="eyebrow">Our vision by 2030</p><div className="vision-grid"><span><strong>1,000,000+</strong>Men reached</span><span><strong>100,000+</strong>Conversations inspired</span><span><strong>100+</strong>Community events</span><span><strong>1,000+</strong>Volunteers &amp; ambassadors</span><span><strong>50+</strong>Strategic partners</span><span><strong>20+</strong>Countries engaged</span></div></div>
        </div>
      </section>

      <CampaignFooter />
    </main>
  );
}
