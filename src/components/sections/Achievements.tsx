"use client";

import { CheckCircle2, GraduationCap } from "lucide-react";
import { ACHIEVEMENTS, COURSES } from "@/data/content";
import { Reveal, SectionHeading, TiltCard } from "@/components/ui/primitives";

export function Achievements() {
  return (
    <section className="section" id="achievements">
      <SectionHeading num="07" sub="ACHIEVEMENTS" title="Highlights at a glance" />
      <div className="ach-grid">
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.06}>
            <TiltCard className="ach glass">
              <div className="ach-icon"><a.icon size={20} /></div>
              <h4>{a.title}</h4>
              <p>{a.desc}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section className="section" id="certs">
      <SectionHeading num="08" sub="CERTIFICATIONS" title="Training & credentials" />

      <span className="sub-eyebrow">Certificates</span>
      <div className="course-grid">
        {COURSES.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div className="course glass">
              <div className="course-icon"><GraduationCap size={20} /></div>
              <div className="course-main">
                <h4>{c.title}</h4>
                <span className="course-org">
                  {c.org}{c.year && <> <span className="course-dot">·</span> {c.year}</>}
                </span>
                <div className="course-badges">
                  {c.tags.map((t) => <span key={t} className="badge">{t}</span>)}
                </div>
              </div>
              <span className="course-done"><CheckCircle2 size={13} /> Completed</span>
            </div>
          </Reveal>
        ))}
      </div>

    </section>
  );
}
