"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { PROJECTS } from "@/data/content";
import { Reveal, SectionHeading, TiltCard } from "@/components/ui/primitives";

function Detail({ label, text }: { label: string; text: string }) {
  return (
    <div className="detail-block">
      <span className="mono-label">{label}</span>
      <p>{text}</p>
    </div>
  );
}

function ProjectCard({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={i * 0.08}>
      <TiltCard className="proj glass" style={{ "--accent": p.accent } as CSSProperties}>
        <div className="proj-glow" />
        <div className="proj-top">
          <span className="proj-tag">{p.name}</span>
          <span className="badge">{p.status}</span>
        </div>
        <div className="proj-kind">{p.kind}</div>
        <p className="proj-overview">{p.overview}</p>
        <div className="proj-badges">
          {p.tech.map((t) => <span key={t} className="badge">{t}</span>)}
        </div>
        <button className="proj-toggle" onClick={() => setOpen((o) => !o)}>
          {open ? "Hide details" : "View details"}
          <ArrowRight size={14} className={open ? "rot" : ""} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className="proj-detail"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1, marginTop: 16 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Detail label="Approach" text={p.strategy} />
              <div className="detail-block">
                <span className="mono-label">Highlights</span>
                <ul>{p.highlights.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
              <Detail label="Status" text={p.status} />
            </motion.div>
          )}
        </AnimatePresence>
      </TiltCard>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHeading num="03" sub="PROJECTS" title="Things I've built" />
      <div className="proj-grid">
        {PROJECTS.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}
      </div>
    </section>
  );
}
