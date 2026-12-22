import { useEffect, useRef, useState } from "react";
import { html } from "htm/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: "satquery",
    category: "multimodal",
    badge: "Qwen2.5-VL-7B · Remote Sensing",
    title: "Sat-Query AI",
    desc: "Natural-language interaction with satellite imagery integrating Qwen2.5-VL-7B-Instruct and RSCoVLM-7B-2512 for land-cover analysis on BigEarthNet and VRSBench.",
    tags: ["Python", "VLM", "LoRA / QLoRA", "Tesla T4"],
    img: "assets/earth-globe.png",
    repo: "https://github.com/ayushdixit1-av/satquery-ai"
  },
  {
    id: "codeagent",
    category: "agents",
    badge: "LangGraph + Docker",
    title: "Self-Correcting Codebase Agent",
    desc: "Multi-agent Coder + Tester system using AST chunking and ChromaDB retrieval to generate targeted Python patches, Pytest-verified via FastAPI.",
    tags: ["LangGraph", "ChromaDB", "Docker", "FastAPI"],
    img: "assets/neural-network.png",
    repo: "https://github.com/ayushdixit1-av/self-correcting-codebase-agent"
  },
  {
    id: "vetcrack",
    category: "fullstack",
    badge: "200+ Active Users",
    title: "VetCrack",
    desc: "Live EdTech platform for veterinary students with structured exam preparation, responsive React + Node.js modules, and real-time feedback.",
    tags: ["React.js", "Node.js", "REST API", "Production"],
    img: "assets/dot-orb.png",
    repo: "https://github.com/ayushdixit1-av/vetcrack-backend"
  }
];

export default function Scene5Editorial() {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState("all");

  const visibleProjects = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      gsap.from(".ed-statement h2", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ed-statement", start: "top 82%", once: true }
      });

      gsap.from(".ed-stat-col", {
        y: 26,
        opacity: 0,
        stagger: 0.12,
        duration: 0.65,
        scrollTrigger: { trigger: ".ed-stats-grid", start: "top 84%", once: true }
      });

      const statEls = section.querySelectorAll(".ed-stat-num");
      [
        { idx: 0, end: 200, suffix: "+" },
        { idx: 1, end: 7, suffix: "B VLM" },
        { idx: 2, end: 4, suffix: "x" }
      ].forEach(({ idx, end, suffix }) => {
        const el = statEls[idx];
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.25,
          ease: "power2.out",
          scrollTrigger: { trigger: ".ed-stats-grid", start: "top 84%", once: true },
          onUpdate: () => { el.textContent = `${Math.round(obj.val)}${suffix}`; }
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return html`
    <section id="scene-editorial" ref=${sectionRef} className="scene scene-editorial">
      <div className="container-narrow ed-statement">
        <span className="pill-tag-light">SCENE 05 · EDITORIAL STORYTELLING</span>
        <h2>
          Built to turn <span className="muted-ink">research models</span> into deployed, verifiable AI systems.
        </h2>
      </div>

      <div className="container-wide">
        <div className="section-bar-light">
          <div>
            <h3>Projects & Architectures</h3>
          </div>
          <div className="filter-pills-light" role="group" aria-label="Filter projects">
            ${[
              ["all", "All"],
              ["multimodal", "Multimodal & VLM"],
              ["agents", "AI Agents"],
              ["fullstack", "Full-Stack"]
            ].map(([key, label]) => html`
              <button
                key=${key}
                type="button"
                className=${`filter-pill-light ${filter === key ? "active" : ""}`}
                onClick=${() => setFilter(key)}
              >
                ${label}
              </button>
            `)}
          </div>
        </div>

        <div className="ed-projects-grid">
          ${visibleProjects.map((p) => html`
            <article key=${p.id} className="ed-project-card">
              <div className="ed-thumb-box">
                <img src=${p.img} alt=${p.title} />
              </div>
              <div className="ed-card-head">
                <span className="pill-tag-light">${p.badge}</span>
              </div>
              <h4>${p.title}</h4>
              <p>${p.desc}</p>
              <div className="ed-tags">
                ${p.tags.map((t) => html`<span key=${t}>${t}</span>`)}
              </div>
              <a href=${p.repo} target="_blank" rel="noopener noreferrer" className="pill-md-light">
                <span>View on GitHub</span>
                <span className="arrow-circle-dark">→</span>
              </a>
            </article>
          `)}
        </div>
      </div>

      <div className="ed-stats-strip">
        <div className="ed-stats-grid">
          <div className="ed-stat-col">
            <span className="pill-tag-light">Live Traction</span>
            <div className="ed-stat-num">200+</div>
            <p>Active veterinary students on VetCrack</p>
          </div>
          <div className="ed-stat-col">
            <span className="pill-tag-light">Model Scale</span>
            <div className="ed-stat-num">7B VLM</div>
            <p>LoRA/QLoRA fine-tuned on NVIDIA Tesla T4</p>
          </div>
          <div className="ed-stat-col">
            <span className="pill-tag-light">Recognition</span>
            <div className="ed-stat-num">4x</div>
            <p>ProTech 1st, ICNGTSE '25, SIH 2nd & IITK Finalist</p>
          </div>
        </div>
      </div>
    </section>
  `;
}
