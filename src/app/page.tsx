"use client";

import dynamic from "next/dynamic";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Leadership from "@/components/Leadership";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { useState, useEffect } from "react";

export default function Home() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Loader done={ready} />
      <div
        style={{
          opacity: ready ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}
      >
        <ScrollProgress />
        <Nav />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Leadership />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
