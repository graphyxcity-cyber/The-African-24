import type { Metadata } from "next";
import CampaignHeader from "../components/CampaignHeader";
import CampaignFooter from "../components/CampaignFooter";
import ParallaxMotion from "../components/ParallaxMotion";

export const metadata: Metadata = {
  title: "Races & Training Schedule",
  description: "Explore The African 24 race and ultra-running training schedule from June to December 2026 on the road to the 24-hour record attempt in 2027.",
  alternates: { canonical: "/challenge" },
  openGraph: {
    title: "Races & Training Schedule | The African 24",
    description: "Follow every race, long run and simulation on the road to the December 2027 record attempt.",
    url: "/challenge",
  },
};

const schedule = [
  { month: "June", day: "14", date: "14 June 2026", name: "Comrades", distance: "85.7", focus: ["Pacing", "Endurance", "Leg strength"] },
  { month: "June", day: "28", date: "28 June 2026", name: "Hill run", distance: "50", focus: ["Leg strength", "Endurance"] },
  { month: "July", day: "05", date: "05 July 2026", name: "6-hr run", distance: "60", focus: ["Pacing", "Endurance", "Fuelling"] },
  { month: "July", day: "12", date: "12 July 2026", name: "7-hr run", distance: "70", focus: ["Pacing", "Endurance", "Fuelling", "Form", "Leg strength"] },
  { month: "August", day: "28–29", date: "28–29 August 2026", name: "Dawn to Dusk", distance: "160", focus: ["Pacing", "Endurance", "Fuelling", "Form"] },
  { month: "September", day: "13", date: "13 September 2026", name: "Hill run", distance: "50", focus: ["Leg strength", "Endurance"] },
  { month: "September", day: "27", date: "27 September 2026", name: "7-hr night run", detail: "00:00–07:00", distance: "70", focus: ["Pacing", "Endurance", "Fuelling", "Form"] },
  { month: "October", day: "24", date: "24 October 2026", name: "Jacaranda City Challenge", distance: "42.2", focus: ["Racing"] },
  { month: "November", day: "07", date: "7 November 2026", name: "Kaapsehoop Marathon", distance: "42.2", focus: ["Racing"] },
  { month: "November", day: "21", date: "21 November 2026", name: "Makgobaskloof Plunge", distance: "42.2", focus: ["Racing"] },
  { month: "November", day: "29", date: "29 November 2026", name: "Soweto Marathon", distance: "42.2", focus: ["Training"] },
  { month: "December", day: "06", date: "6 December 2026", name: "Hill run", distance: "50", focus: ["Leg strength", "Endurance", "Heat"] },
  { month: "December", day: "13", date: "13 December 2026", name: "Road run", distance: "60", focus: ["Endurance", "Fuelling", "Heat"] },
  { month: "December", day: "20", date: "20 December 2026", name: "Road run", distance: "70", focus: ["Endurance", "Fuelling", "Form", "Heat"] },
  { month: "December", day: "27", date: "27 December 2026", name: "Road run", distance: "40", focus: ["Easy", "Heat"] },
] as const;

const phases = [
  ["01", "Foundation", "2026", "Consistency, recovery and durable movement patterns form the base of the campaign."],
  ["02", "Volume", "Early 2027", "Long-run blocks and controlled simulations extend time on feet while the team tracks response."],
  ["03", "Specificity", "Mid 2027", "Race-condition sessions refine pacing, nutrition, crew communication and night-running rhythm."],
  ["04", "Record readiness", "December 2027", "A focused taper, final checks and a fully rehearsed support crew bring the mission to the start line."],
];

