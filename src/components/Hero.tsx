"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTyping } from "./hooks";
import { downloadResume } from "./utils";
import { PHRASES } from "./data";
import ImageViewer360 from "./ImageViewer360";

function ParticlesBG() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const ctx = c.getContext("2d")!;
    let W = c.width, H = c.height;
    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22,
      r: Math.random() * 1.1 + .3,
    }));
    let raf: number;
    const draw = () => {
      W = c.width; H = c.height;
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,255,163,0.28)"; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(0,255,163,${.07 * (1 - d / 100)})`; ctx.lineWidth = .5; ctx.stroke();
          }
        }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }} />;
}

export default function Hero() {
  const typed = useTyping(PHRASES);
  const [dlRipple, setDlRipple] = useState(false);

  const handleDownload = () => {
    setDlRipple(true);
    setTimeout(() => setDlRipple(false), 800);
    downloadResume();
  };

  const fadeUp = { hidden: { opacity: 0, y: 22 }, show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.18, duration: 0.7, ease: [0.16, 1, 0.3, 1] } }) };

  return (
    <section
      id="hero"
      className="hero-section"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", background: "#030712", padding: "120px 60px 60px" }}
    >
      <ParticlesBG />
      {/* Grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,255,163,.022) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,163,.022) 1px,transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none", zIndex: 0 }} />
      {/* Orbs */}
      <div style={{ position: "absolute", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,255,163,.07),transparent 65%)", top: -260, right: -160, pointerEvents: "none", zIndex: 0, animation: "floatA 14s ease-in-out infinite" }} />
      <div style={{ position: "absolute", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle,rgba(56,189,248,.06),transparent 65%)", bottom: -80, left: "14%", pointerEvents: "none", zIndex: 0, animation: "floatB 16s ease-in-out infinite" }} />

      <div
        className="hero-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 64, alignItems: "center", width: "100%", maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2 }}
      >
        {/* LEFT */}
        <div>
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="show"
            style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "7px 16px", borderRadius: 40, border: "1px solid rgba(0,255,163,.25)", background: "rgba(0,255,163,.06)", marginBottom: 28 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ffa3", animation: "pulseGlow 2s ease-in-out infinite" }} />
            <span style={{ fontSize: ".68rem", color: "#00ffa3", letterSpacing: ".18em", textTransform: "uppercase", fontWeight: 600, fontFamily: "'Syne',sans-serif" }}>Available for opportunities</span>
          </motion.div>

          <motion.h1
            custom={1} variants={fadeUp} initial="hidden" animate="show"
            className="hero-name"
            style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(3.2rem,8.5vw,7.8rem)", lineHeight: .88, letterSpacing: "-.04em", marginBottom: 22 }}
          >
            <span style={{ background: "linear-gradient(135deg,#fff 0%,#00ffa3 28%,#38bdf8 58%,#a78bfa 85%,#f472b6 100%)", backgroundSize: "300%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", animation: "gradFlow 7s ease infinite" }}>
              Sandeep
            </span>
          </motion.h1>

          <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show"
            style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontStyle: "italic", fontSize: "clamp(1rem,2vw,1.38rem)", color: "#64748b", marginBottom: 18 }}>
            Full Stack Developer · MERN · AI Integration
          </motion.p>

          <motion.div custom={3} variants={fadeUp} initial="hidden" animate="show"
            style={{ height: 28, marginBottom: 46 }}>
            <span style={{ color: "#00ffa3", marginRight: 8, fontFamily: "'JetBrains Mono',monospace", fontSize: ".85rem" }}>→</span>
            <span style={{ color: "#38bdf8", fontFamily: "'JetBrains Mono',monospace", fontSize: ".85rem" }}>{typed}</span>
            <span style={{ display: "inline-block", width: 2, height: "1em", background: "#38bdf8", marginLeft: 2, verticalAlign: "text-bottom", animation: "blink .85s step-end infinite" }} />
          </motion.div>

          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show"
            className="hero-ctas" style={{ display: "flex", gap: 13, flexWrap: "wrap" }}>
            <a href="#projects" className="btn-primary">View Projects</a>
            <button
              onClick={handleDownload}
              className="btn-ghost"
              style={{ position: "relative", overflow: "hidden" }}
            >
              {dlRipple && (
                <span style={{ position: "absolute", top: "50%", left: "50%", width: 8, height: 8, borderRadius: "50%", background: "rgba(0,255,163,.45)", animation: "rippleOut .7s ease-out forwards" }} />
              )}
              ⬇ Download Resume
            </button>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-icon"><GH /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn-icon"><LI /></a>
          </motion.div>

          <motion.div custom={5} variants={fadeUp} initial="hidden" animate="show"
            style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 52 }}>
            <div style={{ width: 44, height: 1, background: "rgba(71,85,105,.5)", overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, background: "#00ffa3", animation: "shimmerBtn 2.5s ease-in-out infinite" }} />
            </div>
            <span style={{ fontSize: ".62rem", color: "#334155", letterSpacing: ".1em" }}>scroll to explore</span>
          </motion.div>
        </div>

        {/* RIGHT — 360 Viewer */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: .8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", justifyContent: "center" }}
        >
          <ImageViewer360 />
        </motion.div>
      </div>
    </section>
  );
}

function GH() { return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>; }
function LI() { return <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>; }
