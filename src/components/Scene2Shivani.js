import { useEffect, useRef } from "react";
import { html } from "htm/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Scene2Shivani() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      gsap.to(".shivani-wave-bar", {
        scaleY: () => gsap.utils.random(0.28, 1.35),
        duration: 0.36,
        stagger: { each: 0.04, repeat: -1, yoyo: true },
        ease: "sine.inOut"
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1350",
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      tl.from(".shivani-header", { y: 40, opacity: 0, duration: 0.7 })
        .from(".shivani-avatar-frame", { scale: 1.3, opacity: 0.25, duration: 1 }, 0)
        .from(".shivani-scan-ring", { scale: 0.6, opacity: 0, rotate: -45, duration: 0.9 }, 0.2)
        .from(".shivani-hud-panel", { x: 60, opacity: 0, stagger: 0.22, duration: 0.8 }, 0.3)
        .to(".shivani-orb", { rotation: 140, scale: 1.15, duration: 1.4 }, 0);
    }, section);

    return () => ctx.revert();
  }, []);

  return html`
    <section id="scene-shivani" ref=${sectionRef} className="scene scene-shivani">
      <img src="assets/bg-grid.png" alt="" className="scene-bg-grid" aria-hidden="true" />

      <div className="scene-inner">
        <div className="shivani-header">
          <span className="pill-tag-teal">SCENE 02 · IIT KANPUR RESEARCH · VOICE & VR HCI</span>
          <h2>Shivani AI & Digital Avatar</h2>
          <p className="scene-lead">
            Unified real-time inference pipeline combining semantic RAG retrieval, conversational AI, Hindi speech synthesis, and an immersive VR digital avatar of Gaura Pant at Shivani Centre, IIT Kanpur.
          </p>
        </div>

        <div className="shivani-stage">
          <div className="shivani-avatar-frame glass-panel">
            <img src="assets/dot-orb.png" alt="" className="shivani-orb" aria-hidden="true" />
            <div className="shivani-scan-ring" aria-hidden="true" />
            <img
              src="assets/portrait-cutout.png"
              alt="Digital Human & Research Avatar"
              className="shivani-portrait-holo"
            />
            <div className="shivani-vr-badge">
              <span className="dot-green" />
              <span>VR DIGITAL HUMAN · SHIVANI CENTRE, IITK</span>
            </div>
          </div>

          <div className="shivani-panels-col">
            <article className="glass-panel shivani-hud-panel">
              <div className="panel-chrome">
                <span className="dots"><i /><i /><i /></span>
                <span className="panel-label">HINDI SPEECH GENERATION · LOW LATENCY</span>
              </div>
              <div className="shivani-waveform" aria-hidden="true">
                ${Array.from({ length: 24 }).map((_, idx) => html`<span key=${idx} className="shivani-wave-bar" />`)}
              </div>
              <div className="hindi-bubble">
                “नमस्कार, मैं शिवानी हूँ — आपकी सहायता के लिए तैयार हूँ।”
              </div>
            </article>

            <article className="glass-panel shivani-hud-panel">
              <div className="panel-chrome">
                <span className="dots"><i /><i /><i /></span>
                <span className="panel-label">FACIAL LIP-SYNC & SEMANTIC RAG</span>
              </div>
              <div className="pipeline-pills">
                <span>1. Hindi ASR</span>
                <span>→</span>
                <span>2. Semantic RAG</span>
                <span>→</span>
                <span>3. Neural TTS</span>
                <span>→</span>
                <span>4. VR Lip-Sync</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
}
