"use client";

import { useEffect, useState } from "react";
import CampaignLogo from "./CampaignLogo";

export default function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fadeDelay = reducedMotion ? 300 : 1500;
    const removeDelay = reducedMotion ? 450 : 2000;
    const fadeTimer = window.setTimeout(() => setLeaving(true), fadeDelay);
    const removeTimer = window.setTimeout(() => setVisible(false), removeDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`site-loader${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading The African 24"
    >
      <div className="site-loader-logo">
        <CampaignLogo />
      </div>
      <span className="site-loader-label">Loading the movement</span>
    </div>
  );
}
