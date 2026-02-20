"use client";
import { useState, useEffect } from "react";

export default function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const h = () =>
      setPct((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: 1000, background: "rgba(255,255,255,.04)" }}>
      <div
        style={{
          height: "100%", width: `${pct}%`,
          background: "linear-gradient(90deg,#00ffa3,#38bdf8,#f472b6)",
          transition: "width .1s",
          boxShadow: "0 0 14px #00ffa3",
        }}
      />
    </div>
  );
}
