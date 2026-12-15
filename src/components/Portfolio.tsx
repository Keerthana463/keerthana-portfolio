"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Award, Brain, Check, Code2, Download,
  Github, GraduationCap, Heart, Linkedin, Mail, MapPin, Menu, Phone, Send,
  Sparkles, X,
} from "lucide-react";
import { CustomCursor, ParticleField } from "@/components/Chrome";
import { PROFILE, PROJECTS, SKILLS } from "@/data/content";

const navigation = [
  ["About", "about"],
  ["Education", "education"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["GitHub", "github"],
  ["Contact", "contact"],
] as const;

const education = [
  {
    period: "2024 — 2028 · Ongoing",
    title: "B.Tech, Computer Science & Engineering",
    school: "ACS College of Engineering, Bengaluru",
    result: "CGPA 9.0 / 10",
    subjects: ["Data Structures", "Algorithms", "AI / ML", "OOP", "DBMS"],
  },
  {
    period: "2022 — 2024 · Completed",
    title: "Pre-University (PCMB)",
    school: "Chaitanya PU College, Bengaluru",
    result: "89%",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
  },
  {
    period: "2022 · Completed",
    title: "SSLC (10th Standard)",
    school: "Sri Vivekananda High School",
    result: "98.5%",
    subjects: ["School Topper", "Strong Fundamentals"],
  },
];

const research = [
  "Artificial Intelligence", "Machine Learning", "Computer Vision",
  "Generative AI", "Large Language Models", "Space Technology",
  "Cybersecurity", "Adaptive Learning", "Human–AI Interaction",
  "Software Engineering",
];

const achievements = [
  ["🏆", "9.0 CGPA", "Consistent academic performance in B.Tech Computer Science & Engineering."],
  ["🥇", "98.5% in SSLC", "Strong foundation built at Sri Vivekananda High School."],
  ["⭐", "89% in PCMB", "Completed Pre-University at Sri Chaitanya PU College."],
  ["🤖", "AI Chatbot", "Built a Python and NLP web application for natural-language query handling."],
  ["🧠", "CodebaseIQ", "Developing AI-assisted code understanding and change-impact analysis."],
  ["🌐", "Responsive Portfolio", "Designed and built a complete portfolio with accessible, mobile-first UI."],
];

const certificates = [
  {
    title: "Legacy Responsive Web Design V8",
    issuer: "freeCodeCamp",
    date: "October 13, 2026",
    file: "/certificates/freecodecamp-responsive-web-design.jpeg",
    download: "Keerthana-HM-freeCodeCamp-Responsive-Web-Design.jpeg",
  },
  {
    title: "Hacktoberfest 2026 Attendance",
    issuer: "Hacktoberfest · BMSCE IEEE Computer Society",
    date: "October 18, 2026",
    file: "/certificates/hacktoberfest-2026.jpeg",
    download: "Keerthana-HM-Hacktoberfest-2026.jpeg",
  },
  {
    title: "Unlox Edge — Web Development",
    issuer: "Unlox",
    date: "August 11, 2026",
    file: "/certificates/unlox-web-development.pdf",
    download: "Keerthana-HM-Unlox-Web-Development.pdf",
  },
  {
    title: "Programming in Java",
    issuer: "NPTEL · IIT Kharagpur",
    date: "Jul–Oct 2026 · 69%",
    file: "/certificates/nptel-programming-in-java.pdf",
    download: "Keerthana-HM-NPTEL-Programming-in-Java.pdf",
  },
];

const codingProfiles = [
  { icon: "🐙", name: "GitHub", handle: "@Keerthana463", detail: "Projects and source code", href: PROFILE.github },
  { icon: "🟠", name: "LeetCode", handle: "@keerthana-hm", detail: "Problem solving", href: "https://leetcode.com/keerthana-hm" },
  { icon: "🟤", name: "CodeChef", handle: "@keerthana-hm", detail: "Competitive programming", href: "https://www.codechef.com/" },
  { icon: "🟢", name: "HackerRank", handle: "@keerthana-hm", detail: "Coding practice", href: "https://www.hackerrank.com/" },
  { icon: "🟩", name: "GeeksforGeeks", handle: "@keerthana-hm", detail: "DSA learning", href: "https://www.geeksforgeeks.org/" },
  { icon: "🔵", name: "Codeforces", handle: "@keerthana-hm", detail: "Algorithmic challenges", href: "https://codeforces.com/" },
];

const timeline = [
  ["2024", "Started B.Tech in CSE", "Began the deep dive into computer science fundamentals."],
  ["2025", "Built AI & backend projects", "Shipped LLM-powered apps, REST APIs and ML experiments."],
  ["2026", "Seeking internships", "Applying engineering skills in a real-world team."],
  ["Future", "Research & impactful products", "Contribute to AI research and build software that matters."],
];

const roles = [
  "Software Developer",
  "AI / ML Engineer",
  "Backend Developer",
  "Full-Stack Developer",
  "Generative AI Enthusiast",
  "Problem Solver",
];

function SectionTitle({ number, eyebrow, title, lead }: {
  number: string;
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <div className="site-section-heading">
      <span className="site-kicker">{number} <i /> {eyebrow}</span>
      <h2>{title}</h2>
      <p>{lead}</p>
    </div>
  );
}

function SiteLink({ href, children, className = "" }: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={href} target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}>
      {children}
    </a>
  );
}

