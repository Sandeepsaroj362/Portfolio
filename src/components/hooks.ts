"use client";

import { useState, useEffect, useRef, RefObject } from "react";

export function useInView(ref: RefObject<HTMLElement>, threshold = 0.12): boolean {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

export function useTyping(phrases: string[]): string {
  const [txt, setTxt] = useState("");
  const [pi, setPi] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const phrase = phrases[pi];
    const speed = del ? 28 : 62;
    const t = setTimeout(() => {
      if (!del) {
        setTxt(phrase.slice(0, txt.length + 1));
        if (txt.length + 1 === phrase.length) setTimeout(() => setDel(true), 2400);
      } else {
        setTxt(phrase.slice(0, txt.length - 1));
        if (txt.length - 1 === 0) {
          setDel(false);
          setPi((pi + 1) % phrases.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [txt, del, pi, phrases]);

  return txt;
}

export function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        });
      },
      { threshold: 0.1 }
    );

    const sel = ".reveal-up, .reveal-left, .reveal-right, .reveal-scale";
    const attach = () => {
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => obs.observe(el));
    };
    attach();
    const id = setInterval(attach, 600);
    return () => { obs.disconnect(); clearInterval(id); };
  }, []);
}
