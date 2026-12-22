import { useState } from "react";
import { html } from "htm/react";

const FAQ_ITEMS = [
  {
    q: "Machine Learning, Deep Learning & LLMs",
    a: "Python, PyTorch, TensorFlow, Scikit-learn, Transformers, NLP, Computer Vision, Multimodal AI, LLMs, RAG, LangChain, LangGraph, Hugging Face, Prompt Engineering, LoRA, QLoRA, FAISS, ChromaDB, AI Agents."
  },
  {
    q: "Full-Stack, Cloud & DevOps Infrastructure",
    a: "FastAPI, Flask, React.js, Node.js, Express.js, Java, C++, JavaScript, TypeScript, SQL, C#, MongoDB, PostgreSQL, MySQL, SQLite, Redis, Docker, Linux, AWS (EC2, S3, Lambda), Oracle Cloud (OCI), GitHub Actions, CI/CD."
  },
  {
    q: "Hackathons & Research Publications",
    a: "1st Position — ProTech Hackathon (1st year B.Tech) · Poster Presentation — ICNGTSE 2025 · 2nd Position — Smart India Hackathon (SIH) Internal Round · Finalist — Policy Hackathon, IIT Kanpur."
  },
  {
    q: "Certifications (Google & Udemy)",
    a: "Machine Learning Crash Course: Fairness (Google for Developers, Aug 2025) · Python for Data Science & ML Bootcamp (Udemy, Sep 2025) · Python & Django Full Stack Web Bootcamp (Udemy, Sep 2025)."
  }
];

export default function Scene6AboutContact() {
  const [openIdx, setOpenIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    const email = "ayushdixitvsecpanki@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const downloadResumeTxt = () => {
    const summary = [
      "AYUSH DIXIT — AI/ML Engineer | Generative AI | Multimodal AI",
      "Email: ayushdixitvsecpanki@gmail.com | Phone: +91 9555676762",
      "Education: B.Tech CSE '27 — PSIT Kanpur (67%)",
      "Research: Student Research Associate at IIT Kanpur (Shivani AI Hindi Voice RAG & Gaura Pant VR Avatar)",
      "Projects: Sat-Query AI (Qwen2.5-VL-7B & RSCoVLM-7B-2512), Self-Correcting Codebase Agent (LangGraph + Docker + ChromaDB), VetCrack (200+ users)"
    ].join("\n");
    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Ayush_Dixit_AI_Engineer_Summary.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return html`
    <section id="scene-contact" className="scene scene-contact">
      <div className="container-wide contact-spotlight">
        <div className="charcoal-feature-card">
          <div className="charcoal-media">
            <img src="assets/portrait-cutout.png" alt="Ayush Dixit" className="charcoal-img" />
          </div>
          <div className="charcoal-body">
            <span className="pill-tag-teal">SCENE 06 · ABOUT & CONTACT</span>
            <h3>Indian Institute of Technology, Kanpur</h3>
            <div className="meta-rows">
              <div className="meta-row"><span>Role</span><strong>Student Research Associate</strong></div>
              <div className="meta-row"><span>Voice Pipeline</span><strong>Semantic RAG + Hindi Speech Synthesis</strong></div>
              <div className="meta-row"><span>VR Avatar</span><strong>Gaura Pant @ Shivani Centre, IITK</strong></div>
              <div className="meta-row"><span>Education</span><strong>B.Tech CSE '27 — PSIT Kanpur (67%)</strong></div>
            </div>
            <div className="contact-btn-row">
              <button type="button" className="pill-lg-teal" onClick=${copyEmail}>
                <span>${copied ? "Copied Email!" : "Copy Email"}</span>
                <span className="arrow-circle">→</span>
              </button>
              <button type="button" className="pill-lg-outline" onClick=${downloadResumeTxt}>
                <span>Download Resume</span>
                <span className="arrow-circle">↓</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-wide faq-block">
        <div className="faq-layout">
          <div className="faq-left">
            <span className="pill-tag-teal">Capabilities</span>
            <h3>Skills, Stack & Credentials.</h3>
            <p className="muted-slate">Click any row to inspect tools, certifications, and hackathon milestones.</p>
          </div>
          <div className="faq-list">
            ${FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return html`
                <div key=${item.q} className=${`faq-item ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick=${() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>${item.q}</span>
                    <span className="faq-circle">${isOpen ? "×" : "+"}</span>
                  </button>
                  <div className="faq-panel">${item.a}</div>
                </div>
              `;
            })}
          </div>
        </div>
      </div>

      <footer className="dark-footer">
        <div className="footer-bottom">
          <span>© 2026 Ayush Dixit · B.Tech CSE '27 · Kanpur, India</span>
          <div className="footer-links-inline">
            <a href="https://github.com/ayushdixit1-av" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/ayushdixit" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:ayushdixitvsecpanki@gmail.com">ayushdixitvsecpanki@gmail.com</a>
          </div>
        </div>
      </footer>
    </section>
  `;
}
