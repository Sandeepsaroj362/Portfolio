"use client";
import { useState, useEffect } from "react";

export default function Loader({ done }: { done: boolean }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => {
      setPct((p) => {
        if (p >= 100) { clearInterval(iv); return 100; }
        return Math.min(p + Math.random() * 5 + 2, 100);
      });
    }, 40);
    return () => clearInterval(iv);
  }, []);

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 10000,
        background: "#030712",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: 28,
        opacity: done ? 0 : 1,
        transition: "opacity .6s ease",
        pointerEvents: done ? "none" : "all",
      }}
    >
      {/* Triple rings */}
      <div style={{ width: 80, height: 80, position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, border: "1.5px solid rgba(0,255,163,.6)", borderTopColor: "#00ffa3", borderRadius: "50%", animation: "spinCW 1.6s linear infinite" }} />
        <div style={{ position: "absolute", inset: 10, border: "1px solid rgba(56,189,248,.4)", borderRightColor: "#38bdf8", borderRadius: "50%", animation: "spinCCW 1.2s linear infinite" }} />
        <div style={{ position: "absolute", inset: 20, border: "1px solid rgba(244,114,182,.3)", borderBottomColor: "#f472b6", borderRadius: "50%", animation: "spinCW 2s linear infinite" }} />
        <div style={{
          position: "absolute", inset: "50%",
          transform: "translate(-50%,-50%)",
          width: 8, height: 8, borderRadius: "50%",
          background: "#00ffa3",
          boxShadow: "0 0 16px #00ffa3",
          animation: "pulseGlow 1.5s ease-in-out infinite",
        }} />
      </div>

      <div style={{
        fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: ".82rem",
        background: "linear-gradient(135deg,#00ffa3,#38bdf8)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        letterSpacing: ".3em", textTransform: "uppercase",
      }}>
        Initializing
      </div>

      <div style={{ width: 240, height: 2, background: "rgba(255,255,255,.06)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg,#00ffa3,#38bdf8)", transition: "width .05s", boxShadow: "0 0 12px #00ffa3" }} />
      </div>
      <div style={{ fontSize: ".7rem", color: "#334155", fontFamily: "monospace" }}>{Math.round(pct)}%</div>
    </div>
  );
}
