import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  Eye,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

import AchievementsSection from "@/components/AchievementsSection";
import { siteConfig } from "@/config/site";
import { submitContactMessage } from "@/lib/contact";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const skillGroups = [
  { label: "Languages", icon: Code2, skills: ["Java", "Python", "JavaScript"] },
  { label: "Frontend", icon: Terminal, skills: ["React.js", "HTML5", "CSS3", "Responsive Web Design"] },
  {
    label: "Backend & data",
    icon: Database,
    skills: ["Spring Boot", "Spring Data JPA", "FastAPI", "RESTful APIs", "MySQL", "Authentication"],
  },
  {
    label: "Core concepts",
    icon: BookOpen,
    skills: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems"],
  },
  {
    label: "Tools",
    icon: Sparkles,
    skills: ["Git", "GitHub", "Vercel", "Netlify", "Cursor", "v0", "Gumloop", "Antigravity"],
  },
];

const projects = [
  {
    number: "01",
    category: "JAVA FULL STACK · TEAM PROJECT",
    title: "GCES Placement Website",
    description:
      "Built placement modules that help the Placement Officer share job drives across all six departments, with eligibility-based routing and student profile management.",
    stack: ["Java", "Spring Boot", "React.js"],
    live: "https://placement.gces.net.in",
    liveLabel: "Visit website",
  },
  {
    number: "02",
    category: "FULL STACK APPLICATION",
    title: "Hospital Management System",
    description:
      "A connected system for patients, doctors, appointments, and medical records—with role-based dashboards, authentication, prescriptions, and billing.",
    stack: ["React.js", "Spring Boot", "Spring Data JPA", "MySQL"],
    live: "https://hospital-management-frontend-three-dun.vercel.app/",
    repo: "https://github.com/AARTHIBABU11/hospital-management",
    liveLabel: "Live demo",
  },
  {
    number: "03",
    category: "AI EVENT DESIGN · 74 PARTICIPANTS",
    title: "Prompt Theory",
    description:
      "Designed two AI challenges—AI-Lying and The Hidden Mystery—then led the event end to end, coordinating the participants, challenges, and event flow.",
    stack: ["AI event design", "Strategic prompting", "Event leadership"],
    live: "https://prompt-theory-gces.vercel.app/",
    liveLabel: "View project",
  },
];

interface FormFeedback {
  mode: "idle" | "sent" | "fallback" | "error";
  message: string;
  mailtoUrl?: string;
  plainText?: string;
}

