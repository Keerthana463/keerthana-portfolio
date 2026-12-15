"use client";

import { CheckCircle2 } from "lucide-react";
import { EXPERIENCE, STATS } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

export function Stats() {
  return (
    <section className="section stats-section">
      <div className="stats-grid">
        {STATS.map((s, i) => (
          <Reveal className="stat glass" key={s.label} delay={i * 0.07}>
            <s.icon size={20} className="stat-icon" />
            <div className="stat-value grad">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <SectionHeading num="02" sub="EXPERIENCE & EDUCATION" title="What I've worked on and studied" />
      <div className="timeline">
        {EXPERIENCE.map((job) => (
          <Reveal className={`tl-item ${job.featured ? "featured" : ""}`} key={job.role}>
            <span className="tl-dot" />
            <div className={`tl-card ${job.featured ? "glow-card" : "glass"}`}>
              <div className="tl-head">
                <div>
                  <h3>{job.role}</h3>
                  <span className="tl-company">{job.period} · {job.company}</span>
                </div>
                {job.featured && (
                  <span className="badge-live"><span className="live-dot" /> Current</span>
                )}
              </div>
              <ul className="tl-points">
                {job.points.map((p) => (
                  <li key={p}>
                    <CheckCircle2 size={15} className="li-check" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
