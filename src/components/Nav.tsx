"use client";
import { useState, useEffect } from "react";

const LINKS = ["About", "Experience", "Projects", "Skills", "Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 55);
      const sections = LINKS.map((l) => document.getElementById(l.toLowerCase())).filter(Boolean) as HTMLElement[];
      let current = "";
      for (const sec of sections) {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
          height: 68, display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "0 60px",
          background: scrolled ? "rgba(3,7,18,.92)" : "transparent",
          backdropFilter: scrolled ? "blur(28px) saturate(1.4)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(28px) saturate(1.4)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,.06)" : "none",
          transition: "all .4s",
        }}
      >
        <a href="#" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.5rem", background: "linear-gradient(135deg,#00ffa3,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", textDecoration: "none", letterSpacing: "-.02em" }}>S.</a>

        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {LINKS.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className={`nav-link${active === l.toLowerCase() ? " active" : ""}`}>{l}</a>
          ))}
          <a href="#contact"
            style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".72rem", letterSpacing: ".1em", textTransform: "uppercase", padding: "8px 20px", borderRadius: 30, border: "1px solid rgba(0,255,163,.45)", color: "#00ffa3", background: "rgba(0,255,163,.06)", textDecoration: "none", transition: "all .25s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,255,163,.15)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 20px rgba(0,255,163,.2)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,255,163,.06)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none"; }}>
            Hire Me
          </a>
        </div>

        <div className={`hamburger${open ? " open" : ""}`} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span /><span /><span />
        </div>
      </nav>

      <div style={{ position: "fixed", top: 68, left: 0, right: 0, zIndex: 490, background: "rgba(3,7,18,.98)", backdropFilter: "blur(28px)", WebkitBackdropFilter: "blur(28px)", borderBottom: "1px solid rgba(255,255,255,.06)", transform: open ? "translateY(0)" : "translateY(-110%)", transition: "transform .4s cubic-bezier(.16,1,.3,1)", padding: "20px 28px 28px" }}>
        {LINKS.map((l, i) => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
            style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", color: active === l.toLowerCase() ? "#00ffa3" : "#94a3b8", textDecoration: "none", fontSize: ".88rem", fontFamily: "'Inter',sans-serif", fontWeight: 500, letterSpacing: ".06em", textTransform: "uppercase", borderBottom: "1px solid rgba(255,255,255,.05)", transition: "color .2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#00ffa3")}
            onMouseLeave={(e) => (e.currentTarget.style.color = active === l.toLowerCase() ? "#00ffa3" : "#94a3b8")}>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: ".6rem", color: "#00ffa3", opacity: .5 }}>0{i + 1}</span>
            {l}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)} style={{ display: "inline-flex", marginTop: 20, fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".78rem", letterSpacing: ".1em", textTransform: "uppercase", padding: "10px 28px", borderRadius: 30, border: "1px solid rgba(0,255,163,.45)", color: "#00ffa3", background: "rgba(0,255,163,.08)", textDecoration: "none" }}>
          Hire Me
        </a>
      </div>
    </>
  );
}
