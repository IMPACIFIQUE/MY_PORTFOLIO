import { useEffect, useRef, useState } from "react";
import "./Header.css";
import cvFile from "../assets/IMANIRUMVA_Pacifique_FlowCV_Resume_2026-04-22.pdf";

const NAV_LINKS = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "person" },
  // Experience now follows About in the navbar; its icon moves with it.
  { id: "experience", label: "Experience", icon: "work_history" },
  { id: "skills", label: "Skills", icon: "psychology" },
  { id: "projects", label: "Projects", icon: "grid_view" },
  { id: "testimonials", label: "Testimonials", icon: "reviews" },
  { id: "contact", label: "Contact", icon: "mail" },
];

export default function Header() {
  const headerRef = useRef(null);
  const sentinelRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [iconsReady, setIconsReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Keep track of the scroll position and of the section currently in view.
  useEffect(() => {
    const header = headerRef.current;

    // Apply the expanded state immediately to the DOM as well as to React,
    // so the header reacts on the first scroll even before the next render.
    const applyScrolled = (value) => {
      if (header) header.classList.toggle("is-scrolled", value);
      setScrolled(value);
    };

    const syncScrollState = () => {
      const atTop =
        window.scrollY <= 0 &&
        document.documentElement.scrollTop <= 0 &&
        document.body.scrollTop <= 0;

      applyScrolled(!atTop);
    };

    const syncHeader = () => {
      // Floating pill only at the very top; full-width on any scroll.
      syncScrollState();

      const marker = window.innerHeight * 0.34;
      let current = "home";
      let closestTop = -Infinity;

      NAV_LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);

        // Skip sections that are currently hidden (e.g. behind the intro loader).
        if (!el || el.offsetParent === null) return;

        const top = el.getBoundingClientRect().top;

        // The section closest to the marker is the one being read right now.
        if (top <= marker && top > closestTop) {
          closestTop = top;
          current = id;
        }
      });

      const pageHeight = document.documentElement.scrollHeight;
      const atBottom = window.innerHeight + window.scrollY >= pageHeight - 4;

      if (atBottom && pageHeight > window.innerHeight + 40) {
        current = "contact";
      }

      setActive(current);
    };

    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    window.addEventListener("wheel", syncScrollState, { passive: true });
    window.addEventListener("touchmove", syncScrollState, { passive: true });
    window.addEventListener("resize", syncHeader);

    // The intro loader hides the app at first, so re-measure once the header
    // becomes visible and gets its real size.
    const resizeObserver = new ResizeObserver(syncHeader);
    if (headerRef.current) resizeObserver.observe(headerRef.current);

    // A top-of-page sentinel is an extra trigger that fires on any scroll,
    // including scrolls on the Home section, without waiting for the next
    // scroll event tick.
    const sentinel = sentinelRef.current;
    let intersectionObserver;
    if (sentinel && "IntersectionObserver" in window) {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          const value = !entry.isIntersecting && window.scrollY > 0;
          applyScrolled(value);
        },
        { threshold: 0 }
      );
      intersectionObserver.observe(sentinel);
    }

    return () => {
      window.removeEventListener("scroll", syncHeader);
      window.removeEventListener("wheel", syncScrollState);
      window.removeEventListener("touchmove", syncScrollState);
      window.removeEventListener("resize", syncHeader);
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  // Lock the page behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Drop the menu when the viewport grows back to desktop size.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1201px)");
    const handleChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  // Reveal the icon glyphs only once the Material Symbols font is available,
  // so a slow or blocked font request never shows the ligature words.
  useEffect(() => {
    if (typeof document === "undefined" || !document.fonts) return undefined;

    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setIconsReady(true);
    };

    if (document.fonts.check('24px "Material Symbols Rounded"')) markReady();

    document.fonts.ready.then(markReady).catch(() => {});
    document.fonts.load('24px "Material Symbols Rounded"').then(markReady).catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const handleNavClick = (event, id) => {
    setActive(id);

    if (!menuOpen) return;

    // Close the menu (which unlocks scrolling) before jumping to the section.
    event.preventDefault();
    setMenuOpen(false);

    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  return (
    <>
      <span ref={sentinelRef} className="scroll-sentinel" aria-hidden="true" />
      <header ref={headerRef} className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <a
            className="brand"
            href="#home"
            aria-label="Pacifique, back to top"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-mark" aria-hidden="true">
              I
            </span>
            <span className="brand-name">Pacifique</span>
          </a>

          <nav
            id="primary-navigation"
            className={`pill-nav ${menuOpen ? "is-open" : ""} ${iconsReady ? "icons-ready" : ""}`}
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? "is-active" : ""}
                onClick={(event) => handleNavClick(event, link.id)}
              >
                <span className="nav-icon material-symbols-rounded" aria-hidden="true">
                  {link.icon}
                </span>
                <span className="nav-label">{link.label}</span>
              </a>
            ))}

            <a
              className="pill-nav-cv"
              href={cvFile}
              download="IMANIRUMVA_Pacifique_CV.pdf"
              onClick={() => setMenuOpen(false)}
            >
              <i className="fa-solid fa-download" aria-hidden="true"></i>
              Download CV
            </a>
          </nav>

          <div className="header-actions">
            <a
              className="cv-button"
              href={cvFile}
              download="IMANIRUMVA_Pacifique_CV.pdf"
              aria-label="Download CV"
            >
              <i className="fa-solid fa-download" aria-hidden="true"></i>
              <span>Download CV</span>
            </a>

            <button
              type="button"
              className={`menu-toggle ${menuOpen ? "is-active" : ""}`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="nav-scrim" aria-hidden="true" onClick={() => setMenuOpen(false)} />
        )}
      </header>
    </>
  );
}
// Purpose: module documentation
// Note: reviewed for clarity
// Format: normalized spacing
// Structure: annotated
// added line
