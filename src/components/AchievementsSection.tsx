import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Calendar,
  Crown,
  Expand,
  GraduationCap,
  Lightbulb,
  Medal,
  Sparkles,
  Terminal,
  Trophy,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

import { siteConfig } from "@/config/site";

interface CompetitionAchievement {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badgeLabel: string;
  icon: LucideIcon;
  watermarkIcon: LucideIcon;
  summary: string;
  projectLabel?: string;
  details: string[];
  highlights: string[];
  photo: {
    src: string;
    alt: string;
    caption: string;
    fitMode: "cover" | "contain-ambient";
    objectPosition?: string;
  };
  proofUrl: string | null;
}

interface RoleAchievement {
  id: string;
  title: string;
  roleBadge: string;
  category: string;
  icon: LucideIcon;
  watermarkIcon: LucideIcon;
  accent: "cyan" | "indigo";
  description: string;
  highlights: string[];
}

const stats = [
  { value: "3", label: "Major Competition Wins", icon: Trophy },
  { value: "2", label: "Leadership & Event Roles", icon: Users },
  { value: "1", label: "Hackathon Victory", icon: Sparkles },
];

const competitionAchievements: CompetitionAchievement[] = [
  {
    id: "cipherlab",
    title: "CipherLab AI Hackathon",
    subtitle: "First hackathon participation · Cash prize winner",
    category: "AI HACKATHON",
    badgeLabel: "1st Place Winner",
    icon: Trophy,
    watermarkIcon: Trophy,
    projectLabel: "Project: GAIA — AI-powered Sustainability Intelligence Platform",
    summary:
      "Secured first place in my very first hackathon and received cash prizes for building an end-to-end AI solution that analyzes environmental reports, extracts key metrics, detects potential fraud, and enables citizens to report violations using voice, text, and images.",
    details: [
      "First hackathon participation and first-place victory",
      "AI-powered real-world sustainability solution",
      "Multi-technology & multimodal integration",
    ],
    highlights: ["1st Place", "Cash Prize", "GAIA AI Platform", "Innovation"],
    photo: {
      src: "/achievements/cipherlab-hackathon.jpg",
      alt: "CipherLab AI Hackathon first place award presentation",
      caption: "CipherLab AI Hackathon — 1st Place Award Ceremony",
      fitMode: "cover",
      objectPosition: "62% 38%",
    },
    proofUrl: siteConfig.proofLinks.cipherCertificateUrl,
  },
  {
    id: "techinnova",
    title: "TechInnova",
    subtitle: "National-level inter-symposium",
    category: "NATIONAL SYMPOSIUM",
    badgeLabel: "Winner",
    icon: Lightbulb,
    watermarkIcon: Medal,
    summary:
      "Secured the winning position at TechInnova, a national-level inter-symposium showcasing technical innovation, creativity, presentation skills, and practical problem-solving.",
    details: [
      "Tech Showcase — presented an innovative project idea, its real-world application, and technical approach",
      "Mission Output — demonstrated creativity and practical problem-solving",
      "Blockchain Project Presentation — barcode-based blockchain solution for fake-product traceability and verification",
    ],
    highlights: ["Tech Showcase", "Mission Output", "Blockchain Solution"],
    photo: {
      src: "/achievements/techinnova-symposium.jpg",
      alt: "Aarthi Babu holding the TechInnova Winner shield and certificate",
      caption: "TechInnova — National-Level Inter-Symposium Winner",
      fitMode: "contain-ambient",
      objectPosition: "center center",
    },
    proofUrl: null,
  },
  {
    id: "trace-and-terminate",
    title: "Trace and Terminate",
    subtitle: "Government College of Technology, Coimbatore",
    category: "DEBUGGING COMPETITION",
    badgeLabel: "Winner",
    icon: Terminal,
    watermarkIcon: Award,
    summary:
      "Secured the Winner position in the Trace and Terminate debugging competition, testing logical thinking, debugging accuracy, and problem-solving under time pressure.",
    details: [
      "Received a cash prize for winning performance",
      "Our college secured the Overall Trophy",
      "Also participated in Logic Rush and Code Quest technical events",
    ],
    highlights: ["Cash Prize", "Overall Trophy", "Logic Rush", "Code Quest"],
    photo: {
      src: "/achievements/trace-and-terminate.jpg",
      alt: "Aarthi Babu winning Trace and Terminate on stage at GCT Coimbatore",
      caption: "Trace and Terminate — Winner at GCT Coimbatore",
      fitMode: "cover",
      objectPosition: "center 48%",
    },
    proofUrl: siteConfig.proofLinks.debuggingCertificateUrl,
  },
];

