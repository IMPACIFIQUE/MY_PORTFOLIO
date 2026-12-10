import { useEffect, useState } from "react";
import "./Home.css";
import Counter from "./Counter.jsx";
import portrait from "../assets/profile.png";

const ROLES = [
  "Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "React Developer",
];

const STATS = [
  { icon: "fa-solid fa-trophy", tone: "gold", end: 2, suffix: "+", label: "Years Experience" },
  { icon: "fa-solid fa-briefcase", tone: "pink", end: 5, suffix: "+", label: "Live Projects" },
  { icon: "fa-solid fa-code", tone: "violet", end: 100, suffix: "%", label: "Clean Code" },
];

export default function Home() {
  const [typed, setTyped] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? ROLES[0]
      : ""
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return undefined;

    const fullText = ROLES[roleIndex];
    const isComplete = typed === fullText;
    let delay = isDeleting ? 45 : 90;

    if (isComplete && !isDeleting) delay = 2000;

    const timer = setTimeout(() => {
      if (isComplete && !isDeleting) {
        setIsDeleting(true);
      } else if (isDeleting && typed === "") {
        setIsDeleting(false);
        setRoleIndex((index) => (index + 1) % ROLES.length);
      } else {
        setTyped(
          isDeleting ? fullText.slice(0, typed.length - 1) : fullText.slice(0, typed.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [typed, isDeleting, roleIndex]);

  return (
    <div className="hero">
      {/* ---------------------- Background ---------------------- */}
      <div className="hero-backdrop" aria-hidden="true">
        <span className="hero-orb hero-orb--purple"></span>
        <span className="hero-orb hero-orb--blue"></span>
        <span className="hero-dots hero-dots--tl"></span>
        <span className="hero-dots hero-dots--br"></span>
      </div>

      <div className="hero-inner">
        {/* --------------------- Introduction -------------------- */}
        <div className="hero-copy">
          <span className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true"></span>
            Available for Work
          </span>

          <h1 className="hero-title">
            <span className="hero-greeting">I&apos;m Pacifique</span>
          </h1>

          <p className="hero-role">
            <span className="sr-only">Full-Stack Developer</span>
            <span className="hero-role-text" aria-hidden="true">{typed}</span>
          </p>

          <p className="hero-text">
            I build modern, responsive and user-friendly web applications with passion for clean
            code and great design.
          </p>

          <div className="hero-stats">
            {STATS.map((stat) => (
              <div className={`stat stat--${stat.tone}`} key={stat.label}>
                <i className={`${stat.icon} stat-icon`} aria-hidden="true"></i>
                <div className="stat-body">
                  <Counter end={stat.end} suffix={stat.suffix} />
                  <span className="stat-label">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------ Portrait ---------------------- */}
        <div className="hero-visual">
          <div className="portrait-stage">
            <span className="portrait-halo" aria-hidden="true"></span>
            <span className="portrait-ring portrait-ring--outer" aria-hidden="true"></span>
            <span className="portrait-ring portrait-ring--dashed" aria-hidden="true"></span>
            <span className="portrait-ring portrait-ring--inner" aria-hidden="true"></span>

            <div className="portrait-frame">
              <img
                className="portrait-img"
                src={portrait}
                alt="Imanirumva Pacifique, full-stack developer"
              />
              <span className="portrait-shade" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>

      {/* --------------------- Bottom wave ---------------------- */}
      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id="heroWaveGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6d28d9" stopOpacity="0" />
              <stop offset="32%" stopColor="#7c3aed" stopOpacity="0.75" />
              <stop offset="68%" stopColor="#4f46e5" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            d="M0 100 C 250 152, 470 44, 720 82 C 980 122, 1180 50, 1440 98 V160 H0 Z"
            fill="url(#heroWaveGradient)"
          />
          <path
            d="M0 100 C 250 152, 470 44, 720 82 C 980 122, 1180 50, 1440 98"
            fill="none"
            stroke="#b794ff"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* ------------------- Bottom shortcuts ------------------- */}
      <div className="hero-controls">
        <a className="hero-control hero-control--go" href="#about" aria-label="Go to the about section">
          Go to
        </a>
        <a
          className="hero-control hero-control--scroll"
          href="#about"
          aria-label="Scroll down to the about section"
        >
          <span className="hero-control-dot" aria-hidden="true"></span>
          <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  );
}
// Purpose: module documentation
// Note: reviewed for clarity
// Format: normalized spacing
// Structure: annotated
// added line