export default function RacesTrainingPage() {
  return (
    <main>
      <ParallaxMotion />
      <CampaignHeader />
      <section className="subhero challenge-hero">
        <div className="subhero-layer" />
        <div className="subhero-copy">
          <p className="eyebrow">The road to the record</p>
          <h1>Races.<br />Training.<br /><i>Readiness.</i></h1>
          <p>Every race, long run and controlled simulation builds toward the 24-hour continental record attempt in December 2027.</p>
        </div>
        <div className="subhero-index"><span>01</span><small>Races &amp; Training</small></div>
      </section>

      <section className="page-intro section reveal-section">
        <div><p className="eyebrow">2026 race programme</p><h2>Purpose in<br /><i>every kilometre.</i></h2></div>
        <div><p>The African 24 combines elite endurance preparation with a public movement for men&apos;s mental wellness. This schedule maps the races and training sessions that develop pacing, endurance, fuelling, strength and race-day discipline.</p><a className="text-link" href="#schedule">Explore the schedule ↓</a></div>
      </section>

      <section className="metric-band reveal-section">
        <article><strong>15</strong><span>Scheduled runs</span></article>
        <article><strong>934.5</strong><span>Total kilometres</span></article>
        <article><strong>7</strong><span>Months of work</span></article>
        <article><strong>2027</strong><span>Record year</span></article>
      </section>

      <section className="race-schedule section" id="schedule">
        <div className="section-head schedule-heading">
          <div><p className="eyebrow">June - December 2026</p><h2>The race &amp;<br /><i>training schedule.</i></h2></div>
          <p>Fifteen measured efforts. Each session carries a specific purpose on the road to the continental record attempt.</p>
        </div>
        <div className="schedule-key" aria-label="Schedule columns">
          <span>Date</span><span>Race / run</span><span>Distance</span><span>Training focus</span>
        </div>
        <div className="schedule-list">
          {schedule.map((item, index) => (
              <article className="schedule-row reveal-section" key={`${item.date}-${item.name}`}>
                <div className="schedule-date">
                  <span>{item.month}</span>
                  <strong>{item.day}</strong>
                  <small>2026</small>
                  <time dateTime={item.date}>{item.date}</time>
                </div>
                <div className="schedule-event">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{item.name}</h3>{"detail" in item && <p>{item.detail}</p>}</div>
                </div>
                <div className="schedule-distance"><strong>{item.distance}</strong><span>KM</span></div>
                <div className="schedule-focus">
                  {item.focus.map((focus) => <span key={focus}>{focus}</span>)}
                </div>
              </article>
          ))}
        </div>
      </section>

      <section className="training-phases section">
        <div className="section-head"><div><p className="eyebrow">The road to 2027</p><h2>Four phases.<br /><i>One finish line.</i></h2></div><p>Preparation is structured as a progression rather than a single heroic effort.</p></div>
        <div className="phase-list">
          {phases.map(([number, title, date, copy]) => (
            <article className="reveal-section" key={number}><b>{number}</b><div><small>{date}</small><h3>{title}</h3><p>{copy}</p></div><span>↗</span></article>
          ))}
        </div>
      </section>

      <section className="parallax-break training-break">
        <div><p className="eyebrow">More than distance</p><h2>Performance.<br />Precision.<br /><i>Purpose.</i></h2></div>
      </section>

      <section className="section reveal-section">
        <div className="section-head"><div><p className="eyebrow">The race system</p><h2>Every detail<br /><i>has a job.</i></h2></div><p>The attempt depends on preparation across four connected systems.</p></div>
        <div className="system-grid">
          <article><b>01</b><h3>Pacing</h3><p>A disciplined rhythm designed to preserve consistency across the full 24-hour window.</p></article>
          <article><b>02</b><h3>Crew</h3><p>A coordinated team manages communication, supplies, timing and changing race conditions.</p></article>
          <article><b>03</b><h3>Data</h3><p>Training indicators and session feedback help the team make measured decisions.</p></article>
          <article><b>04</b><h3>Recovery</h3><p>Rest, review and professional support are built into the preparation cycle.</p></article>
        </div>
      </section>

      <section className="page-cta section">
        <div><p className="eyebrow">Follow every step</p><h2>The road is already<br /><i>being written.</i></h2></div>
        <div><a className="btn" href="/stories">Watch the journey →</a><a className="ghost" href="/get-involved">Get involved</a></div>
      </section>
      <CampaignFooter />
    </main>
  );
}
