import { useEffect, useRef } from "react";
import { html } from "htm/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Scene4CodeAgent() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      // Flowing particle pulses along agent connectors
      gsap.to(".agent-pulse-dot", {
        x: 78,
        opacity: 0.2,
        duration: 1.1,
        stagger: 0.25,
        repeat: -1,
        ease: "power1.inOut"
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1400",
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      tl.from(".codeagent-header", { y: 36, opacity: 0, duration: 0.7 })
        .from(".agent-node-card", { y: 38, opacity: 0, scale: 0.94, stagger: 0.2, duration: 0.75 }, 0.15)
        .from(".docker-log-line", { x: -18, opacity: 0, stagger: 0.16, duration: 0.6 }, 0.55);
    }, section);

    return () => ctx.revert();
  }, []);

  return html`
    <section id="scene-codeagent" ref=${sectionRef} className="scene scene-codeagent">
      <div className="scene-inner">
        <div className="codeagent-header">
          <span className="pill-tag-teal">SCENE 04 · LANGGRAPH MULTI-AGENT · DOCKER SANDBOX</span>
          <h2>Self-Correcting Codebase Agent</h2>
          <p className="scene-lead">
            Automated Python bug-repair orchestrating AST code chunking, ChromaDB retrieval, a LangGraph <strong>Coder + Tester</strong> loop, and isolated Docker + Pytest verification via FastAPI.
          </p>
        </div>

        <div className="agent-flow-track">
          <article className="glass-panel agent-node-card">
            <div className="panel-chrome">
              <span className="dots"><i /><i /><i /></span>
              <span className="panel-label">01 · AST + CHROMADB</span>
            </div>
            <h4>Semantic Chunk Retrieval</h4>
            <p className="node-sub">Parses repository AST symbols and retrieves relevant context vectors via ChromaDB.</p>
            <div className="ast-chips"><span>def verify_patch()</span><span>class GraphState</span></div>
          </article>

          <div className="agent-connector" aria-hidden="true">
            <span className="connector-line" />
            <span className="agent-pulse-dot" />
          </div>

          <article className="glass-panel agent-node-card">
            <div className="panel-chrome">
              <span className="dots"><i /><i /><i /></span>
              <span className="panel-label">02 · CODER AGENT</span>
            </div>
            <h4>Targeted Patch Synth</h4>
            <p className="node-sub">Generates minimal unified diffs and routes them into an isolated Docker container.</p>
            <div className="code-diff-mini">
              <span className="diff-del">- return ctx.get(id)</span>
              <span className="diff-add">+ return ctx.get(id, default=None)</span>
            </div>
          </article>

          <div className="agent-connector" aria-hidden="true">
            <span className="connector-line" />
            <span className="agent-pulse-dot" />
          </div>

          <article className="glass-panel agent-node-card">
            <div className="panel-chrome">
              <span className="dots"><i /><i /><i /></span>
              <span className="panel-label">03 · TESTER & DOCKER</span>
            </div>
            <h4>Pytest Verification</h4>
            <div className="docker-logs">
              <div className="docker-log-line ok">✓ pytest tests/test_agent.py — 14 passed</div>
              <div className="docker-log-line ok">✓ pass@1 benchmark logged via FastAPI</div>
              <div className="docker-log-line">Latency: 1.42s · Sandbox clean</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}
