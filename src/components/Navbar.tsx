"use client";

import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV, PROFILE } from "@/data/content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const initials = PROFILE.name.split(" ").map((n) => n[0]).join("");

  return (
    <header className={`nav ${solid ? "solid" : ""}`}>
      <div className="nav-inner">
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="brand-dot" /> {initials}
          <span className="brand-sep">/</span>
          <span className="brand-role">AI</span>
        </button>
        <nav className="nav-links">
          {NAV.map(([label, id]) => (
            <button key={id} onClick={() => go(id)}>{label}</button>
          ))}
        </nav>
        <button
          className="theme-toggle btn"
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
          aria-label="Toggle light and dark mode"
        >
          {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
          <span>{theme === "light" ? "Dark" : "Light"}</span>
        </button>
        <a className="btn btn-sm" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
          <Download size={15} /> Resume
        </a>
        <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="mobile-menu">
          {NAV.map(([label, id]) => (
            <button key={id} onClick={() => go(id)}>{label}</button>
          ))}
          <a className="btn" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
            <Download size={16} /> Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
