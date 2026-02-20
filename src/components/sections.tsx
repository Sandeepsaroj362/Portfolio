"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "./hooks";
import { SKILLS_DATA, PROJECTS_DATA, EXPERIENCE_DATA, LEADERSHIP_DATA } from "./data";

/* ── Shared ── */
function SL({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: ".63rem", color: "#00ffa3", letterSpacing: ".22em", textTransform: "uppercase", marginBottom: 14 }}>
      <div style={{ width: 24, height: 1, background: "#00ffa3" }} />{children}
    </div>
  );
}
function ST({ children }: { children: React.ReactNode }) {
  return <h2 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: "clamp(2rem,4.5vw,3.4rem)", letterSpacing: "-.03em", lineHeight: 1.05, marginBottom: 52 }}>{children}</h2>;
}

/* ═══════════════════ ABOUT ═══════════════════ */
export function About() {
  const r = useRef<HTMLDivElement>(null); const v = useInView(r);
  return (
    <section id="about" style={{ padding: "120px 60px", background: "linear-gradient(180deg,#030712 0%,#060c18 100%)" }}>
      <SL>About</SL><ST>Who I am</ST>
      <div ref={r} className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, maxWidth: 1100, alignItems: "center" }}>
        <motion.div
          initial={{ opacity: 0, x: -42 }} animate={v ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: .75, ease: [.16,1,.3,1] }}>
          {[
            <><span style={{ color: "#00ffa3" }}>Final-year B.Tech student</span> specializing in Full-Stack Web Development with strong experience building scalable MERN applications and RESTful APIs.</>,
            <>Skilled in backend architecture, <span style={{ color: "#38bdf8" }}>authentication systems</span>, database design, and deploying production-ready applications to real users.</>,
            <>Currently exploring <span style={{ color: "#f472b6" }}>AI & NLP integration</span> in web products, semantic search systems, and IoT-based real-time systems.</>,
          ].map((txt, i) => (
            <p key={i} style={{ fontSize: ".95rem", lineHeight: 1.9, color: "#94a3b8", marginBottom: 20 }}>{txt}</p>
          ))}
        </motion.div>

        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {[{ n: "3+", l: "Internships", c: "#00ffa3" }, { n: "MERN", l: "Primary Stack", c: "#38bdf8" }, { n: "AI/ML", l: "Integration", c: "#f472b6" }, { n: "∞", l: "Drive to Build", c: "#a78bfa" }].map((s, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: .86 }} animate={v ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * .1, duration: .65, ease: [.16,1,.3,1] }}
              whileHover={{ y: -6, boxShadow: `0 18px 44px rgba(0,0,0,.6),0 0 30px ${s.c}18` }}
              style={{ padding: "28px 22px", borderRadius: 14, border: `1px solid ${s.c}22`, background: "rgba(255,255,255,.02)", position: "relative", overflow: "hidden", cursor: "default" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: s.c, opacity: .7 }} />
              <div style={{ fontFamily: "Syne,sans-serif", fontSize: "2.3rem", fontWeight: 800, color: s.c, letterSpacing: "-.03em" }}>{s.n}</div>
              <div style={{ fontSize: ".7rem", color: "#475569", marginTop: 4, letterSpacing: ".08em" }}>{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ EXPERIENCE ═══════════════════ */
export function Experience() {
  return (
    <section id="experience" style={{ padding: "120px 60px", background: "#030712" }}>
      <SL>Experience</SL><ST>Where I've worked</ST>
      <div style={{ maxWidth: 720, position: "relative", paddingLeft: 44 }}>
        <div style={{ position: "absolute", left: 8, top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom,#00ffa3,#38bdf8,#f472b6,transparent)" }} />
        {EXPERIENCE_DATA.map((exp, i) => <TLItem key={i} exp={exp} i={i} />)}
      </div>
    </section>
  );
}
function TLItem({ exp, i }: { exp: typeof EXPERIENCE_DATA[0]; i: number }) {
  const r = useRef<HTMLDivElement>(null); const v = useInView(r);
  return (
    <motion.div ref={r} className="tl-item"
      initial={{ opacity: 0, x: -22 }} animate={v ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: i * .18, duration: .7, ease: [.16,1,.3,1] }}
      style={{ marginBottom: 56, position: "relative" }}>
      <div className="tl-dot" style={{ background: exp.color, boxShadow: `0 0 20px ${exp.color}` }} />
      <div style={{ fontSize: ".66rem", color: exp.color, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 8 }}>{exp.date}</div>
      <div style={{ fontFamily: "Syne,sans-serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: 3 }}>{exp.role}</div>
      <div style={{ fontSize: ".77rem", color: exp.color, marginBottom: 14 }}>{exp.org}</div>
      <ul style={{ listStyle: "none" }}>
        {exp.items.map((item, j) => (
          <li key={j} style={{ fontSize: ".82rem", color: "#64748b", padding: "4px 0 4px 18px", position: "relative", lineHeight: 1.65 }}>
            <span style={{ position: "absolute", left: 0, color: exp.color, fontSize: ".75rem" }}>→</span>{item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ═══════════════════ PROJECTS ═══════════════════ */
export function Projects() {
  const [modal, setModal] = useState<typeof PROJECTS_DATA[0] | null>(null);
  return (
    <section id="projects" style={{ padding: "120px 60px", background: "linear-gradient(180deg,#030712,#020509)" }}>
      <SL>Projects</SL><ST>Selected work</ST>
      <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(420px,1fr))", gap: 28 }}>
        {PROJECTS_DATA.map((p, i) => <PCard key={i} p={p} i={i} onOpen={() => setModal(p)} />)}
      </div>
      {modal && <PModal p={modal} onClose={() => setModal(null)} />}
    </section>
  );
}

function PCard({ p, i, onOpen }: { p: typeof PROJECTS_DATA[0]; i: number; onOpen: () => void }) {
  const r = useRef<HTMLDivElement>(null); const v = useInView(r);
  const [rotX, setRotX] = useState(0); const [rotY, setRotY] = useState(0); const [hov, setHov] = useState(false);
  const onMove = (e: React.MouseEvent) => {
    if (!r.current) return;
    const rect = r.current.getBoundingClientRect();
    setRotX(-((e.clientY - rect.top) / rect.height - .5) * 14);
    setRotY(((e.clientX - rect.left) / rect.width - .5) * 14);
  };
  return (
    <motion.div ref={r}
      initial={{ opacity: 0, y: 32 }} animate={v ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * .18, duration: .72, ease: [.16,1,.3,1] }}
      className="project-card"
      style={{ perspective: 900, cursor: "pointer" }}
      onClick={onOpen}
      onMouseEnter={() => setHov(true)} onMouseMove={onMove}
      onMouseLeave={() => { setHov(false); setRotX(0); setRotY(0); }}>
      <div style={{
        transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
        transition: hov ? "transform .12s" : "transform .5s cubic-bezier(.23,1,.32,1)",
        transformStyle: "preserve-3d", background: "#060d1a", borderRadius: 18, overflow: "hidden",
        border: `1px solid ${hov ? p.accent + "44" : "rgba(255,255,255,.06)"}`,
        boxShadow: hov ? `0 32px 80px rgba(0,0,0,.96),0 0 60px ${p.accent}09,inset 0 1px 0 ${p.accent}22` : "0 4px 24px rgba(0,0,0,.6)",
      }}>
        <div style={{ height: 3, background: `linear-gradient(90deg,${p.accent},transparent)`, opacity: hov ? 1 : .35, transition: "opacity .3s" }} />
        {hov && <div style={{ position: "absolute", left: 0, right: 0, height: 60, background: `linear-gradient(to bottom,transparent,${p.accent}07,transparent)`, animation: "scanLine 2s linear infinite", pointerEvents: "none", zIndex: 2 }} />}

        <div style={{ padding: "26px 30px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span style={{ fontFamily: "Syne,sans-serif", fontSize: "4rem", fontWeight: 800, color: hov ? p.accent + "22" : "rgba(255,255,255,.04)", lineHeight: 1, transition: "color .3s" }}>{p.num}</span>
          <div style={{ display: "flex", gap: 8 }}>
            {["gh", "↗"].map((ic, j) => (
              <a key={j} href="https://github.com" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(255,255,255,.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#475569", textDecoration: "none", fontSize: ".8rem", transition: "all .25s" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = p.accent + "77"; e.currentTarget.style.color = p.accent; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,.1)"; e.currentTarget.style.color = "#475569"; }}>
                {ic === "gh" ? <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg> : ic}
              </a>
            ))}
          </div>
        </div>
        <div style={{ padding: "14px 30px 28px" }}>
          <div style={{ fontFamily: "Syne,sans-serif", fontSize: "1.28rem", fontWeight: 700, marginBottom: 10, color: hov ? "#fff" : "#e2e8f0", transition: "color .3s" }}>{p.title}</div>
          <div style={{ fontSize: ".82rem", color: "#64748b", lineHeight: 1.75, marginBottom: 22 }}>{p.desc}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {p.tags.map((t, j) => (
              <span key={j} style={{ fontSize: ".65rem", padding: "4px 11px", borderRadius: 4, background: `${t.c}12`, color: t.c, border: `1px solid ${t.c}28`, letterSpacing: ".07em" }}>{t.n}</span>
            ))}
          </div>
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,.04)", margin: "0 30px" }} />
        <div style={{ padding: "18px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={(e) => { e.stopPropagation(); onOpen(); }}
            style={{ background: "none", border: "none", color: p.accent, fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", gap: 7, transition: "gap .25s", padding: 0 }}
            onMouseEnter={(e) => (e.currentTarget.style.gap = "14px")} onMouseLeave={(e) => (e.currentTarget.style.gap = "7px")}>
            View Case Study →
          </button>
          <span style={{ fontSize: ".65rem", color: "#334155" }}>{p.type}</span>
        </div>
      </div>
    </motion.div>
  );
}

function PModal({ p, onClose }: { p: typeof PROJECTS_DATA[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{ position: "fixed", inset: 0, zIndex: 900, background: "rgba(2,5,10,.97)", backdropFilter: "blur(24px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <motion.div
        initial={{ opacity: 0, scale: .88, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: .35, ease: [.16,1,.3,1] }}
        style={{ background: "#07101e", border: `1px solid ${p.accent}33`, borderRadius: 22, maxWidth: 660, width: "100%", maxHeight: "85vh", overflowY: "auto", padding: "44px 48px", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 18, right: 18, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", color: "#64748b", width: 36, height: 36, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".85rem", transition: "all .2s" }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = p.accent; e.currentTarget.style.color = p.accent; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,.1)"; e.currentTarget.style.color = "#64748b"; }}>✕</button>
        <div style={{ height: 3, background: `linear-gradient(90deg,${p.accent},#38bdf8,transparent)`, marginBottom: 32, borderRadius: 2 }} />
        <h2 style={{ fontFamily: "Syne,sans-serif", fontSize: "1.65rem", fontWeight: 800, marginBottom: 6 }}>{p.title}</h2>
        <div style={{ fontSize: ".7rem", color: p.accent, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 24 }}>{p.type}</div>
        <p style={{ fontSize: ".86rem", color: "#64748b", lineHeight: 1.8, marginBottom: 28 }}>{p.desc}</p>
        <h3 style={{ fontFamily: "Syne,sans-serif", fontSize: ".95rem", fontWeight: 700, marginBottom: 16 }}>Technical Highlights</h3>
        <ul style={{ listStyle: "none", marginBottom: 32 }}>
          {p.points.map((pt, i) => (
            <li key={i} style={{ fontSize: ".84rem", color: "#64748b", padding: "9px 0 9px 20px", position: "relative", borderBottom: "1px solid rgba(255,255,255,.04)" }}>
              <span style={{ position: "absolute", left: 0, color: p.accent }}>→</span>{pt}
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-primary">View on GitHub</a>
          <a href="#" className="btn-ghost">Live Demo ↗</a>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════ SKILLS ═══════════════════ */
export function Skills() {
  return (
    <section id="skills" style={{ padding: "120px 60px", background: "#030712" }}>
      <SL>Skills</SL><ST>Technical toolkit</ST>
      <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(185px,1fr))", gap: 20, maxWidth: 1100 }}>
        {SKILLS_DATA.map((cat, i) => <SkCard key={i} cat={cat} i={i} />)}
      </div>
    </section>
  );
}
function SkCard({ cat, i }: { cat: typeof SKILLS_DATA[0]; i: number }) {
  const r = useRef<HTMLDivElement>(null); const v = useInView(r);
  const [hov, setHov] = useState(false);
  return (
    <motion.div ref={r}
      initial={{ opacity: 0, scale: .86 }} animate={v ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: i * .1, duration: .65, ease: [.16,1,.3,1] }}
      whileHover={{ y: -5 }}
      style={{ padding: "26px 22px", borderRadius: 14, border: `1px solid ${hov ? cat.c1 + "44" : "rgba(255,255,255,.07)"}`, background: hov ? "rgba(255,255,255,.03)" : "rgba(255,255,255,.015)", transition: "border-color .3s,background .3s", cursor: "default" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div style={{ width: 26, height: 3, background: `linear-gradient(90deg,${cat.c1},${cat.c2})`, borderRadius: 2, marginBottom: 18, boxShadow: hov ? `0 0 14px ${cat.c1}` : "none", transition: "box-shadow .3s" }} />
      <div style={{ fontSize: ".63rem", color: cat.c1, letterSpacing: ".16em", textTransform: "uppercase", marginBottom: 18, fontWeight: 600 }}>{cat.cat}</div>
      {cat.items.map((s, j) => (
        <div key={j} style={{ marginBottom: j < cat.items.length - 1 ? 14 : 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
            <span style={{ fontSize: ".78rem", color: "#94a3b8" }}>{s.n}</span>
            <motion.span animate={{ opacity: hov ? 1 : 0 }} style={{ fontSize: ".68rem", color: cat.c1, fontWeight: 600 }}>{s.p}%</motion.span>
          </div>
          <div style={{ height: 4, background: "rgba(255,255,255,.06)", borderRadius: 3, overflow: "hidden" }}>
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: v && hov ? `${s.p}%` : "0%" }}
              transition={{ delay: j * .1, duration: 1.1, ease: [.16,1,.3,1] }}
              style={{ height: "100%", borderRadius: 3, background: `linear-gradient(90deg,${cat.c1},${cat.c2})`, boxShadow: `0 0 10px ${cat.c1}` }}
            />
          </div>
        </div>
      ))}
    </motion.div>
  );
}

/* ═══════════════════ LEADERSHIP ═══════════════════ */
export function Leadership() {
  return (
    <section style={{ padding: "120px 60px", background: "linear-gradient(180deg,#030712,#060c18)" }}>
      <SL>Leadership</SL><ST>Beyond the code</ST>
      <div className="lead-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 820 }}>
        {LEADERSHIP_DATA.map((c, i) => <LCard key={i} c={c} i={i} />)}
      </div>
    </section>
  );
}
function LCard({ c, i }: { c: typeof LEADERSHIP_DATA[0]; i: number }) {
  const r = useRef<HTMLDivElement>(null); const v = useInView(r);
  return (
    <motion.div ref={r}
      initial={{ opacity: 0, y: 28 }} animate={v ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * .18, duration: .7, ease: [.16,1,.3,1] }}
      whileHover={{ y: -5, boxShadow: `0 16px 40px rgba(0,0,0,.6),0 0 30px ${c.color}14` }}
      style={{ padding: 32, borderRadius: 14, border: `1px solid ${c.color}22`, background: "rgba(255,255,255,.02)", position: "relative", overflow: "hidden", cursor: "default" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: c.color, opacity: .8 }} />
      <div style={{ fontSize: "1.9rem", marginBottom: 14 }}>{c.icon}</div>
      <div style={{ fontFamily: "Syne,sans-serif", fontSize: "1.05rem", fontWeight: 700, marginBottom: 6 }}>{c.role}</div>
      <div style={{ fontSize: ".76rem", color: c.color, marginBottom: 14 }}>{c.org}</div>
      <div style={{ fontSize: ".81rem", color: "#64748b", lineHeight: 1.7 }}>{c.desc}</div>
    </motion.div>
  );
}

/* ═══════════════════ CONTACT ═══════════════════ */
const OWNER_EMAIL = "sarojsandeep362@gmail.com";
// Using Formspree — sign up at formspree.io, create a form, paste your endpoint below.
// Until you set it up, the form falls back to a mailto: link so messages still reach you.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID"; // ← replace YOUR_FORM_ID

export function Contact() {
  const r = useRef<HTMLDivElement>(null); const v = useInView(r);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [status, setStatus] = useState<null | "sending" | "sent" | "error">(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const isSending = status === "sending";
  const disabled = !form.name || !form.email || !form.msg;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled) return;
    setStatus("sending");

    // Try Formspree first; if endpoint not configured, fall back to mailto
    if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      // Fallback: open mailto with pre-filled subject & body
      const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.msg}`
      );
      window.open(`mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`, "_blank");
      setStatus("sent");
      setForm({ name: "", email: "", msg: "" });
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.msg }),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", msg: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const addRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || isSending) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((p) => [...p, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((p) => p.filter((rr) => rr.id !== id)), 700);
  };

  return (
    <section id="contact" style={{ padding: "120px 60px", background: "linear-gradient(180deg,#030712,#020509)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,255,163,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,163,.018) 1px,transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,255,163,.05),transparent 65%)", top: -300, right: -200, pointerEvents: "none", animation: "floatA 18s ease-in-out infinite" }} />
      <SL>Contact</SL>

      <div ref={r} className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.08fr", gap: 80, maxWidth: 1100, alignItems: "start" }}>
        {/* Left info */}
        <motion.div
          initial={{ opacity: 0, x: -42 }} animate={v ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: .75, ease: [.16,1,.3,1] }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(2.4rem,4.5vw,3.8rem)", letterSpacing: "-.03em", lineHeight: 1.1, marginBottom: 22 }}>
            Let&apos;s build<br />
            <span style={{ background: "linear-gradient(135deg,#00ffa3,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>something great.</span>
          </h2>
          <p style={{ fontSize: ".92rem", color: "#64748b", lineHeight: 1.85, marginBottom: 40, fontFamily: "'Inter',sans-serif" }}>
            Open to full-time roles, internships, and freelance projects. Fill the form and your message lands directly in my inbox — I respond within 24 hours.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            {[
              { icon: "✉", label: "Email", val: OWNER_EMAIL, href: `mailto:${OWNER_EMAIL}`, c: "#00ffa3" },
              { icon: "in", label: "LinkedIn", val: "/in/sandeep-dev", href: "https://linkedin.com", c: "#38bdf8" },
              { icon: "gh", label: "GitHub", val: "github.com/sandeep", href: "https://github.com", c: "#f472b6" },
              { icon: "☎", label: "Phone", val: "+91 7428511793", href: "tel:+91 7428511793", c: "#a78bfa" },
            ].map((ct) => (
              <motion.a key={ct.label} href={ct.href} whileHover={{ x: 8 }}
                style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", borderRadius: 12, border: "1px solid rgba(255,255,255,.07)", background: "rgba(255,255,255,.02)", textDecoration: "none", transition: "border-color .3s" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = ct.c + "44")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,.07)")}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: `${ct.c}14`, border: `1px solid ${ct.c}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".75rem", color: ct.c, fontWeight: 700, flexShrink: 0, fontFamily: "'Syne',sans-serif" }}>{ct.icon}</div>
                <div>
                  <div style={{ fontSize: ".6rem", color: "#334155", letterSpacing: ".12em", textTransform: "uppercase", fontFamily: "'Inter',sans-serif" }}>{ct.label}</div>
                  <div style={{ fontSize: ".82rem", color: "#94a3b8", fontFamily: "'Inter',sans-serif" }}>{ct.val}</div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Delivery note */}
          <div style={{ marginTop: 28, padding: "12px 16px", borderRadius: 10, background: "rgba(0,255,163,.04)", border: "1px solid rgba(0,255,163,.15)", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: "1rem" }}>📬</span>
            <span style={{ fontSize: ".72rem", color: "#64748b", fontFamily: "'Inter',sans-serif", lineHeight: 1.6 }}>
              Messages go straight to <span style={{ color: "#00ffa3", fontWeight: 600 }}>{OWNER_EMAIL}</span>
            </span>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 42 }} animate={v ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: .18, duration: .75, ease: [.16,1,.3,1] }}>
          <div style={{ background: "linear-gradient(145deg,#060d1a,#07101e)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 22, padding: 40, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg,#00ffa3,#38bdf8,#f472b6)" }} />
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.22rem", fontWeight: 700, marginBottom: 6 }}>Send a Message</div>
            <div style={{ fontSize: ".75rem", color: "#475569", marginBottom: 30, fontFamily: "'Inter',sans-serif" }}>
              Delivered directly to <span style={{ color: "#00ffa3" }}>{OWNER_EMAIL}</span>
            </div>

            {status === "sent" ? (
              <motion.div initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .5, ease: [.16,1,.3,1] }}
                style={{ textAlign: "center", padding: "50px 20px" }}>
                <div style={{ fontSize: "3.5rem", animation: "bounceIn .7s cubic-bezier(.34,1.56,.64,1)" }}>🚀</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.2rem", fontWeight: 800, color: "#00ffa3", marginTop: 14, marginBottom: 8 }}>Message Sent!</div>
                <div style={{ fontSize: ".84rem", color: "#475569", marginBottom: 6, fontFamily: "'Inter',sans-serif" }}>Delivered to {OWNER_EMAIL}</div>
                <div style={{ fontSize: ".78rem", color: "#334155", marginBottom: 24, fontFamily: "'Inter',sans-serif" }}>I&apos;ll respond within 24 hours. Thanks!</div>
                <button onClick={() => setStatus(null)} className="btn-ghost">Send another →</button>
              </motion.div>
            ) : status === "error" ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ textAlign: "center", padding: "30px 20px" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>⚠️</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1rem", fontWeight: 700, color: "#f472b6", marginBottom: 8 }}>Delivery failed</div>
                <div style={{ fontSize: ".8rem", color: "#475569", marginBottom: 20, fontFamily: "'Inter',sans-serif" }}>
                  Email me directly at <a href={`mailto:${OWNER_EMAIL}`} style={{ color: "#00ffa3" }}>{OWNER_EMAIL}</a>
                </div>
                <button onClick={() => setStatus(null)} className="btn-ghost">Try again →</button>
              </motion.div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[
                  { label: "Your Name *", type: "text", ph: "e.g. Rahul Sharma", key: "name" as const },
                  { label: "Your Email *", type: "email", ph: "your@email.com", key: "email" as const },
                ].map(({ label, type, ph, key }) => (
                  <div key={key}>
                    <div style={{ fontSize: ".65rem", color: "#475569", letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 8, fontFamily: "'Inter',sans-serif" }}>{label}</div>
                    <input type={type} placeholder={ph} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required className="form-input" />
                  </div>
                ))}
                <div>
                  <div style={{ fontSize: ".65rem", color: "#475569", letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 8, fontFamily: "'Inter',sans-serif" }}>Message *</div>
                  <textarea className="form-input" placeholder="Tell me about your project, role, or just say hello..." value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} rows={5} />
                </div>

                <motion.button
                  type="submit"
                  disabled={disabled || isSending}
                  onClick={addRipple}
                  whileHover={!disabled && !isSending ? { y: -2, scale: 1.02, boxShadow: "0 14px 44px rgba(0,255,163,.48)" } : {}}
                  whileTap={!disabled && !isSending ? { scale: .97 } : {}}
                  style={{
                    position: "relative", overflow: "hidden", padding: "14px 28px", borderRadius: 10,
                    border: "none", cursor: disabled || isSending ? "not-allowed" : "pointer",
                    background: disabled ? "rgba(255,255,255,.05)" : isSending ? "rgba(0,255,163,.14)" : "linear-gradient(135deg,#00ffa3,#00d4aa)",
                    color: disabled ? "#334155" : isSending ? "#00ffa3" : "#030712",
                    fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".88rem", letterSpacing: ".08em",
                    boxShadow: disabled ? "none" : "0 6px 28px rgba(0,255,163,.32)",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  }}>
                  {ripples.map((rp) => (
                    <span key={rp.id} style={{ position: "absolute", left: rp.x, top: rp.y, width: 8, height: 8, borderRadius: "50%", background: "rgba(255,255,255,.5)", transform: "translate(-50%,-50%)", animation: "rippleOut .7s ease-out forwards", pointerEvents: "none" }} />
                  ))}
                  {!disabled && !isSending && (
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent)", backgroundSize: "200%", animation: "shimmerBtn 2.8s ease-in-out infinite", pointerEvents: "none" }} />
                  )}
                  {isSending
                    ? <><div style={{ width: 16, height: 16, border: "2px solid rgba(0,255,163,.3)", borderTopColor: "#00ffa3", borderRadius: "50%", animation: "spinCW .8s linear infinite" }} />Sending...</>
                    : "Send Message →"}
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════ FOOTER ═══════════════════ */
export function Footer() {
  const r = useRef<HTMLElement>(null); const v = useInView(r);
  return (
    <motion.footer ref={r}
      initial={{ opacity: 0, y: 20 }} animate={v ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: .7, ease: [.16,1,.3,1] }}
      style={{ textAlign: "center", padding: "40px 60px", borderTop: "1px solid rgba(255,255,255,.05)", background: "#020509" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 20 }}>
        {[
          { href: "https://github.com", icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg> },
          { href: "https://linkedin.com", icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
        ].map((l, i) => (
          <a key={i} href={l.href} target="_blank" rel="noreferrer" className="btn-icon" style={{ width: 38, height: 38, borderRadius: 8 }}>{l.icon}</a>
        ))}
      </div>
      <p style={{ fontSize: ".68rem", color: "#1e293b" }}>
        Designed & built by <span style={{ color: "#00ffa3" }}>Sandeep</span> · 2025 · Full Stack Developer · NSUT Delhi
      </p>
    </motion.footer>
  );
}
