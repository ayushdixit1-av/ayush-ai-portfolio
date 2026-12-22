import { useEffect, useRef } from "react";
import { html } from "htm/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

export default function Scene3SatQuery() {
  const sectionRef = useRef(null);
  const canvasHostRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const host = canvasHostRef.current;
    if (!section || !host) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = host.clientWidth || 500;
    const height = host.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 4.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    host.appendChild(renderer.domElement);

    const texCanvas = document.createElement("canvas");
    texCanvas.width = 512;
    texCanvas.height = 256;
    const tctx = texCanvas.getContext("2d");
    tctx.fillStyle = "#082032";
    tctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 65; i++) {
      const x = (Math.sin(i * 1.9) * 0.5 + 0.5) * 512;
      const y = (Math.cos(i * 1.3) * 0.4 + 0.5) * 256;
      const r = 14 + (i % 5) * 10;
      tctx.fillStyle = i % 3 === 0 ? "#1f5e48" : "#154438";
      tctx.beginPath();
      tctx.arc(x, y, r, 0, Math.PI * 2);
      tctx.fill();
    }
    const earthTex = new THREE.CanvasTexture(texCanvas);

    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1.22, 40, 40),
      new THREE.MeshPhongMaterial({
        map: earthTex,
        emissive: new THREE.Color("#042636"),
        specular: new THREE.Color("#22d3ee"),
        shininess: 22
      })
    );
    scene.add(earth);

    const atmos = new THREE.Mesh(
      new THREE.SphereGeometry(1.28, 26, 26),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.14 })
    );
    scene.add(atmos);

    const orbit = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.008, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.55 })
    );
    orbit.rotation.x = Math.PI * 0.36;
    orbit.rotation.y = 0.3;
    scene.add(orbit);

    const starCount = 220;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) starPos[i] = (Math.random() - 0.5) * 12;
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.03, transparent: true, opacity: 0.7 })));

    const keyLight = new THREE.DirectionalLight(0x67e8f9, 2.2);
    keyLight.position.set(4, 2, 4);
    scene.add(keyLight);
    scene.add(new THREE.AmbientLight(0x164e63, 1.4));

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 500;
      const h = host.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const renderLoop = () => {
      if (!reducedMotion) {
        earth.rotation.y += 0.0028;
        atmos.rotation.y -= 0.0014;
        orbit.rotation.z += 0.003;
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    const ctx = gsap.context(() => {
      if (reducedMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1450",
          scrub: 1,
          pin: true,
          anticipatePin: 1
        }
      });

      tl.to(camera.position, { z: 3.1, y: -0.08, duration: 1.5, ease: "power2.inOut" }, 0)
        .to(earth.rotation, { y: "+=2.1", duration: 1.5 }, 0)
        .from(".satquery-header", { y: 34, opacity: 0, duration: 0.7 }, 0)
        .from(".satquery-card", { y: 40, opacity: 0, stagger: 0.2, duration: 0.8 }, 0.2);
    }, section);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      ctx.revert();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return html`
    <section id="scene-satquery" ref=${sectionRef} className="scene scene-satquery">
      <div className="scene-inner">
        <div className="satquery-header">
          <span className="pill-tag-teal">SCENE 03 · MULTIMODAL VLM · THREE.JS 3D EARTH</span>
          <h2>SatQuery AI — Satellite Intelligence</h2>
          <p className="scene-lead">
            Natural-language querying over high-resolution satellite imagery combining <strong>Qwen2.5-VL-7B-Instruct</strong> and <strong>RSCoVLM-7B-2512</strong> fine-tuned with LoRA/QLoRA on NVIDIA Tesla T4.
          </p>
        </div>

        <div className="satquery-grid">
          <div className="satquery-three-wrap">
            <div ref=${canvasHostRef} className="three-earth-host" aria-label="Interactive 3D Earth" />
            <div className="nl-query-bar glass-panel">
              <span className="dot-cyan" />
              <code>“Detect urban sprawl & NDVI vegetation loss in sector B4”</code>
            </div>
          </div>

          <div className="satquery-panels">
            <article className="glass-panel satquery-card">
              <div className="panel-chrome">
                <span className="dots"><i /><i /><i /></span>
                <span className="panel-label">LAND-COVER CLASSIFICATION</span>
              </div>
              <div className="landcover-bars">
                <div><span>Urban Built-up</span><strong>38.4%</strong></div>
                <div className="bar-track"><i style=${{ width: "38%" }} /></div>
                <div><span>Vegetation / Cropland</span><strong>44.2%</strong></div>
                <div className="bar-track"><i className="green" style=${{ width: "44%" }} /></div>
                <div><span>Water Bodies</span><strong>17.4%</strong></div>
                <div className="bar-track"><i className="blue" style=${{ width: "17%" }} /></div>
              </div>
            </article>

            <article className="glass-panel satquery-card">
              <div className="panel-chrome">
                <span className="dots"><i /><i /><i /></span>
                <span className="panel-label">VLM TRAINING TELEMETRY</span>
              </div>
              <div className="vlm-specs">
                <span>BigEarthNet</span>
                <span>VRSBench</span>
                <span>LoRA / QLoRA</span>
                <span>PyTorch</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
}
