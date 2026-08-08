"use client";

import { useState } from "react";

const TOTAL_KM = 300;
const RATE_PER_KM = 500;
const sponsoredKilometres: Record<number, { sponsor: string; tier: "bronze" | "silver" | "gold" }> = {};

export default function KilometreWall() {
  const [selectedKm, setSelectedKm] = useState<number[]>([]);

  const toggleKilometre = (km: number) => {
    if (sponsoredKilometres[km]) return;
    setSelectedKm((current) =>
      current.includes(km)
        ? current.filter((item) => item !== km)
        : [...current, km].sort((a, b) => a - b)
    );
  };

  const sponsoredCount = Object.keys(sponsoredKilometres).length;
  const raised = sponsoredCount * RATE_PER_KM;
  const progress = Math.round((sponsoredCount / TOTAL_KM) * 100);
  const selectedTotal = selectedKm.length * RATE_PER_KM;
  const sponsorHref = `mailto:hello@menshealingmiles.com?subject=${encodeURIComponent(
    "Sponsor a KM - The African 24"
  )}&body=${encodeURIComponent(
    `I would like to sponsor kilometre${selectedKm.length === 1 ? "" : "s"} ${selectedKm.join(
      ", "
    )} for R${selectedTotal.toLocaleString("en-ZA")}.\n\nName / Company:\nDisplay name or Anonymous:\nContact number:`
  )}`;

  return (
    <section className="sponsor-km section kilometre-wall" id="sponsor-a-km">
      <div className="sponsor-intro">
        <div>
          <p className="eyebrow">Sponsor the journey</p>
          <h2>300 kilometres.<br />Every one <i>accounted for.</i></h2>
        </div>
        <p>Choose one or more kilometres from the December 2027 record attempt. Each sponsored kilometre contributes R500 toward the campaign and lights up the wall as the movement grows.</p>
      </div>

      <div className="sponsor-stats" aria-label="Sponsorship progress">
        <article><strong>{sponsoredCount}</strong><span>KM sponsored</span></article>
        <article><strong>{TOTAL_KM - sponsoredCount}</strong><span>KM remaining</span></article>
        <article><strong>R{raised.toLocaleString("en-ZA")}</strong><span>Raised</span></article>
        <article><strong>{progress}%</strong><span>Of R150,000 goal</span></article>
      </div>

      <div className="sponsor-progress" aria-label={`${progress}% of kilometres sponsored`}>
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="wall-heading">
        <div><p className="eyebrow">The wall of kilometres</p><h3>Choose your place in the journey.</h3></div>
        <p>Tap or use your keyboard to select available kilometres.</p>
      </div>

      <div className="km-grid" role="group" aria-label="Select kilometres to sponsor">
        {Array.from({ length: TOTAL_KM }, (_, index) => {
          const km = index + 1;
          const sponsored = sponsoredKilometres[km];
          const selected = selectedKm.includes(km);
          return (
            <button
              key={km}
              type="button"
              className={`km-cell ${sponsored ? `sponsored ${sponsored.tier}` : selected ? "selected" : "available"}`}
              onClick={() => toggleKilometre(km)}
              disabled={Boolean(sponsored)}
              aria-pressed={selected}
              aria-label={
                sponsored
                  ? `Kilometre ${km}, sponsored by ${sponsored.sponsor}`
                  : `Kilometre ${km}, ${selected ? "selected" : "available"}, R500`
              }
              title={sponsored ? `KM ${km} - Sponsored by ${sponsored.sponsor}` : `KM ${km} - ${selected ? "Selected" : "Available"}, R500`}
            >
              <span>{km}</span>
            </button>
          );
        })}
      </div>

      <div className="km-legend" aria-label="Sponsorship legend">
        <span><i className="legend-available" />Available</span>
        <span><i className="legend-selected" />Your selection</span>
        <span><i className="legend-bronze" />Bronze · 1–9 KM</span>
        <span><i className="legend-silver" />Silver · 10–29 KM</span>
        <span><i className="legend-gold" />Gold · 30+ KM</span>
      </div>

      <div className="selection-bar" aria-live="polite">
        <div>
          <small>Your selection</small>
          <strong>{selectedKm.length ? `${selectedKm.length} KM · R${selectedTotal.toLocaleString("en-ZA")}` : "Choose a kilometre above"}</strong>
          {selectedKm.length > 0 && <p>KM {selectedKm.join(", ")}</p>}
        </div>
        <div className="selection-actions">
          {selectedKm.length > 0 && <button type="button" className="clear-selection" onClick={() => setSelectedKm([])}>Clear</button>}
          {selectedKm.length > 0 ? (
            <a className="btn" href={sponsorHref}>Continue sponsorship →</a>
          ) : (
            <button className="btn" type="button" disabled>Select a KM to continue</button>
          )}
        </div>
      </div>
      <p className="sponsor-note">The current button prepares a sponsorship enquiry. Secure online payment and automatic kilometre confirmation will be activated when the campaign payment provider is connected.</p>
    </section>
  );
}
