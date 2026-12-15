"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp, TestTube2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/content";

/* Animated loading screen */
export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1500);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="loader-mark">
            <TestTube2 size={30} />
            <span className="loader-name">{PROFILE.name}</span>
            <span className="mono-label">loading portfolio…</span>
            <div className="loader-bar">
              <motion.div
                className="loader-fill"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Top scroll-progress bar */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div className="progress-bar" style={{ scaleX, width: "100%" }} />;
}

/* Mouse-follow lighting */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (ref.current)
        ref.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(max-width: 900px)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!dot || !ring || !glow) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let frame = 0;

    const move = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      glow.style.left = `${mouseX}px`;
      glow.style.top = `${mouseY}px`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      frame = window.requestAnimationFrame(animateRing);
    };

    const interactive = document.querySelectorAll<HTMLElement>(
      "a, button, .site-card, .site-project-card, .site-certificate",
    );
    const grow = () => ring.classList.add("grow");
    const shrink = () => ring.classList.remove("grow");
    interactive.forEach((element) => {
      element.addEventListener("mouseenter", grow);
      element.addEventListener("mouseleave", shrink);
    });

    const magnetic = document.querySelectorAll<HTMLElement>(
      ".site-button.primary, .site-talk",
    );
    const magneticMove = (event: MouseEvent) => {
      const element = event.currentTarget as HTMLElement;
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.25;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.35;
      element.style.transform = `translate(${x}px, ${y}px)`;
    };
    const magneticLeave = (event: MouseEvent) => {
      (event.currentTarget as HTMLElement).style.transform = "";
    };
    magnetic.forEach((element) => {
      element.addEventListener("mousemove", magneticMove);
      element.addEventListener("mouseleave", magneticLeave);
    });

    const tilts = document.querySelectorAll<HTMLElement>(".site-project-card");
    const tiltMove = (event: MouseEvent) => {
      const element = event.currentTarget as HTMLElement;
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.transform =
        `perspective(800px) rotateX(${y * -5}deg) rotateY(${x * 6}deg) translateY(-5px)`;
    };
    const tiltLeave = (event: MouseEvent) => {
      (event.currentTarget as HTMLElement).style.transform = "";
    };
    tilts.forEach((element) => {
      element.addEventListener("mousemove", tiltMove);
      element.addEventListener("mouseleave", tiltLeave);
    });

    window.addEventListener("mousemove", move);
    frame = window.requestAnimationFrame(animateRing);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
      interactive.forEach((element) => {
        element.removeEventListener("mouseenter", grow);
        element.removeEventListener("mouseleave", shrink);
      });
      magnetic.forEach((element) => {
        element.removeEventListener("mousemove", magneticMove);
        element.removeEventListener("mouseleave", magneticLeave);
      });
      tilts.forEach((element) => {
        element.removeEventListener("mousemove", tiltMove);
        element.removeEventListener("mouseleave", tiltLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
    </>
  );
}

/* Aurora / mesh gradient blobs */
export function Aurora() {
  return (
    <>
      <div className="bg-orb orb-a" aria-hidden="true" />
      <div className="bg-orb orb-b" aria-hidden="true" />
      <div className="bg-orb orb-c" aria-hidden="true" />
    </>
  );
}

/* Connected particle background */
export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0, w = 0, h = 0;
    let pts: { x: number; y: number; z: number; vx: number; vy: number; vz: number }[] = [];
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;
    let sceneRotation = 0;
    const depth = 520;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(130, Math.floor(w / 11));
      pts = Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * w,
        y: (Math.random() - 0.5) * h,
        z: (Math.random() - 0.5) * depth,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        vz: (Math.random() - 0.5) * 0.12,
      }));
    };
    const move = (event: MouseEvent) => {
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mouseX += (targetX - mouseX) * 0.025;
      mouseY += (targetY - mouseY) * 0.025;
      sceneRotation += reduce ? 0 : 0.00045;
      const projected = pts.map((p) => {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
        }
        if (p.x > w / 2 || p.x < -w / 2) p.vx *= -1;
        if (p.y > h / 2 || p.y < -h / 2) p.vy *= -1;
        if (p.z > depth / 2 || p.z < -depth / 2) p.vz *= -1;

        const rotationY = sceneRotation + mouseX * 0.4;
        const rotationX = mouseY * 0.3;
        const cosY = Math.cos(rotationY);
        const sinY = Math.sin(rotationY);
        const cosX = Math.cos(rotationX);
        const sinX = Math.sin(rotationX);
        const rotatedX = p.x * cosY - p.z * sinY;
        const rotatedZ = p.x * sinY + p.z * cosY;
        const rotatedY = p.y * cosX - rotatedZ * sinX;
        const projectedZ = p.y * sinX + rotatedZ * cosX;
        const scale = 520 / (520 + projectedZ);
        return {
          x: w / 2 + rotatedX * scale,
          y: h / 2 + rotatedY * scale,
          scale,
        };
      });

      for (let i = 0; i < pts.length; i++) {
        const p = projected[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.7, 1.5 * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148,163,255,${0.25 + p.scale * 0.35})`;
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = projected[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 22500) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(79,124,255,${0.24 * (1 - d2 / 22500)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
    };
  }, []);
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}

/* Back-to-top button */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="to-top"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
