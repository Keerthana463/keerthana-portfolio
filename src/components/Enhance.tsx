"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement effects layered on top of the framer-motion
 * animations already in the sections: cursor spotlight on cards, magnetic
 * primary buttons, mouse-parallax on the background orbs, and count-up on the
 * stat numbers. Pure DOM work inside an effect so it runs after hydration.
 */
export function Enhance() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // cursor-following spotlight on cards
    const cards = document.querySelectorAll<HTMLElement>(
      ".stat,.ai-card,.ach,.course,.cert,.edu-card,.skill-panel,.form-card,.flow-node"
    );
    cards.forEach((c) => {
      c.classList.add("spot");
      const fn = (e: MouseEvent) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", e.clientX - r.left + "px");
        c.style.setProperty("--my", e.clientY - r.top + "px");
      };
      c.addEventListener("mousemove", fn);
      cleanups.push(() => c.removeEventListener("mousemove", fn));
    });

    // magnetic primary buttons
    const mags = document.querySelectorAll<HTMLElement>(".btn-primary,.to-top");
    mags.forEach((b) => {
      const mv = (e: MouseEvent) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / (r.width / 2 || 1);
        const y = (e.clientY - r.top - r.height / 2) / (r.height / 2 || 1);
        b.style.transform = `translate(${(x * 4).toFixed(1)}px,${(y * 4).toFixed(1)}px)`;
      };
      const ml = () => {
        b.style.transform = "";
      };
      b.addEventListener("mousemove", mv);
      b.addEventListener("mouseleave", ml);
      cleanups.push(() => {
        b.removeEventListener("mousemove", mv);
        b.removeEventListener("mouseleave", ml);
      });
    });

    // mouse-parallax on background orbs
    const orbA = document.querySelector<HTMLElement>(".orb-a");
    const orbB = document.querySelector<HTMLElement>(".orb-b");
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && (orbA || orbB)) {
      const onMove = (e: MouseEvent) => {
        const cx = e.clientX / window.innerWidth - 0.5;
        const cy = e.clientY / window.innerHeight - 0.5;
        if (orbA) orbA.style.transform = `translate(${(cx * 30).toFixed(1)}px,${(cy * 30).toFixed(1)}px)`;
        if (orbB) orbB.style.transform = `translate(${(cx * -40).toFixed(1)}px,${(cy * -40).toFixed(1)}px)`;
      };
      window.addEventListener("mousemove", onMove);
      cleanups.push(() => window.removeEventListener("mousemove", onMove));
    }

    // count-up on stat numbers when they enter view
    const animateVal = (el: HTMLElement) => {
      const raw = (el.textContent || "").trim();
      const m = raw.match(/^([0-9]+)([+%]?)$/);
      if (!m) return;
      const target = parseInt(m[1], 10);
      const suffix = m[2];
      const dur = 1200;
      let start: number | null = null;
      const step = (ts: number) => {
        if (start === null) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = "0" + suffix;
      requestAnimationFrame(step);
    };
    const vals = document.querySelectorAll<HTMLElement>(".stat-value");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              animateVal(en.target as HTMLElement);
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      vals.forEach((v) => io.observe(v));
      cleanups.push(() => io.disconnect());
    } else {
      vals.forEach(animateVal);
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
