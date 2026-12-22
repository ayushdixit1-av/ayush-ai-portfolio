import { useState } from "react";
import { html } from "htm/react";

export default function Navbar({ isLight, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (e, target) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(target);
  };

  return html`
    <header id="siteHeader" className=${`site-header ${isLight ? "is-light" : "is-dark"}`}>
      <div className="header-left">
        <a
          href="#scene-hero"
          onClick=${(e) => handleLink(e, "#scene-hero")}
          className="nav-pill nav-icon-pill"
          aria-label="Home"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="2.5" />
            <path d="M12 3v6.5M4.2 16.5l5.6-3.2M19.8 16.5l-5.6-3.2" />
          </svg>
        </a>
        <button
          id="menuToggleBtn"
          className="nav-pill nav-menu-pill"
          type="button"
          aria-expanded=${menuOpen}
          aria-controls="menuOverlay"
          onClick=${() => setMenuOpen((v) => !v)}
        >
          <span className="menu-bars" aria-hidden="true">=</span>
          <span id="menuToggleLabel">${menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      <div className="header-right">
        <span className="header-note">* B.Tech CSE '27 · IIT Kanpur Research Associate</span>
        <a
          href="#scene-contact"
          onClick=${(e) => handleLink(e, "#scene-contact")}
          className="nav-pill nav-cta-pill"
        >
          Contact Me
        </a>
      </div>

      ${menuOpen && html`
        <div id="menuOverlay" className="menu-dropdown" role="menu">
          <a href="#scene-hero" onClick=${(e) => handleLink(e, "#scene-hero")} className="menu-row" role="menuitem">01 · Cinematic Hero</a>
          <a href="#scene-shivani" onClick=${(e) => handleLink(e, "#scene-shivani")} className="menu-row" role="menuitem">02 · Shivani AI (IITK)</a>
          <a href="#scene-satquery" onClick=${(e) => handleLink(e, "#scene-satquery")} className="menu-row" role="menuitem">03 · SatQuery AI (3D Earth)</a>
          <a href="#scene-codeagent" onClick=${(e) => handleLink(e, "#scene-codeagent")} className="menu-row" role="menuitem">04 · Codebase Agent</a>
          <a href="#scene-editorial" onClick=${(e) => handleLink(e, "#scene-editorial")} className="menu-row" role="menuitem">05 · Projects & Impact</a>
          <a href="#scene-contact" onClick=${(e) => handleLink(e, "#scene-contact")} className="menu-row" role="menuitem">06 · About & Contact</a>
          <div className="menu-footer-links">
            <a href="https://github.com/ayushdixit1-av" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/ayushdixit" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:ayushdixitvsecpanki@gmail.com">Email</a>
          </div>
        </div>
      `}
    </header>
  `;
}
