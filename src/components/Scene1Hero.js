import { useEffect, useRef } from "react";
import { html } from "htm/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Scene1Hero({ onExplore }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".hero-fullbleed-portrait", { scale: 1.06, opacity: 0, duration: 1.0 })
        .from(".hero-overlay-card", { y: 24, opacity: 0, scale: 0.94, stagger: 0.1, duration: 0.7 }, "-=0.65")
        .from(".hero-typo-stage-1", { y: 28, opacity: 0, duration: 0.75 }, "-=0.55");

      // Pinned 3-stage portrait + multi-font typography transition
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1600",
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      // Stage 1 -> Stage 2 (Studio -> Rim-Lit + Playfair -> Syne)
      scrollTl
        .to(".hero-overlay-left", { x: -70, opacity: 0.25, duration: 0.6 }, 0)
        .to(".hero-overlay-right", { x: 70, opacity: 0.25, duration: 0.6 }, 0)
        .to(".hero-typo-stage-1", { y: -26, opacity: 0, duration: 0.35 }, 0.15)
        .to(".hero-stage-2", { opacity: 1, duration: 0.5, ease: "power2.inOut" }, 0.15)
        .fromTo(
          ".hero-typo-stage-2",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
          0.3
        )
        // Stage 2 -> Stage 3 (Rim-Lit -> Halftone + Syne -> JetBrains Mono)
        .to(".hero-overlay-left", { x: -130, opacity: 0, duration: 0.5 }, 0.75)
        .to(".hero-overlay-right", { x: 130, opacity: 0, duration: 0.5 }, 0.75)
        .to(".hero-typo-stage-2", { y: -26, opacity: 0, duration: 0.35 }, 0.8)
        .fromTo(
          ".hero-stage-3",
          { opacity: 0, clipPath: "circle(0% at 50% 42%)" },
          { opacity: 1, clipPath: "circle(90% at 50% 42%)", duration: 0.65, ease: "power2.inOut" },
          0.75
        )
        .fromTo(
          ".hero-typo-stage-3",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
          0.95
        )
        .to(".hero-fullbleed-portrait", { scale: 1.15, y: -12, duration: 1.4, ease: "power2.inOut" }, 0);
    }, section);

    let rafId = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;

    const onMove = (e) => {
      const rect = stage.getBoundingClientRect();
      targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const cards = stage.querySelectorAll(".hero-overlay-card");
    const tick = () => {
      if (!reducedMotion) {
        pointerX += (targetX - pointerX) * 0.08;
        pointerY += (targetY - pointerY) * 0.08;
        cards.forEach((card) => {
          const depth = Number(card.dataset.depth || 20);
          const rx = Number(card.dataset.rx || 0);
          const ry = Number(card.dataset.ry || 0);
          const rz = Number(card.dataset.rz || 0);
          const mx = (pointerX - 0.5) * depth;
          const my = (pointerY - 0.5) * depth;
          card.style.transform = `translate3d(${mx}px, ${my}px, 30px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
        });
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, []);

  return html`
    <section id="scene-hero" ref=${sectionRef} className="scene scene-hero-fullbleed">
      <div className="hero-fullbleed-portrait" aria-hidden="true">
        <img src="assets/hero-stage-1.jpg" alt="Ayush Dixit" className="hero-fb-img hero-stage-1" />
        <img src="assets/hero-stage-2.jpg" alt="" className="hero-fb-img hero-stage-2" />
        <img src="assets/hero-stage-3.jpg" alt="" className="hero-fb-img hero-stage-3" />
        <div className="hero-fb-vignette" />
      </div>

      <div ref=${stageRef} className="hero-overlay-stage">
        <article className="glass-hud-float hero-overlay-card hero-overlay-left card-pos-1" data-depth="24" data-rx="6" data-ry="22" data-rz="-4">
          <div className="hud-head"><span>SATQUERY AI</span><span className="pos">7B VLM</span></div>
          <div className="hud-metric">Qwen2.5-VL</div>
          <svg viewBox="0 0 140 42" className="hud-spark"><polyline points="0,34 24,28 48,30 74,16 102,20 140,6" fill="none" stroke="#22c55e" strokeWidth="2" /></svg>
        </article>

        <article className="glass-hud-float hero-overlay-card hero-overlay-left card-pos-2" data-depth="32" data-rx="4" data-ry="16" data-rz="-2">
          <div className="hud-head"><span>SHIVANI AI</span><span className="pos">IITK</span></div>
          <div className="hud-metric">नमस्कार, मैं शिवानी हूँ</div>
          <div className="hud-sub-sm">Hindi Voice RAG + VR</div>
        </article>

        <article className="glass-hud-float hero-overlay-card hero-overlay-left card-pos-3" data-depth="18" data-rx="2" data-ry="12" data-rz="2">
          <div className="hud-head"><span>VETCRACK</span><span className="pos">LIVE</span></div>
          <div className="hud-metric">200+ Users</div>
          <svg viewBox="0 0 140 36" className="hud-spark"><polyline points="0,30 30,24 62,22 95,12 140,4" fill="none" stroke="#22d3ee" strokeWidth="2" /></svg>
        </article>

        <article className="glass-hud-float hero-overlay-card hero-overlay-right card-pos-4" data-depth="28" data-rx="-4" data-ry="-18" data-rz="3">
          <div className="hud-head"><span>CODEBASE AGENT</span><span className="pos">PASS@1</span></div>
          <div className="hud-metric">LangGraph + Docker</div>
          <div className="hud-sub-sm">AST · ChromaDB · Pytest</div>
        </article>

        <article className="glass-hud-float hero-overlay-card hero-overlay-right card-pos-5" data-depth="20" data-rx="-5" data-ry="-22" data-rz="-3">
          <div className="hud-head"><span>NEURAL RAG</span><span className="pos">T4 GPU</span></div>
          <div className="hud-metric">LoRA / QLoRA</div>
          <div className="hud-sub-sm">BigEarthNet · VRSBench</div>
        </article>
      </div>

      <!-- 3-Stage Morphing Typography Synced to Portrait Transitions -->
      <div className="hero-bottom-title">
        <div className="hero-typo-stack">
          <div className="hero-typo-layer hero-typo-stage-1">
            <h1 className="typo-serif">Ayush Dixit</h1>
            <p className="typo-role-serif">Machine Learning Engineer</p>
          </div>

          <div className="hero-typo-layer hero-typo-stage-2" aria-hidden="true">
            <div className="typo-syne">AYUSH DIXIT</div>
            <p className="typo-role-syne">Machine Learning Engineer · Generative & Multimodal AI</p>
          </div>

          <div className="hero-typo-layer hero-typo-stage-3" aria-hidden="true">
            <div className="typo-mono">AYUSH_DIXIT</div>
            <p className="typo-role-mono">// MACHINE LEARNING ENGINEER · HALFTONE MATRIX</p>
          </div>
        </div>

        <button type="button" className="pill-launch-dark" onClick=${() => onExplore?.("#scene-shivani")}>
          <span>Explore</span>
          <span className="arrow-circle">→</span>
        </button>
      </div>
    </section>
  `;
}