const sectionIndexMap: Record<string, string> = {
  home: "01",
  about: "01",
  skills: "02",
  projects: "03",
  achievements: "04",
  contact: "05",
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback>({ mode: "idle", message: "" });

  const hasPortrait = Boolean(siteConfig.profileImageUrl) && !portraitFailed;

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowBackTop(y > 520);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealNodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (revealNodes.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    revealNodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setResumeNotice(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-lock", menuOpen);
    return () => document.body.classList.remove("nav-lock");
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleResumeClick() {
    if (!siteConfig.resumeUrl) {
      setResumeNotice((prev) => !prev);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setCopied(false);
    setFeedback({ mode: "idle", message: "" });

    try {
      const result = await submitContactMessage({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        message: String(data.get("message") ?? ""),
        website: String(data.get("website") ?? ""),
      });

      if (result.mode === "sent") {
        form.reset();
        setFeedback({ mode: "sent", message: result.message });
      } else if (result.mode === "fallback") {
        setFeedback({
          mode: "fallback",
          message: result.message,
          mailtoUrl: result.mailtoUrl,
          plainText: result.plainText,
        });
      } else {
        setFeedback({ mode: "error", message: result.message });
      }
    } finally {
      setSending(false);
    }
  }

  async function handleCopyMessage() {
    if (!feedback.plainText) return;
    try {
      await navigator.clipboard.writeText(feedback.plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = feedback.plainText;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  }

  return (
    <div className="portfolio-shell">
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-glow ambient-glow-top" />
        <div className="ambient-glow ambient-glow-mid" />
        <div className="ambient-grid" />
      </div>

      <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
        <div className="header-inner">
          <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Aarthi Babu, home">
            aarthi<span>.</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav
            id="main-navigation"
            className={menuOpen ? "main-nav is-open" : "main-nav"}
            aria-label="Main navigation"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  className={isActive ? "nav-link is-active" : "nav-link"}
                  href={item.href}
                  key={item.label}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let’s talk <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
        {menuOpen && (
          <button
            type="button"
            className="nav-backdrop"
            aria-label="Close navigation menu"
            onClick={closeMenu}
          />
        )}
      </header>

      <main>
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              Available for Java full-stack opportunities
            </p>
            <h1 id="hero-title">
              Hello, I’m
              <br />
              <span>Aarthi Babu.</span>
            </h1>
            <p className="hero-role">
              Java Full Stack Developer <span className="role-divider">/</span> Computer Science
              Undergraduate
            </p>
            <p className="hero-summary">
              I build practical web applications with React.js, Spring Boot, REST APIs and
              MySQL—and bring a problem-solving mindset shaped by 400+ coding challenges.
            </p>

            <div className="hero-actions">
              {siteConfig.resumeUrl ? (
                <>
                  <a
                    className="button button-primary"
                    href={siteConfig.resumeUrl}
                    download={siteConfig.resumeFileName}
                  >
                    Download résumé <Download size={16} />
                  </a>
                  <a
                    className="button button-quiet"
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View résumé <Eye size={16} />
                  </a>
                </>
              ) : (
                <button
                  className="button button-primary"
                  type="button"
                  onClick={handleResumeClick}
                  aria-expanded={resumeNotice}
                >
                  Download résumé <Download size={16} />
                </button>
              )}
              <a className="button button-quiet" href="#contact">
                Let’s connect <ArrowDownRight size={17} />
              </a>
            </div>

            {resumeNotice && (
              <div className="inline-notice" role="status" aria-live="polite">
                <p>
                  The résumé PDF isn’t bundled in this preview yet. You can{" "}
                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Résumé Request — Aarthi Babu")}`}
                  >
                    request it via email
                  </a>
                  , or place it at <code>public/downloads/{siteConfig.resumeFileName}</code> to
                  enable instant downloads.
                </p>
                <button
                  type="button"
                  className="notice-close"
                  aria-label="Dismiss résumé notice"
                  onClick={() => setResumeNotice(false)}
                >
                  <X size={14} />
                </button>
              </div>
            )}

            <div className="hero-socials" aria-label="Professional profiles">
              <a
                href="https://github.com/AARTHIBABU11"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href="https://linkedin.com/in/aarthi-babu"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="https://leetcode.com/aarthi2006"
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode profile"
                title="LeetCode"
              >
                <Code2 size={17} />
              </a>
              <span className="social-rule" />
              <span className="social-caption">Trichy, India</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-orbit orbit-one" aria-hidden="true" />
            <div className="portrait-orbit orbit-two" aria-hidden="true" />
            <div className="portrait-frame">
              <div className={hasPortrait ? "portrait-art has-photo" : "portrait-art"}>
                {hasPortrait ? (
                  <img
                    src={siteConfig.profileImageUrl ?? undefined}
                    alt={siteConfig.profileImageAlt}
                    width={1162}
                    height={1352}
                    fetchPriority="high"
                    onError={() => setPortraitFailed(true)}
                  />
                ) : (
                  <div
                    className="portrait-placeholder"
                    role="img"
                    aria-label="Monogram placeholder for Aarthi Babu's portrait"
                  >
                    <div className="placeholder-mesh" aria-hidden="true" />
                    <div className="placeholder-ring" aria-hidden="true" />
                    <div className="placeholder-monogram" aria-hidden="true">
                      <span>A</span>
                      <span className="monogram-accent">B</span>
                    </div>
                    <p className="placeholder-label">Portrait placeholder</p>
                    <span className="placeholder-hint">public/aarthi-new.jpeg</span>
                  </div>
                )}
              </div>
            </div>
            <div className="portrait-caption">
              <span className="caption-line" /> CSE ’27 · GCES
            </div>
            <div className="float-tag">
              <span className="tag-mark">&lt;/&gt;</span>
              <span>
                Java
                <br />
                <b>Full Stack</b>
              </span>
            </div>
            <div className="hero-index" aria-hidden="true">
              {sectionIndexMap[activeSection] ?? "01"} <span>—</span> 05
            </div>
          </div>

          <a className="scroll-hint" href="#about">
            <span>Scroll to explore</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="about-section section-wrap section-block" id="about" aria-labelledby="about-title">
          <div className="section-heading" data-reveal>
            <p className="eyebrow">
              <span className="section-number">01</span> A little about me
            </p>
            <h2 id="about-title">
              Curious by nature.
              <br />
              <span>Builder by choice.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-copy" data-reveal>
              <p>
                I’m a final-year Computer Science and Engineering undergraduate at the Government
                College of Engineering, Srirangam. I enjoy turning real-world needs into clear,
                useful software.
              </p>
              <p>
                My work spans the frontend-to-database journey: React interfaces, Spring Boot APIs,
                and MySQL-backed applications. I’m seeking a Java Full Stack Developer role and keep
                learning by building, collaborating, and solving problems.
              </p>
              <a className="text-link" href="#projects">
                Explore the work <ArrowRight size={16} />
              </a>
            </div>

            <div className="about-facts" data-reveal>
              <div className="fact-card">
                <span className="fact-icon">
                  <GraduationCap size={18} />
                </span>
                <span className="fact-label">Currently</span>
                <strong>B.E. Computer Science</strong>
                <small>GCES, Srirangam · 2023–2027</small>
              </div>
              <div className="fact-card">
                <span className="fact-icon">
                  <Code2 size={18} />
                </span>
                <span className="fact-label">Problem solving</span>
                <strong>400+ challenges solved</strong>
                <small>Across LeetCode &amp; GeeksforGeeks</small>
              </div>
              <div className="fact-card">
                <span className="fact-icon">
                  <MapPin size={18} />
                </span>
                <span className="fact-label">Based in</span>
                <strong>Trichy, Tamil Nadu</strong>
                <small>India</small>
              </div>
              <div className="fact-card">
                <span className="fact-icon">
                  <Sparkles size={18} />
                </span>
                <span className="fact-label">Focus</span>
                <strong>Useful software, thoughtfully made</strong>
                <small>Full-stack development · problem solving</small>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap section-block" id="skills" aria-labelledby="skills-title">
          <div className="section-heading section-heading-row" data-reveal>
            <div>
              <p className="eyebrow">
                <span className="section-number">02</span> The toolkit
              </p>
              <h2 id="skills-title">
                Skills I <span>build with.</span>
              </h2>
            </div>
            <p className="heading-aside">Tools and concepts from my projects and studies.</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.label} data-reveal>
                  <div className="skill-card-heading">
                    <span className="skill-icon">
                      <Icon size={16} />
                    </span>
                    <h3>{group.label}</h3>
                  </div>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="proof-strip" aria-label="Problem solving proof of skills" data-reveal>
            <div className="proof-header">
              <span className="proof-badge">
                <Terminal size={14} /> Proof of skills · Problem solving
              </span>
              <p>Consistent DSA and coding practice backing my full-stack development work.</p>
            </div>
            <div className="proof-cards">
              <div className="proof-card proof-card-total">
                <span className="proof-stat">400+</span>
                <div>
                  <strong>Coding problems solved</strong>
                  <small>LeetCode &amp; GeeksforGeeks combined</small>
                </div>
              </div>

              <a
                className="proof-card proof-card-link"
                href={siteConfig.proofLinks.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="proof-stat">300+</span>
                <div className="proof-card-body">
                  <strong>LeetCode</strong>
                  <small>leetcode.com/aarthi2006</small>
                </div>
                <span className="proof-action">
                  Verify <ArrowUpRight size={14} />
                </span>
              </a>

              {siteConfig.proofLinks.gfgUrl ? (
                <a
                  className="proof-card proof-card-link"
                  href={siteConfig.proofLinks.gfgUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="proof-stat">100+</span>
                  <div className="proof-card-body">
                    <strong>GeeksforGeeks</strong>
                    <small>Problem-solving profile</small>
                  </div>
                  <span className="proof-action">
                    Verify <ArrowUpRight size={14} />
                  </span>
                </a>
              ) : (
                <div className="proof-card">
                  <span className="proof-stat">100+</span>
                  <div className="proof-card-body">
                    <strong>GeeksforGeeks</strong>
                    <small>DSA &amp; core programming practice</small>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="projects-section section-wrap section-block" id="projects" aria-labelledby="projects-title">
          <div className="section-heading section-heading-row" data-reveal>
            <div>
              <p className="eyebrow">
                <span className="section-number">03</span> Selected projects
              </p>
              <h2 id="projects-title">
                From idea to <span>implementation.</span>
              </h2>
            </div>
            <p className="heading-aside">A few things I’ve helped design, build, and lead.</p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number} data-reveal>
                <div className="project-topline">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                  <ArrowUpRight className="project-mark" size={19} aria-hidden="true" />
                </div>
                <div className="project-content">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="project-links">
                    {project.repo && (
                      <a
                        className="project-link"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github size={15} /> Repository <ExternalLink size={13} />
                      </a>
                    )}
                    <a
                      className="project-link project-link-live"
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.liveLabel} <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
                <div className="project-stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <AchievementsSection />

        <section className="contact-section section-wrap section-block" id="contact" aria-labelledby="contact-title">
          <div className="contact-intro" data-reveal>
            <p className="eyebrow">
              <span className="section-number">05</span> Contact
            </p>
            <h2 id="contact-title">
              Have something
              <br />
              in <span>mind?</span>
            </h2>
            <p className="contact-copy">
              I’m open to connecting about Java full-stack opportunities and thoughtful software
              projects.
            </p>

            <a className="contact-method" href={`mailto:${siteConfig.email}`}>
              <span className="contact-method-icon">
                <Mail size={17} />
              </span>
              <span className="contact-method-text">
                <small>Email me</small>
                <strong>{siteConfig.email}</strong>
              </span>
              <ArrowUpRight className="contact-method-arrow" size={15} />
            </a>

            <a className="contact-method" href={siteConfig.phoneHref}>
              <span className="contact-method-icon">
                <Phone size={17} />
              </span>
              <span className="contact-method-text">
                <small>Call me</small>
                <strong>{siteConfig.phoneDisplay}</strong>
              </span>
              <ArrowUpRight className="contact-method-arrow" size={15} />
            </a>

            <div className="contact-social-links">
              <a href="https://linkedin.com/in/aarthi-babu" target="_blank" rel="noreferrer">
                <Linkedin size={15} /> LinkedIn
              </a>
              <a href="https://github.com/AARTHIBABU11" target="_blank" rel="noreferrer">
                <Github size={15} /> GitHub
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} data-reveal>
            <p className="form-kicker">
              SEND A MESSAGE <span>—</span> I’LL BE IN TOUCH
            </p>
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Name"
              autoComplete="name"
              minLength={1}
              maxLength={100}
              required
            />
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              maxLength={255}
              required
            />
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="A little about what you have in mind…"
              rows={5}
              minLength={1}
              maxLength={2000}
              required
            />
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="form-submit-row">
              <button className="button button-primary form-submit" type="submit" disabled={sending}>
                {sending ? "Sending…" : "Send message"} <Send size={15} />
              </button>
              <span className="form-privacy">Your details stay private.</span>
            </div>

            {feedback.mode !== "idle" && (
              <div
                className={`form-status-box is-${feedback.mode}`}
                role="status"
                aria-live="polite"
              >
                <p className="form-status">{feedback.message}</p>
                {feedback.mode === "fallback" && feedback.mailtoUrl && (
                  <div className="form-fallback-actions">
                    <a className="fallback-btn fallback-btn-primary" href={feedback.mailtoUrl}>
                      <Mail size={14} /> Open in email app
                    </a>
                    <button
                      type="button"
                      className="fallback-btn"
                      onClick={handleCopyMessage}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "Copied!" : "Copy message"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </form>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-wordmark" href="#home">
          aarthi<span>.</span>
        </a>
        <p>Designed &amp; Developed by Aarthi Babu</p>
        <a className="back-to-top" href="#home">
          Back to top <ArrowUpRight size={14} />
        </a>
      </footer>

      <a
        className={showBackTop ? "floating-top is-visible" : "floating-top"}
        href="#home"
        aria-label="Scroll back to top"
      >
        <ArrowUp size={16} />
      </a>
    </div>
  );
}
