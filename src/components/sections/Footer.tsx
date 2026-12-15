"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/content";

export function Footer() {
  return (
    <footer className="footer">
      <span className="brand"><span className="brand-dot" /> {PROFILE.name}</span>
      <span className="foot-mid">
        Software & AI Engineer — © {new Date().getFullYear()}
      </span>
      <div className="foot-links">
        <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
        <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={17} /></a>
      </div>
    </footer>
  );
}
