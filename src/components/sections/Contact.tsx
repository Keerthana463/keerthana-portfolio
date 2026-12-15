"use client";

import { CheckCircle2, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { PROFILE } from "@/data/content";
import { Reveal } from "@/components/ui/primitives";

type FormValues = { name: string; email: string; message: string };

export function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();
  const [sent, setSent] = useState(false);

  const onSubmit = (data: FormValues) => {
    // No backend wired up — open the visitor's mail client with the message.
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 5000);
  };

  const items = [
    { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: Phone, label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, "")}` },
    { icon: Linkedin, label: "LinkedIn", value: "/in/keerthana-hm", href: PROFILE.linkedin },
    { icon: Github, label: "GitHub", value: "github.com/Keerthana463", href: PROFILE.github },
    { icon: MapPin, label: "Location", value: PROFILE.location, href: null },
  ];

  return (
    <section className="section contact" id="contact">
      <div className="contact-wrap">
        <Reveal>
          <div className="contact-card glow-card">
            <span className="eyebrow">[09] LET&rsquo;S TALK</span>
            <h2 className="section-title" style={{ fontSize: 30 }}>
              Let's build something.
            </h2>
            <p className="section-lead">Open to internships, full-time roles and interesting collaborations.</p>
            <div className="contact-list">
              {items.map((it) => {
                const inner = (
                  <>
                    <it.icon size={18} className="ci" />
                    <div>
                      <span className="mono-label">{it.label}</span>
                      <strong>{it.value}</strong>
                    </div>
                    {it.href && <ExternalLink size={13} className="ext" />}
                  </>
                );
                return it.href ? (
                  <a key={it.label} className="contact-item glass" href={it.href} target="_blank" rel="noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div key={it.label} className="contact-item glass">{inner}</div>
                );
              })}
            </div>
            <a className="btn btn-primary lg" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
              <Download size={17} /> Download Resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <form className="form-card glass" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" placeholder="Your name"
                {...register("name", { required: "Please enter your name" })} />
              {errors.name && <span className="err">{errors.name.message}</span>}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@company.com"
                {...register("email", {
                  required: "Please enter your email",
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
                })} />
              {errors.email && <span className="err">{errors.email.message}</span>}
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Tell me about the role or project…"
                {...register("message", { required: "Please add a message" })} />
              {errors.message && <span className="err">{errors.message.message}</span>}
            </div>
            <button className="btn btn-primary" type="submit">
              <Send size={16} /> Send message
            </button>
            {sent && (
              <span className="form-ok">
                <CheckCircle2 size={15} /> Opening your mail app…
              </span>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
