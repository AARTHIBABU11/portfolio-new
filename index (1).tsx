import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Database,
  Download,
  ExternalLink,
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
  Trophy,
  X,
} from "lucide-react";

import { sendContactMessage } from "@/lib/contact.functions";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aarthi Babu — Java Full Stack Developer" },
      {
        name: "description",
        content:
          "Aarthi Babu is a Computer Science undergraduate at GCES, Srirangam, building full-stack web applications with Java, Spring Boot, React, and MySQL.",
      },
      { property: "og:title", content: "Aarthi Babu — Java Full Stack Developer" },
      {
        property: "og:description",
        content: "Computer Science undergraduate building practical full-stack applications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const submitMessage = useServerFn(sendContactMessage);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setFormStatus("");
    try {
      const result = await submitMessage({
        data: {
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
        },
      });
      if (result.ok) {
        form.reset();
        setFormStatus("Thanks — your message has been received.");
      } else {
        setFormStatus("Your message couldn't be saved just now. Please try again or email me directly.");
      }
    } catch {
      setFormStatus("Your message couldn't be saved just now. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Aarthi Babu, home">
            aarthi<span>.</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            {navItems.map((item) => (
              <a className="nav-link" href={item.href} key={item.label} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let’s talk <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span className="status-dot" /> Available for Java full-stack opportunities</p>
            <h1 id="hero-title">Hello, I’m<br /><span>Aarthi Babu.</span></h1>
            <p className="hero-role">Java Full Stack Developer <span className="role-divider">/</span> Computer Science Undergraduate</p>
            <p className="hero-summary">
              I build practical web applications with React.js, Spring Boot, REST APIs and MySQL—and bring a problem-solving mindset shaped by 400+ coding challenges.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/downloads/Aarthi-Babu-Resume.pdf" download="Aarthi-Babu-Resume.pdf">
                Download résumé <Download size={16} />
              </a>
              <a className="button button-quiet" href="#contact">Let’s connect <ArrowDownRight size={17} /></a>
            </div>
            <div className="hero-socials" aria-label="Professional profiles">
              <a href="https://github.com/AARTHIBABU11" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a>
              <a href="https://linkedin.com/in/aarthi-babu" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17} /></a>
              <a href="https://leetcode.com/aarthi2006" target="_blank" rel="noreferrer" aria-label="LeetCode profile"><Code2 size={17} /></a>
              <span className="social-rule" />
              <span className="social-caption">Trichy, India</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div className="portrait-frame">
              <div className="portrait-art" style={{ overflow: "hidden" }}>
                <img
                  src="/aarthi-new.jpeg"
                  alt="Portrait of Aarthi Babu"
                  width={1162}
                  height={1352}
                  fetchPriority="high"
                  style={{
                    position: "relative",
                    zIndex: 1,
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center 10%",
                    borderRadius: "inherit",
                  }}
                />
              </div>
            </div>
            <div className="portrait-caption"><span className="caption-line" /> CSE ’27 · GCES</div>
            <div className="float-tag"><span className="tag-mark">&lt;/&gt;</span><span>Java<br /><b>Full Stack</b></span></div>
            <div className="hero-index">01 <span>—</span> 04</div>
          </div>
          <a className="scroll-hint" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
        </section>

        <section className="about-section section-wrap section-block" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <p className="eyebrow"><span className="section-number">01</span> A little about me</p>
            <h2 id="about-title">Curious by nature.<br /><span>Builder by choice.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I’m a final-year Computer Science and Engineering undergraduate at the Government College of Engineering, Srirangam. I enjoy turning real-world needs into clear, useful software.
              </p>
              <p>
                My work spans the frontend-to-database journey: React interfaces, Spring Boot APIs, and MySQL-backed applications. I’m seeking a Java Full Stack Developer role and keep learning by building, collaborating, and solving problems.
              </p>
              <a className="text-link" href="#projects">Explore the work <ArrowRight size={16} /></a>
            </div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-icon"><GraduationCap size={18} /></span><span className="fact-label">Currently</span><strong>B.E. Computer Science</strong><small>GCES, Srirangam · 2023–2027</small></div>
              <div className="fact-card"><span className="fact-icon"><Code2 size={18} /></span><span className="fact-label">Problem solving</span><strong>400+ challenges solved</strong><small>Across LeetCode & GeeksforGeeks</small></div>
              <div className="fact-card"><span className="fact-icon"><MapPin size={18} /></span><span className="fact-label">Based in</span><strong>Trichy, Tamil Nadu</strong><small>India</small></div>
              <div className="fact-card"><span className="fact-icon"><Sparkles size={18} /></span><span className="fact-label">Focus</span><strong>Useful software, thoughtfully made</strong><small>Full-stack development · problem solving</small></div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap section-block" id="skills" aria-labelledby="skills-title">
          <div className="section-heading section-heading-row">
            <div><p className="eyebrow"><span className="section-number">02</span> The toolkit</p><h2 id="skills-title">Skills I <span>build with.</span></h2></div>
            <p className="heading-aside">Tools and concepts from my projects and studies.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.label}>
                  <div className="skill-card-heading"><span className="skill-icon"><Icon size={16} /></span><h3>{group.label}</h3></div>
                  <div className="skill-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="projects-section section-wrap section-block" id="projects" aria-labelledby="projects-title">
          <div className="section-heading section-heading-row">
            <div><p className="eyebrow"><span className="section-number">03</span> Selected projects</p><h2 id="projects-title">From idea to <span>implementation.</span></h2></div>
            <p className="heading-aside">A few things I’ve helped design, build, and lead.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-topline"><span className="project-number">{project.number}</span><span className="project-category">{project.category}</span><ArrowUpRight className="project-mark" size={19} /></div>
                <div className="project-content"><div><h3>{project.title}</h3><p>{project.description}</p></div><div className="project-links">
                  {project.repo && <a className="project-link" href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> Repository <ExternalLink size={13} /></a>}
                  <a className="project-link project-link-live" href={project.live} target="_blank" rel="noreferrer">{project.liveLabel} <ArrowUpRight size={15} /></a>
                </div></div>
                <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="achievements-section section-wrap section-block" id="achievements" aria-labelledby="achievements-title">
          <div className="section-heading section-heading-row">
            <div><p className="eyebrow"><span className="section-number">04</span> Milestones</p><h2 id="achievements-title">A few proud <span>moments.</span></h2></div>
            <p className="heading-aside">Recognition, curiosity, and showing up for a team.</p>
          </div>
          <div className="achievement-grid">
            <article className="achievement-card"><span className="achievement-icon"><Trophy size={20} /></span><span className="achievement-kicker">HACKATHON · TOP 1%</span><h3>Winner, Cipher AI Hackathon</h3><p>Recognized for an AI-powered solution to a real-world problem.</p><span className="achievement-arrow"><ArrowUpRight size={16} /></span></article>
            <article className="achievement-card"><span className="achievement-icon"><Award size={20} /></span><span className="achievement-kicker">FIRST PLACE</span><h3>Debugging Competition</h3><p>Placed first at the Government College of Technology.</p><span className="achievement-arrow"><ArrowUpRight size={16} /></span></article>
            <article className="achievement-card achievement-card-highlight"><span className="achievement-icon"><Code2 size={20} /></span><span className="achievement-kicker">STEADY PRACTICE</span><h3>400+ coding problems</h3><p>300+ on LeetCode and 100+ on GeeksforGeeks.</p><span className="achievement-arrow"><ArrowUpRight size={16} /></span></article>
            <article className="achievement-card"><span className="achievement-icon"><Check size={20} /></span><span className="achievement-kicker">TEAM LEAD</span><h3>Forge</h3><p>Coordinated development activities as the team lead.</p><span className="achievement-arrow"><ArrowUpRight size={16} /></span></article>
          </div>
          <div className="education-strip"><span className="education-icon"><GraduationCap size={20} /></span><div><span className="education-label">Education</span><strong>Government College of Engineering, Srirangam</strong><small>B.E. Computer Science and Engineering · 2023–2027</small></div><div className="education-score"><span>GPA</span><strong>8.00</strong></div><div className="education-secondary"><span>Class XII · CBSE</span><strong>80.6%</strong></div></div>
        </section>

        <section className="contact-section section-wrap section-block" id="contact" aria-labelledby="contact-title">
          <div className="contact-intro"><p className="eyebrow"><span className="section-number">05</span> Contact</p><h2 id="contact-title">Have something<br />in <span>mind?</span></h2><p className="contact-copy">I’m open to connecting about Java full-stack opportunities and thoughtful software projects.</p>
            <a className="contact-method" href="mailto:aarthi200611@gmail.com"><span className="contact-method-icon"><Mail size={17} /></span><span><small>Email me</small><strong>aarthi200611@gmail.com</strong></span><ArrowUpRight size={15} /></a>
            <a className="contact-method" href="tel:+916374460114"><span className="contact-method-icon"><Phone size={17} /></span><span><small>Call me</small><strong>+91 63744 60114</strong></span><ArrowUpRight size={15} /></a>
            <div className="contact-social-links"><a href="https://linkedin.com/in/aarthi-babu" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a><a href="https://github.com/AARTHIBABU11" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a></div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <p className="form-kicker">SEND A MESSAGE <span>—</span> I’LL BE IN TOUCH</p>
            <label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" type="text" placeholder="Name" autoComplete="name" minLength={1} maxLength={100} required />
            <label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={255} required />
            <label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" placeholder="A little about what you have in mind…" rows={5} minLength={1} maxLength={2000} required />
            <div className="honeypot" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" /></div>
            <div className="form-submit-row"><button className="button button-primary form-submit" type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"} <Send size={15} /></button><span className="form-privacy">Your details stay private.</span></div>
            <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
          </form>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="footer-wordmark" href="#home">aarthi<span>.</span></a><p>Designed &amp; Developed by Aarthi Babu</p><a className="back-to-top" href="#home">Back to top <ArrowUpRight size={14} /></a></footer>
      <div className="ambient-sparkle" aria-hidden="true"><ArrowDownRight size={15} /></div>
    </div>
  );
}
