"use client";

import { useEffect, useState } from "react";

export const COOKIE_PREFERENCE_KEY = "the-african-24-cookie-preferences";

type CookiePreferences = {
  embeddedMedia: boolean;
  updatedAt: string;
};

export default function CookieSettings() {
  const [open, setOpen] = useState(false);
  const [embeddedMedia, setEmbeddedMedia] = useState(false);

  useEffect(() => {
    const readPreferences = () => {
      try {
        const saved = window.localStorage.getItem(COOKIE_PREFERENCE_KEY);
        if (saved) setEmbeddedMedia(Boolean((JSON.parse(saved) as CookiePreferences).embeddedMedia));
      } catch {
        setEmbeddedMedia(false);
      }
    };

    const openSettings = () => {
      readPreferences();
      setOpen(true);
    };

    readPreferences();
    window.addEventListener("open-cookie-settings", openSettings);
    return () => window.removeEventListener("open-cookie-settings", openSettings);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function savePreferences(allowMedia: boolean) {
    const preferences: CookiePreferences = {
      embeddedMedia: allowMedia,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(COOKIE_PREFERENCE_KEY, JSON.stringify(preferences));
    window.dispatchEvent(new CustomEvent("cookie-preferences-changed", { detail: preferences }));
    setEmbeddedMedia(allowMedia);
    setOpen(false);
  }

  return (
    <>
      <button className="footer-legal-button" type="button" onClick={() => setOpen(true)}>
        Cookie Settings
      </button>

      {open && (
        <div
          className="cookie-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="cookie-dialog">
            <div className="cookie-dialog-head">
              <div>
                <p className="eyebrow">Your privacy choices</p>
                <h2 id="cookie-settings-title">Cookie settings</h2>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close cookie settings">×</button>
            </div>
            <p className="cookie-intro">Choose whether the website may load optional third-party media. Essential storage is used only to remember your selection and keep the website working.</p>

            <div className="cookie-option">
              <div><strong>Essential</strong><p>Required for core website functions and saving your privacy choice.</p></div>
              <span>Always active</span>
            </div>
            <label className="cookie-option cookie-toggle">
              <div><strong>Embedded media</strong><p>Allows YouTube videos to load when you choose to watch campaign content.</p></div>
              <input type="checkbox" checked={embeddedMedia} onChange={(event) => setEmbeddedMedia(event.target.checked)} />
              <i aria-hidden="true" />
            </label>

            <div className="cookie-actions">
              <button className="ghost" type="button" onClick={() => savePreferences(false)}>Essential only</button>
              <button className="btn" type="button" onClick={() => savePreferences(embeddedMedia)}>Save settings</button>
              <button className="btn" type="button" onClick={() => savePreferences(true)}>Allow all</button>
            </div>
            <p className="cookie-note">You can change this choice at any time using Cookie Settings in the footer. Read our <a href="/privacy-policy">Privacy Policy</a> for more information.</p>
          </div>
        </div>
      )}
    </>
  );
}
