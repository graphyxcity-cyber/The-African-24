"use client";

import { useEffect, useState } from "react";
import CampaignLogo from "./CampaignLogo";

type SocialIconName = "facebook" | "youtube" | "instagram" | "tiktok";

function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.2 8.3h2.7V4.4c-.5-.1-2.1-.2-3.5-.2-3.4 0-5.7 2.1-5.7 5.9v3.3H4v4.4h3.7V24h4.5v-6.2H16l.6-4.4h-4.4v-2.9c0-1.3.4-2.2 2-2.2Z" />
      </svg>
    );
  }

  if (name === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle className="social-icon-dot" cx="17.4" cy="6.7" r="1.1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15.8 2c.3 2.6 1.8 4.2 4.2 4.4v3.3a9.4 9.4 0 0 1-4.2-1v6.1a7 7 0 1 1-6.1-6.9v3.5a3.5 3.5 0 1 0 2.6 3.4V2h3.5Z" />
    </svg>
  );
}

export default function CampaignHeader() {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 1;
        setScrollProgress(Math.min(Math.max(progress, 0), 1));
        frame = 0;
      });
    };

    const resizeObserver = new ResizeObserver(updateProgress);
    resizeObserver.observe(document.body);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("load", updateProgress);
    updateProgress();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("load", updateProgress);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="social-topbar" aria-label="Social media">
        <span>Follow the movement</span>
        <a
          href="https://www.facebook.com/menshealingmiles/posts/122212053620466599/"
          target="_blank"
          rel="noreferrer"
          aria-label="Men's Healing Miles on Facebook"
        >
          <i className="social-icon"><SocialIcon name="facebook" /></i><span>Facebook</span>
        </a>
        <a
          href="https://www.youtube.com/channel/UCytcDxx8h5YIl08-ndFkdwg"
          target="_blank"
          rel="noreferrer"
          aria-label="The African 24 on YouTube"
        >
          <i className="social-icon"><SocialIcon name="youtube" /></i><span>YouTube</span>
        </a>
        <a
          href="https://www.instagram.com/menshealingmiles/"
          target="_blank"
          rel="noreferrer"
          aria-label="Men's Healing Miles on Instagram"
        >
          <i className="social-icon"><SocialIcon name="instagram" /></i><span>Instagram</span>
        </a>
        <a
          href="https://www.tiktok.com/@menshealingmiles"
          target="_blank"
          rel="noreferrer"
          aria-label="Men's Healing Miles on TikTok"
        >
          <i className="social-icon"><SocialIcon name="tiktok" /></i><span>TikTok</span>
        </a>
      </div>
      <a className="brand" href="/" aria-label="The African 24 home">
        <CampaignLogo />
      </a>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>MENU</button>
      <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <a href="/">Home</a>
        <a href="/challenge">Races &amp; Training</a>
        <a href="/get-involved">Get involved</a>
        <a href="/stories">Documentaries</a>
        <a href="/shop">Shop</a>
        <a href="/faq">FAQs</a>
        <a href="/contact">Contact</a>
      </nav>
      <a className="btn small" href="/get-involved">Join the movement</a>
      <a
        className="whatsapp-chat"
        href="https://wa.me/27734130491?text=Hello%20The%20African%2024%20team"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with The African 24 on WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3.2A12.6 12.6 0 0 0 5.3 22.5L3.6 28.8l6.5-1.7A12.6 12.6 0 1 0 16 3.2Zm0 22.9c-2 0-3.9-.6-5.5-1.6l-.4-.2-3.8 1 1-3.7-.3-.4A10.2 10.2 0 1 1 16 26.1Zm5.6-7.7c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.3 8.3 0 0 1-2.5-1.5 9.1 9.1 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.8-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4Z" />
        </svg>
      </a>
      <div className="scroll-progress-track" aria-hidden="true">
        <span
          className="scroll-progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
