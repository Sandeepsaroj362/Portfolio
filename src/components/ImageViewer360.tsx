"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { AVATAR_VIEWS } from "./data";

export default function ImageViewer360() {
  const [angle, setAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [lastX, setLastX] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const angleRef = useRef(0);
  const velRef = useRef(0);
  const spinRef = useRef(true);
  const rafRef = useRef<number>(0);
  const N = AVATAR_VIEWS.length;
  const radius = 108;

  useEffect(() => {
    spinRef.current = autoSpin && !isHovered && !isDragging;
  }, [autoSpin, isHovered, isDragging]);

  useEffect(() => {
    let last = 0;
    const loop = (t: number) => {
      const dt = last ? (t - last) / 1000 : 0;
      if (spinRef.current) {
        angleRef.current = (angleRef.current + 20 * dt) % 360;
        setAngle(angleRef.current);
      } else if (!isDragging && Math.abs(velRef.current) > 0.05) {
        velRef.current *= 0.93;
        angleRef.current = (angleRef.current + velRef.current + 360) % 360;
        setAngle(angleRef.current);
      }
      last = t;
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isDragging]);

  const startDrag = useCallback((clientX: number) => {
    setIsDragging(true); setLastX(clientX); setAutoSpin(false); velRef.current = 0;
  }, []);

  const onDrag = useCallback((clientX: number) => {
    if (!isDragging) return;
    const dx = clientX - lastX;
    velRef.current = dx * 0.7;
    angleRef.current = (angleRef.current + dx * 0.5 + 360) % 360;
    setAngle(angleRef.current);
    setLastX(clientX);
  }, [isDragging, lastX]);

  const endDrag = useCallback(() => {
    setIsDragging(false);
    setTimeout(() => setAutoSpin(true), 2200);
  }, []);

  const frontIdx = Math.round(((360 - angle) % 360) / (360 / N)) % N;

  return (
    <div
      style={{ position: "relative", width: "100%", maxWidth: 340, margin: "0 auto" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); if (isDragging) endDrag(); }}
    >
      {/* ── Halo Rings ── */}
      <div style={{ position: "absolute", top: 70, left: -22, right: -22, bottom: 0, zIndex: 0, pointerEvents: "none" }}>
        <svg viewBox="0 0 384 384" style={{ width: "100%", height: "100%", animation: "haloSpin 9s linear infinite" }}>
          <defs>
            <linearGradient id="hg1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ffa3" /><stop offset="50%" stopColor="#38bdf8" /><stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
          <circle cx="192" cy="192" r="180" fill="none" stroke="url(#hg1)" strokeWidth="1.5" strokeDasharray="14 9" opacity="0.55" />
        </svg>
        <svg viewBox="0 0 384 384" style={{ width: "100%", height: "100%", position: "absolute", inset: 0, animation: "haloSpinR 13s linear infinite" }}>
          <defs>
            <linearGradient id="hg2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" /><stop offset="100%" stopColor="#00ffa3" />
            </linearGradient>
          </defs>
          <circle cx="192" cy="192" r="166" fill="none" stroke="url(#hg2)" strokeWidth="0.8" strokeDasharray="5 18" opacity="0.35" />
        </svg>
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = ((deg + angle * 0.4) * Math.PI) / 180;
          const r2 = 178, cx = 192, cy = 192;
          const x = cx + r2 * Math.cos(rad), y = cy + r2 * Math.sin(rad);
          const cols = ["#00ffa3", "#38bdf8", "#f472b6", "#a78bfa", "#fb923c", "#00ffa3"];
          return (
            <svg key={i} viewBox="0 0 384 384" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <circle cx={x} cy={y} r={i % 2 === 0 ? 3.2 : 2} fill={cols[i]}>
                <animate attributeName="r" values={i % 2 === 0 ? "3.2;4.8;3.2" : "2;3;2"} dur={`${1.4 + i * 0.3}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.9;1;0.9" dur={`${1.4 + i * 0.3}s`} repeatCount="indefinite" />
              </circle>
            </svg>
          );
        })}
      </div>

      {/* ── 3D Cylinder ── */}
      <div
        onMouseDown={(e) => startDrag(e.clientX)}
        onMouseMove={(e) => onDrag(e.clientX)}
        onMouseUp={endDrag}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchMove={(e) => { e.preventDefault(); onDrag(e.touches[0].clientX); }}
        onTouchEnd={endDrag}
        style={{
          width: 300, height: 340, margin: "0 auto", position: "relative", zIndex: 2,
          cursor: isDragging ? "grabbing" : "grab",
          perspective: 620, perspectiveOrigin: "50% 40%",
          userSelect: "none", touchAction: "none",
        }}
      >
        <div style={{ width: "100%", height: "100%", transformStyle: "preserve-3d", transform: `rotateY(${angle}deg)`, position: "relative" }}>
          {AVATAR_VIEWS.map((v, i) => {
            const faceAngle = (i / N) * 360;
            const normalizedDiff = ((faceAngle - (angle % 360) + 540) % 360) - 180;
            const isBackFacing = Math.abs(normalizedDiff) > 70;
            const isFront = i === frontIdx;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: 210, height: 278,
                  top: "50%", left: "50%",
                  transform: `translateX(-50%) translateY(-50%) rotateY(${faceAngle}deg) translateZ(${radius}px)`,
                  borderRadius: 22,
                  background: "linear-gradient(145deg,#070f20,#0b1628)",
                  border: `1px solid ${isFront ? v.color + "77" : "rgba(255,255,255,0.05)"}`,
                  boxShadow: isFront ? `0 0 50px ${v.color}28, inset 0 1px 0 ${v.color}44` : "none",
                  opacity: isBackFacing ? 0.08 : 1,
                  transition: "opacity .25s, border-color .3s, box-shadow .3s",
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  gap: 12, padding: "22px 18px",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  overflow: "hidden",
                }}
              >
                {/* Top glow bar */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${v.color}, transparent)`, opacity: isFront ? 1 : 0, transition: "opacity .3s" }} />

                {/* Avatar — photo on front card, emoji on others */}
                <div style={{ position: "relative", width: 96, height: 96 }}>
                  {/* Spinning rings */}
                  <div style={{ position: "absolute", inset: -8, borderRadius: "50%", border: `1px dashed ${v.color}44`, animation: "haloSpin 5s linear infinite", pointerEvents: "none" }} />
                  <div style={{ position: "absolute", inset: -14, borderRadius: "50%", border: `1px dashed ${v.color}22`, animation: "haloSpinR 8s linear infinite", pointerEvents: "none" }} />

                  <div style={{
                    width: 96, height: 96, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${v.color}22, ${v.color}44)`,
                    border: `2px solid ${v.color}${isFront ? "99" : "55"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "2.6rem",
                    boxShadow: isFront ? `0 0 34px ${v.color}55` : "none",
                    animation: isFront ? "avatarBob 3.5s ease-in-out infinite" : "none",
                    overflow: "hidden",
                    transition: "box-shadow .4s",
                  }}>
                    {v.emoji}
                  </div>
                </div>

                {/* Name & role */}
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.05rem", color: "#fff", marginBottom: 4 }}>Sandeep</div>
                  <div style={{ fontSize: ".64rem", color: v.color, letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 600 }}>{v.label}</div>
                </div>

                {/* Tech badges */}
                <div style={{ display: "flex", gap: 6 }}>
                  {["⚛", "🟢", "🐍"].map((ic, j) => (
                    <div key={j} style={{ width: 30, height: 30, borderRadius: 7, background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".8rem" }}>{ic}</div>
                  ))}
                </div>

                {/* Active dot */}
                {isFront && (
                  <div style={{ position: "absolute", top: 12, right: 12, width: 8, height: 8, borderRadius: "50%", background: "#00ffa3", boxShadow: "0 0 10px #00ffa3", animation: "pulseGlow 2s ease-in-out infinite" }} />
                )}


              </div>
            );
          })}
        </div>
      </div>

      {/* Drag hint */}
      <div style={{ textAlign: "center", marginTop: 18, fontSize: ".58rem", color: "#334155", letterSpacing: ".1em", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: "'Inter',sans-serif" }}>
        <span style={{ animation: "floatA 2s ease-in-out infinite" }}>⟵</span>
        drag to rotate · 360° view
        <span style={{ animation: "floatB 2s ease-in-out infinite" }}>⟶</span>
      </div>

      {/* Indicator dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 7, marginTop: 10 }}>
        {AVATAR_VIEWS.map((v, i) => (
          <motion.div
            key={i}
            animate={{ width: i === frontIdx ? 18 : 6, background: i === frontIdx ? v.color : "rgba(255,255,255,0.12)" }}
            transition={{ duration: .28, ease: "easeOut" }}
            style={{ height: 5, borderRadius: 3, boxShadow: i === frontIdx ? `0 0 8px ${v.color}` : "none" }}
          />
        ))}
      </div>

      {/* Info strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .6, duration: .7 }}
        style={{ marginTop: 18, padding: "16px 20px", background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 14, textAlign: "center" }}
      >
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {[{ n: "B.Tech", l: "NSUT Delhi", c: "#38bdf8" }, { n: "3+", l: "Internships", c: "#00ffa3" }, { n: "MERN", l: "Core Stack", c: "#f472b6" }].map((s, i) => (
            <div key={i}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1rem", color: s.c }}>{s.n}</div>
              <div style={{ fontSize: ".58rem", color: "#475569", fontFamily: "'Inter',sans-serif", letterSpacing: ".08em", marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
