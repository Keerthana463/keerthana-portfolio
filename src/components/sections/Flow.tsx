"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";
import { FRAMEWORK, QA_PROCESS } from "@/data/content";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

export function Framework() {
  return (
    <section className="section" id="framework">
      <SectionHeading num="05" sub="TECH STACK" title="How my stack fits together" />
      <p className="section-lead">
        The technologies I use across the stack, from the interface to the AI layer.
      </p>
      <div className="flow">
        {FRAMEWORK.map((it, i) => (
          <Fragment key={it.label}>
            <Reveal className="flow-node glass" delay={i * 0.09}>
              <div className="fnode-in">
                <div className="fnode-icon"><it.icon size={18} /></div>
                <div>
                  <h4>{it.label}</h4>
                  <p>{it.note}</p>
                </div>
              </div>
            </Reveal>
            {i < FRAMEWORK.length - 1 && (
              <Reveal className="flow-arrow" delay={i * 0.09 + 0.04}>
                <ArrowDown size={18} />
              </Reveal>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export function QALifecycle() {
  return (
    <section className="section" id="process">
      <SectionHeading num="06" sub="BUILD PROCESS" title="How I build" />
      <div className="process-track">
        {QA_PROCESS.map((step, i) => (
          <Fragment key={step}>
            <Reveal className="p-step glass" delay={i * 0.07}>
              <span className="p-num mono-label">{String(i + 1).padStart(2, "0")}</span>
              <span className="p-label">{step}</span>
            </Reveal>
            {i < QA_PROCESS.length - 1 && (
              <span className="p-arrow"><ArrowRight size={16} /></span>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
