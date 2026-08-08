import CampaignLogo from "./CampaignLogo";
import CookieSettings from "./CookieSettings";

export default function CampaignFooter() {
  return (
    <footer>
      <a className="brand" href="/" aria-label="The African 24 home">
        <CampaignLogo />
      </a>
      <p className="footer-statement">Running louder than their silence.</p>
      <div className="footer-contact">
        <span>Contact</span>
        <a href="tel:+27734130491">+27 73 413 0491</a>
        <i aria-hidden="true">|</i>
        <a href="tel:+27797583209">+27 79 758 3209</a>
        <i aria-hidden="true">|</i>
        <a href="mailto:info@menshealingmiles.com">info@menshealingmiles.com</a>
      </div>
      <div className="footer-bottom">
        <small className="footer-copyright">
          <a href="https://menshealingmiles.com">© 2026 Men&apos;s Healing Miles NPC. All rights reserved.</a>
        </small>
        <nav className="footer-legal" aria-label="Legal information">
          <CookieSettings />
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms-and-conditions">Terms &amp; Conditions</a>
        </nav>
      </div>
    </footer>
  );
}
