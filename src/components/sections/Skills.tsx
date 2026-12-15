"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { AI_STACK, AI_TOOLS, SKILLS } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

export function Skills() {
  const cats = Object.keys(SKILLS);
  const [active, setActive] = useState(cats[0]);

  return (
    <section className="section" id="skills">
      <SectionHeading num="04" sub="SKILLS" title="What I bring" />

      <div className="skill-filters">
        {cats.map((c) => {
          const Icon = SKILLS[c].icon;
          return (
            <button
              key={c}
              className={`filter ${active === c ? "on" : ""}`}
              onClick={() => setActive(c)}
            >
              <Icon size={14} /> {c}
            </button>
          );
        })}
      </div>

      <div className="skill-panel glass">
        <div className="proj-badges">
          {SKILLS[active].items.map((name, i) => (
            <motion.span
              className="chip"
              key={name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
            >
              {name}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="ai-block">
        <Reveal className="ai-head">
          <span className="eyebrow">[ AI · MACHINE LEARNING ]</span>
          <h3>AI at the core of what I build</h3>
          <p className="ai-sub">
            From NLP chatbots to LLM-powered developer tools, I work with generative AI,
            prompt engineering and AI API integration to build practical, intelligent applications.
          </p>
          <div className="ai-stack">
            {AI_STACK.map((t) => (
              <span key={t} className="chip"><Sparkles size={12} /> {t}</span>
            ))}
          </div>
        </Reveal>
        <div className="ai-grid">
          {AI_TOOLS.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <div className="ai-card glass">
                <a.icon size={18} className="ai-icon" />
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
