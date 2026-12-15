"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ChevronDown, Download, Mail, ShieldCheck, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { CONSOLE_LINES, HERO_TAGS, PROFILE } from "@/data/content";

function Console() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count >= CONSOLE_LINES.length) return;
    const delay = count === 0 ? 700 : count === 1 ? 520 : 360;
    const t = setTimeout(() => setCount((c) => Math.min(c + 1, CONSOLE_LINES.length)), delay);
    return () => clearTimeout(t);
  }, [count]);

  const lines = CONSOLE_LINES.slice(0, count);
  return (
    <div className="console glow-card">
      <div className="console-bar">
        <span className="dot r" /><span className="dot y" /><span className="dot g" />
        <span className="console-title">terminal — keerthana</span>
      </div>
      <div className="console-body">
        {lines.map((l, idx) => {
          const pass = typeof l === "string" && l.startsWith("✓");
          const summary = typeof l === "string" && l.includes("passed");
          return (
            <div key={idx} className={`c-line ${pass ? "pass" : ""} ${summary ? "summary" : ""}`}>
              {pass && <CheckCircle2 size={13} className="c-check" />}
              <span>{l}</span>
            </div>
          );
        })}
        {count < CONSOLE_LINES.length && <span className="cursor-blink" />}
      </div>
    </div>
  );
}

export function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="hero-id">
            <div className="avatar-wrap">
              <span className="avatar-ring" aria-hidden="true" />
              {PROFILE.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="avatar-img" src={PROFILE.photo} alt={PROFILE.name} />
              ) : (
                <div className="avatar-img avatar-fallback">
                  {PROFILE.name.split(" ").map((n) => n[0]).join("")}
                </div>
              )}
            </div>
            <div className="id-meta">
              <span className="id-role">AI · Software Engineer</span>
              <span className="id-org">
                <span className="id-badge"><span className="id-dot" /> {PROFILE.company}</span> {PROFILE.years}
              </span>
            </div>
          </div>
          <h1 className="hero-title">
            Turning ideas into <span className="grad">intelligent</span> software.
          </h1>
          <p className="hero-sub">
            Third-year CS student specialising in AI, machine learning and software
            development. I build end-to-end Python and Java applications, integrate REST APIs
            and ship LLM-powered systems — open to internships and new-grad roles.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
              <Download size={17} /> Download Resume
            </a>
            <button className="btn btn-ghost" onClick={() => scrollTo("contact")}>
              <Mail size={17} /> Contact me
            </button>
          </div>
          <div className="hero-tags">
            {HERO_TAGS.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          <Console />
          <motion.div
            className="float-badge fb1"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Zap size={14} /> 9.0 CGPA
          </motion.div>
          <motion.div
            className="float-badge fb2"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, delay: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ShieldCheck size={14} /> Open to internships
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        className="scroll-hint"
        onClick={() => scrollTo("about")}
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <ChevronDown size={20} />
      </motion.button>
    </section>
  );
}
