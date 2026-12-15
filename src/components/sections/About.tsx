"use client";

import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

const PHASES: [string, string][] = [
  ["Understand the problem", "Start from the real-world need before writing code."],
  ["Build end to end", "Python and Java apps, REST APIs and data pipelines."],
  ["Ship intelligent systems", "ML models and LLM-powered features that solve real problems."],
];

export function About() {
  return (
    <section className="section" id="about">
      <SectionHeading num="01" sub="ABOUT" title="Engineering with intent" />
      <div className="about-grid">
        <Reveal className="prose">
          <p>
            I&rsquo;m a <strong>third-year Computer Science student</strong> at ACS College of
            Engineering, Bengaluru, specialising in artificial intelligence, machine learning
            and software development.
          </p>
          <p>
            I build <strong>end-to-end Python and Java applications</strong>, integrate REST APIs
            and develop data pipelines and AI-powered systems using large language models.
          </p>
          <p>
            My projects include an <strong>AI chatbot</strong>, <strong>CodebaseIQ</strong> for
            code understanding and change impact analysis, and a responsive portfolio website.
            I&rsquo;m looking for software engineering and AI/ML internships.
          </p>
        </Reveal>
        <Reveal className="mini-timeline" delay={0.12}>
          {PHASES.map(([t, d], i) => (
            <div className="mt-item" key={t}>
              <span className="mt-node" />
              <div>
                <span className="mono-label">phase 0{i + 1}</span>
                <h4>{t}</h4>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal>
        <div className="edu-card glass">
          <div className="edu-icon"><GraduationCap size={26} /></div>
          <div className="edu-main">
            <span className="mono-label">education</span>
            <h3>{EDUCATION.degree}</h3>
            <p className="edu-field">{EDUCATION.field}</p>
            <p className="edu-school">{EDUCATION.school}</p>
          </div>
          <div className="edu-cgpa">
            <div className="grad">{EDUCATION.cgpa}</div>
            <span className="mono-label">CGPA</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