const leadershipRoles: RoleAchievement[] = [
  {
    id: "prompt-theory",
    title: "Prompt Theory",
    roleBadge: "Event Coordinator",
    category: "EVENT EXECUTION",
    icon: Calendar,
    watermarkIcon: Sparkles,
    accent: "cyan",
    description:
      "Served as an Event Coordinator for Prompt Theory, driving structured organization, clear communication, teamwork, and smooth end-to-end event execution.",
    highlights: ["Event Coordination", "Teamwork", "Communication", "Organization & Execution"],
  },
  {
    id: "forge",
    title: "Forge",
    roleBadge: "Team Lead",
    category: "LEADERSHIP ROLE",
    icon: Crown,
    watermarkIcon: Users,
    accent: "indigo",
    description:
      "Served as a Team Lead at Forge, taking ownership of collaboration, sprint coordination, shared responsibility, and guiding the team forward effectively.",
    highlights: ["Leadership", "Team Collaboration", "Coordination", "Responsibility"],
  },
];

export default function AchievementsSection() {
  const [lightbox, setLightbox] = useState<CompetitionAchievement["photo"] | null>(null);

  useEffect(() => {
    if (!lightbox) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightbox(null);
      }
    }

    document.body.classList.add("nav-lock");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("nav-lock");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox]);

  return (
    <section
      className="achievements-section hall-section section-wrap section-block"
      id="achievements"
      aria-labelledby="achievements-title"
    >
      <div className="hall-bg-orb hall-bg-orb-left" aria-hidden="true" />
      <div className="hall-bg-orb hall-bg-orb-right" aria-hidden="true" />

      <div className="hall-heading-wrap" data-reveal>
        <p className="eyebrow hall-eyebrow">
          <span className="section-number">04</span> Turning Ideas Into Impact
        </p>
        <h2 id="achievements-title" className="hall-title">
          Achievements &amp; <span>Recognition.</span>
        </h2>
        <p className="hall-subtitle">
          A curated showcase of hackathon victories, national-level wins, debugging excellence, and
          leadership roles.
        </p>
        <div className="hall-divider" aria-hidden="true">
          <span className="hall-divider-glow" />
        </div>
      </div>

      <div className="hall-stats" aria-label="Achievement summary" data-reveal>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="hall-stat-card" key={stat.label}>
              <span className="hall-stat-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <div className="hall-stat-text">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hall-subhead" data-reveal>
        <span className="hall-subhead-line" aria-hidden="true" />
        <p>Competition Victories</p>
        <span className="hall-subhead-line" aria-hidden="true" />
      </div>

      <div className="hall-victory-grid">
        {competitionAchievements.map((item, idx) => {
          const Icon = item.icon;
          const Watermark = item.watermarkIcon;

          return (
            <article
              className="victory-card"
              key={item.id}
              data-reveal
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <div className="victory-card-inner">
                <button
                  type="button"
                  className={
                    item.photo.fitMode === "contain-ambient"
                      ? "victory-photo-wrap is-ambient-contain"
                      : "victory-photo-wrap"
                  }
                  onClick={() => setLightbox(item.photo)}
                  aria-label={`View full photo for ${item.title}`}
                >
                  <span className="photo-aura" aria-hidden="true" />
                  <span className="photo-corner photo-corner-tl" aria-hidden="true" />
                  <span className="photo-corner photo-corner-tr" aria-hidden="true" />
                  <span className="photo-corner photo-corner-bl" aria-hidden="true" />
                  <span className="photo-corner photo-corner-br" aria-hidden="true" />

                  {item.photo.fitMode === "contain-ambient" && (
                    <img
                      className="victory-photo-backdrop"
                      src={item.photo.src}
                      alt=""
                      aria-hidden="true"
                    />
                  )}

                  <img
                    className="victory-photo"
                    src={item.photo.src}
                    alt={item.photo.alt}
                    loading="lazy"
                    style={{ objectPosition: item.photo.objectPosition ?? "center center" }}
                  />

                  <span className="victory-photo-sheen" aria-hidden="true" />
                  <span className="victory-photo-vignette" aria-hidden="true" />

                  <span className="victory-winner-badge">
                    <Trophy size={12} aria-hidden="true" /> {item.badgeLabel}
                  </span>

                  <span className="victory-expand-hint" aria-hidden="true">
                    <Expand size={13} />
                  </span>
                </button>

                <div className="victory-body">
                  <span className="card-watermark" aria-hidden="true">
                    <Watermark size={96} strokeWidth={1.1} />
                  </span>

                  <div className="victory-top">
                    <div className="hall-icon-orb" aria-hidden="true">
                      <Icon size={21} />
                    </div>
                    <div className="victory-meta">
                      <span className="victory-kicker">{item.category}</span>
                      <h3>{item.title}</h3>
                      <p className="victory-subtitle">{item.subtitle}</p>
                    </div>
                  </div>

                  {item.projectLabel && <p className="victory-project-pill">{item.projectLabel}</p>}

                  <p className="victory-summary">{item.summary}</p>

                  <ul className="victory-details">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>

                  <div className="victory-tags">
                    {item.highlights.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {item.proofUrl && (
                    <a
                      className="achievement-proof-link"
                      href={item.proofUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View certificate <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="hall-subhead hall-subhead-roles" data-reveal>
        <span className="hall-subhead-line" aria-hidden="true" />
        <p>Leadership &amp; Event Coordination</p>
        <span className="hall-subhead-line" aria-hidden="true" />
      </div>

      <div className="hall-role-grid">
        {leadershipRoles.map((role, idx) => {
          const Icon = role.icon;
          const Watermark = role.watermarkIcon;

          return (
            <article
              className={`role-card is-${role.accent}`}
              key={role.id}
              data-reveal
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <span className="card-watermark role-watermark" aria-hidden="true">
                <Watermark size={110} strokeWidth={1.05} />
              </span>

              <div className="role-card-head">
                <div className={`hall-icon-orb role-orb is-${role.accent}`} aria-hidden="true">
                  <Icon size={22} />
                </div>
                <div className="role-title-wrap">
                  <span className="role-kicker">{role.category}</span>
                  <h3>{role.title}</h3>
                </div>
                <span className={`role-pill is-${role.accent}`}>{role.roleBadge}</span>
              </div>

              <p className="role-description">{role.description}</p>

              <div className="role-tags">
                {role.highlights.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <div className="education-strip hall-education" data-reveal>
        <span className="education-icon">
          <GraduationCap size={20} />
        </span>
        <div className="education-main">
          <span className="education-label">Education</span>
          <strong>Government College of Engineering, Srirangam</strong>
          <small>B.E. Computer Science and Engineering · 2023–2027</small>
        </div>
        <div className="education-scores">
          <div className="education-score">
            <span>GPA</span>
            <strong>8.00</strong>
          </div>
          <div className="education-secondary">
            <span>Class XII · CBSE</span>
            <strong>80.6%</strong>
          </div>
        </div>
      </div>

      {lightbox && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
        >
          <div className="photo-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="photo-lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close photo preview"
            >
              <X size={20} />
            </button>
            <img src={lightbox.src} alt={lightbox.alt} />
            <p>{lightbox.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
