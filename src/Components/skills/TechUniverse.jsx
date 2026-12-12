import { motion } from "framer-motion";
import TechLogo from "./TechLogo.jsx";
import { techLogos } from "./skillsData.js";

// Fade the header in, then fade the logo cards in one after another.
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const logoGrid = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.15 },
  },
};

// The showcase panel with the tech logo grid.
export default function TechUniverse() {
  return (
    <motion.section
      className="tech-universe"
      aria-labelledby="tech-universe-title"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="tech-universe__inner">
        <motion.header
          className="tech-universe__header"
          variants={fadeIn}
        >
          <h2 id="tech-universe-title" className="tech-universe__title">
            My Tech{" "}
            <span className="tech-universe__title-accent">Universe</span>
          </h2>
          <p className="tech-universe__subtitle">
            Technologies I use to build modern web applications.
          </p>

          <div className="tech-universe__divider" aria-hidden="true">
            <span className="tech-universe__divider-line" />
            <span className="tech-universe__divider-gem" />
            <span className="tech-universe__divider-line" />
          </div>
        </motion.header>

        <motion.div className="tech-logo-grid" variants={logoGrid}>
          {techLogos.map((tech) => (
            <TechLogo key={tech.name} tech={tech} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
