import { useEffect, useRef, useState } from "react";
import { html } from "htm/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "./components/Navbar.js";
import Scene1Hero from "./components/Scene1Hero.js";
import Scene2Shivani from "./components/Scene2Shivani.js";
import Scene3SatQuery from "./components/Scene3SatQuery.js";
import Scene4CodeAgent from "./components/Scene4CodeAgent.js";
import Scene5Editorial from "./components/Scene5Editorial.js";
import Scene6AboutContact from "./components/Scene6AboutContact.js";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isLightHeader, setIsLightHeader] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis = null;
    let tickFn = null;

    if (!reducedMotion) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tickFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickFn);
      gsap.ticker.lagSmoothing(0);
    }

    // Scrubbed scroll progress bar
    gsap.to("#scrollProgress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2
      }
    });

    // Adaptive header theme polarity when entering/leaving Scene 5 Editorial (light zone)
    const lightTrigger = ScrollTrigger.create({
      trigger: "#scene-editorial",
      start: "top 60px",
      end: "bottom 60px",
      onEnter: () => setIsLightHeader(true),
      onLeave: () => setIsLightHeader(false),
      onEnterBack: () => setIsLightHeader(true),
      onLeaveBack: () => setIsLightHeader(false)
    });

    return () => {
      lightTrigger.kill();
      if (tickFn) gsap.ticker.remove(tickFn);
      if (lenis) lenis.destroy();
    };
  }, []);

  const handleNavigate = (selector) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(selector, { duration: 1.1 });
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return html`
    <div className="app-shell">
      <div id="scrollProgress" className="scroll-progress" aria-hidden="true" />
      <${Navbar} isLight=${isLightHeader} onNavigate=${handleNavigate} />
      <main>
        <${Scene1Hero} onExplore=${handleNavigate} />
        <${Scene2Shivani} />
        <${Scene3SatQuery} />
        <${Scene4CodeAgent} />
        <${Scene5Editorial} />
        <${Scene6AboutContact} />
      </main>
    </div>
  `;
}