type GitHubStats = {
  repositories: number;
  stars: number;
  followers: number;
  languages: string[];
};

export function Portfolio({
  githubStats,
  githubError,
}: {
  githubStats: GitHubStats | null;
  githubError: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [deletingRole, setDeletingRole] = useState(false);

  const rotateRole = () => {
    setDeletingRole(false);
    setTypedRole("");
    setRoleIndex((index) => (index + 1) % roles.length);
  };

  useEffect(() => {
    const role = roles[roleIndex];
    let timer: number;

    if (!deletingRole && typedRole.length < role.length) {
      timer = window.setTimeout(() => setTypedRole(role.slice(0, typedRole.length + 1)), 90);
    } else if (!deletingRole) {
      timer = window.setTimeout(() => setDeletingRole(true), 1400);
    } else if (typedRole.length > 0) {
      timer = window.setTimeout(() => setTypedRole(role.slice(0, typedRole.length - 1)), 45);
    } else {
      timer = window.setTimeout(() => {
        setDeletingRole(false);
        setRoleIndex((index) => (index + 1) % roles.length);
      }, 280);
    }

    return () => window.clearTimeout(timer);
  }, [deletingRole, roleIndex, typedRole]);

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.get("name")}`);
    const body = encodeURIComponent(
      `${formData.get("message")}\n\nReply to: ${formData.get("email")}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site">
      <CustomCursor />
      <ParticleField />
      <header className="site-nav">
        <a className="site-brand" href="#home" aria-label="Keerthana home">
          <span className="site-brand-dot" /> Keerthana <span>.dev</span>
        </a>
        <nav className={menuOpen ? "site-nav-links open" : "site-nav-links"}>
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="site-talk" href="#contact">Let&apos;s talk</a>
        <button className="site-menu-button" onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main>
        <section className="site-hero" id="home">
          <div className="site-hero-copy">
            <div className="site-open-badge"><span /> Open to internships &amp; new-grad roles · 2026</div>
            <h1>Hi, I&apos;m<br /><span>Keerthana HM</span></h1>
            <button className="site-role" onClick={rotateRole} aria-label="Show another role">
              <span className="site-role-text">{typedRole}</span>
            </button>
            <p className="site-hero-lead">
              Third-year CS student turning ideas into intelligent, end-to-end software — and
              looking for the team where I can ship what&apos;s next.
            </p>
            <div className="site-hero-actions">
              <a className="site-button primary" href={PROFILE.resumeUrl} download="Keerthana-HM-Resume.pdf">
                <Download size={16} /> Download Resume
              </a>
              <a className="site-button" href="#projects"><span className="site-list-icon">≡</span> View Projects</a>
            </div>
            <div className="site-socials">
              <SiteLink href={PROFILE.github} className="site-social" ><Github size={19} /></SiteLink>
              <SiteLink href={PROFILE.linkedin} className="site-social"><Linkedin size={19} /></SiteLink>
              <a className="site-social" href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={18} /></a>
              <SiteLink href="https://leetcode.com/keerthana-hm" className="site-social"><Code2 size={18} /></SiteLink>
            </div>
          </div>
          <div className="site-portrait-wrap">
            <div className="site-portrait-ring site-ring-one" />
            <span className="site-orbit" aria-hidden="true"><i /></span>
            <span className="site-orbit site-orbit-two" aria-hidden="true"><i /></span>
            <img className="site-portrait" src={PROFILE.photo} alt="Portrait of Keerthana HM" />
          </div>
        </section>

        <section className="site-skills-ticker" aria-label="Skills">
          <div className="site-ticker-track">
            {[0, 1].map((repeat) => (
              <div className="site-ticker-group" key={repeat} aria-hidden={repeat === 1}>
                {["Python", "Java", "JavaScript", "HTML5 & CSS3", "React.js", "Node.js", "Express.js",
                  "REST APIs", "SQL & MongoDB", "Machine Learning", "Generative AI", "LLMs",
                  "Prompt Engineering", "Git & GitHub", "Docker", "Data Structures", "OOP"].map((item) => <span key={item}>{item}<i>✦</i></span>)}
              </div>
            ))}
          </div>
        </section>

        <section className="site-section" id="about">
          <SectionTitle number="01" eyebrow="ABOUT" title="Engineering with intent"
            lead="A quick introduction to who I am and how I work." />
          <div className="site-about-grid">
            <div className="site-about-copy">
              <p>I&apos;m a <strong>third-year Computer Science student</strong> specializing in artificial intelligence, machine learning, and software development.</p>
              <p>I build <strong>end-to-end Python and full-stack applications</strong>, integrate REST APIs, and develop AI-powered systems using large language models. My projects include an NLP chatbot, CodebaseIQ for code understanding and change impact analysis, and this responsive portfolio website.</p>
              <p>I&apos;m looking for Software Engineering and AI/ML internship opportunities where I can ship impactful products while continuously learning and growing.</p>
              <div className="site-values">
                {["Problem Solver", "Fast Learner", "Research-minded", "End-to-end builder"].map((value) =>
                  <span key={value}><Check size={13} /> {value}</span>)}
              </div>
            </div>
            <div className="site-stat-stack">
              {[["9/10", "CURRENT CGPA"], ["98.5%", "SSLC / 10TH SCORE"], ["3", "REAL-WORLD PROJECTS"]].map(([value, label]) =>
                <div className="site-stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}
            </div>
          </div>
        </section>

        <section className="site-section" id="education">
          <SectionTitle number="02" eyebrow="EDUCATION" title="Academic journey"
            lead="Where I've studied and what I've focused on." />
          <div className="site-education-list">
            {education.map((item, index) => (
              <article className="site-education-card" key={item.title}>
                <span className="site-education-icon">{index === 0 ? <GraduationCap /> : <Award />}</span>
                <div className="site-education-info">
                  <span className="site-card-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.school} <span>·</span> {item.result}</p>
                  <div className="site-chip-row">{item.subjects.map((subject) => <span key={subject}>{subject}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section" id="skills">
          <SectionTitle number="03" eyebrow="SKILLS" title="Technical toolkit"
            lead="Languages, frameworks and the fundamentals behind them." />
          <div className="site-skill-grid">
            {Object.entries(SKILLS).filter(([title]) => title !== "Databases").map(([title, group], index) => (
              <article className="site-skill-card" key={title}>
                <div className="site-skill-title"><span>{index === 0 ? <Code2 /> : index === 1 ? <Sparkles /> : <Brain />}</span><h3>{title}</h3></div>
                <div className="site-skill-items">
                  {group.items.map((skill) => {
                    const [name, percent] = skill.split(" · ");
                    return <div className="site-skill-item" key={skill}>
                      <div><span>{name}</span>{percent && <small>{percent}</small>}</div>
                      {percent && <i><b style={{ width: percent }} /></i>}
                    </div>;
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section" id="projects">
          <SectionTitle number="04" eyebrow="PROJECTS" title="Selected work"
            lead="Three projects from my resume, built across AI, NLP and full-stack development." />
          <div className="site-project-grid">
            {PROJECTS.slice(0, 3).map((project, index) => (
              <article className={`site-project-card project-${index + 1}`} key={project.name}>
                <div className="site-project-art">
                  <img src={project.image} alt={`${project.name} project preview`} />
                  <span className="site-project-tag">{project.status}</span>
                </div>
                <div className="site-project-body">
                  <span className="site-card-period">{project.kind}</span>
                  <h3>{project.name}</h3>
                  <p>{project.overview}</p>
                  <div className="site-chip-row">{project.tech.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  <div className="site-project-details">
                    <p><b>APPROACH</b>{project.strategy}</p>
                    <p><b>HIGHLIGHTS</b>{project.highlights.join(" · ")}</p>
                  </div>
                  <div className="site-project-links">
                    <SiteLink href={PROFILE.github}><Github size={15} /> GitHub <ArrowUpRight size={14} /></SiteLink>
                    <a href="#contact"><ArrowUpRight size={14} /> Discuss project</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section" id="experience">
          <SectionTitle number="05" eyebrow="EXPERIENCE" title="What I've worked on"
            lead="Hands-on engineering across AI, backend and applied research." />
          <div className="site-experience-list">
            {[
              ...PROJECTS.slice(0, 3).map((project, index) => ({
                period: project.status,
                title: project.name,
                technologies: project.tech.join(" · "),
                description: project.strategy,
              })),
              {
                period: "Foundation",
                title: "Full-stack & AI Development",
                technologies: "Python · React · Node.js · REST APIs · AI",
                description: "Across projects: full-stack development, REST API integration, NLP, prompt engineering and AI-powered software with clean, object-oriented design.",
              },
            ].map((item) => (
              <article className="site-experience-item" key={item.title}>
                <span className="site-experience-dot" />
                <span className="site-card-period">{item.period}</span>
                <h3>{item.title}</h3>
                <span className="site-exp-tech">{item.technologies}</span>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section" id="research">
          <SectionTitle number="06" eyebrow="RESEARCH" title="Research interests"
            lead="Areas I'm actively exploring and want to go deeper in." />
          <div className="site-research-grid">
            {research.map((interest, index) => (
              <div className="site-research-item" key={interest}>
                <span>{String(index + 1).padStart(2, "0")}</span><strong>{interest}</strong><ArrowUpRight size={15} />
              </div>
            ))}
          </div>
        </section>

        <section className="site-section" id="achievements">
          <SectionTitle number="07" eyebrow="ACHIEVEMENTS" title="Highlights & milestones"
            lead="Academic strength, verified learning, and practical projects that show how I work." />
          <div className="site-achievement-grid">
            {achievements.map(([icon, title, description]) => (
              <article className="site-achievement-card" key={title}>
                <span>{icon}</span><h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section" id="certifications">
          <SectionTitle number="08" eyebrow="CERTIFICATIONS" title="Learning & credentials"
            lead="Verified certificates from my learning and technical activities." />
          <div className="site-certificate-grid">
            {certificates.map((certificate) => (
              <a className="site-certificate" href={certificate.file}
                download={certificate.download} key={certificate.title}>
                <span><Award size={19} /></span>
                <strong>{certificate.title}</strong>
                <p>{certificate.issuer} · {certificate.date}</p>
                <span className="site-certificate-link">Download certificate <ArrowUpRight size={13} /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="site-section" id="coding-profiles">
          <SectionTitle number="09" eyebrow="CODING PROFILES" title="Where I practice"
            lead="Verified profiles for source code, problem solving and technical practice." />
          <div className="site-profile-grid">
            {codingProfiles.map((profile) => (
              <SiteLink href={profile.href} className="site-profile-card" key={profile.name}>
                <span className="site-profile-emoji">{profile.icon}</span>
                <span className="site-profile-name">{profile.name}</span>
                <span className="site-profile-handle">{profile.handle}</span>
                <span className="site-profile-detail">{profile.detail}</span>
                <span className="site-profile-link">View profile <ArrowRight size={14} /></span>
              </SiteLink>
            ))}
          </div>
        </section>

        <section className="site-section" id="github">
          <SectionTitle number="10" eyebrow="GITHUB" title="Live GitHub stats"
            lead="Live activity from my GitHub account." />
          <div className="site-github-stats">
            {githubError ? (
              <p className="site-github-error">{githubError}</p>
            ) : githubStats ? (
              <>
                <div className="site-github-summary">
                  <span>GitHub profile</span>
                  <strong>@Keerthana463</strong>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    View GitHub <ArrowUpRight size={14} />
                  </a>
                </div>
                <div className="site-github-metrics">
                  <div><strong>{githubStats.repositories}</strong><span>Repositories</span></div>
                  <div><strong>{githubStats.stars}</strong><span>Stars</span></div>
                  <div><strong>{githubStats.followers}</strong><span>Followers</span></div>
                </div>
                <div className="site-github-languages">
                  <span>Top languages</span>
                  <div>{githubStats.languages.map((language) => <b key={language}>{language}</b>)}</div>
                </div>
              </>
            ) : null}
          </div>
        </section>

        <section className="site-section" id="timeline">
          <SectionTitle number="11" eyebrow="TIMELINE" title="The road so far & ahead"
            lead="From foundations to future goals." />
          <div className="site-timeline">
            {timeline.map(([year, title, description]) => (
              <article className="site-timeline-item" key={year}>
                <span>{year}</span><div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="site-section" id="testimonials">
          <SectionTitle number="12" eyebrow="HOW I WORK" title="Built for real-world teams"
            lead="The principles I bring to internships, collaborations and engineering work." />
          <div className="site-testimonial-grid">
            <blockquote><span>01</span><p>I learn quickly, communicate clearly, and turn requirements into working software with clean, maintainable implementation.</p><footer>Ownership · Curiosity · Delivery</footer></blockquote>
            <blockquote><span>02</span><p>I focus on end-to-end outcomes: understand the problem, build the solution, test the behavior, and improve from feedback.</p><footer>Problem solving · Testing · Iteration</footer></blockquote>
          </div>
        </section>

        <section className="site-extra-grid">
          <article className="site-extra-card">
            <span className="site-kicker">OPPORTUNITIES</span><h2>Open to internships</h2>
            <p>Interested in software engineering, AI/ML, full-stack development and collaborative product teams.</p>
            <a href="#contact">Discuss an opportunity <ArrowRight size={15} /></a>
          </article>
          <article className="site-extra-card newsletter">
            <span className="site-kicker">CONNECT</span><h2>Let&apos;s build together</h2>
            <p>View my source code, connect on LinkedIn, or send a message about an internship or project.</p>
            <div className="site-extra-actions">
              <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            </div>
          </article>
        </section>

        <section className="site-section site-contact-section" id="contact">
          <SectionTitle number="13" eyebrow="CONTACT" title="Let's build something"
            lead="Open to internships, full-time roles and interesting collaborations." />
          <div className="site-contact-grid">
            <div className="site-contact-info">
              {[
                [<Mail key="email" />, "EMAIL", PROFILE.email, `mailto:${PROFILE.email}`],
                [<Phone key="phone" />, "PHONE", "+91 83105 27828", `tel:${PROFILE.phone.replace(/\s/g, "")}`],
                [<Linkedin key="linkedin" />, "LINKEDIN", "/in/keerthana-hm", PROFILE.linkedin],
                [<Github key="github" />, "GITHUB", "/Keerthana463", PROFILE.github],
                [<MapPin key="location" />, "LOCATION", PROFILE.location, "#contact"],
              ].map(([icon, label, value, href]) => (
                <a className="site-contact-item" href={href as string} key={label as string}>
                  <span>{icon}</span><span><small>{label}</small><strong>{value}</strong></span><ArrowUpRight size={15} />
                </a>
              ))}
              <a className="site-button primary site-contact-resume" href={PROFILE.resumeUrl} download="Keerthana-HM-Resume.pdf">
                <Download size={16} /> Download Resume
              </a>
            </div>
            <form className="site-contact-form" onSubmit={submitContact}>
              <label>NAME<input name="name" type="text" placeholder="Your name" required /></label>
              <label>EMAIL<input name="email" type="email" placeholder="you@example.com" required /></label>
              <label>MESSAGE<textarea name="message" rows={5} placeholder="Tell me about your opportunity or idea..." required /></label>
              <button className="site-button primary" type="submit"><Send size={15} /> Send message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="site-brand" href="#home"><span className="site-brand-dot" /> Keerthana <span>.dev</span></a>
        <p>“Building intelligent software that creates meaningful impact.”</p>
        <span>© 2026 Keerthana HM · Designed &amp; built with care. <Heart size={13} /></span>
      </footer>
    </div>
  );
}
