import { motion, MotionConfig } from "framer-motion";

import pacflixImage from "../assets/PacFlix .png";

import "./Project.css";

const projectCards = [
  { id: 1, image: pacflixImage },
  { id: 2 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const cardReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Projects() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="projects-container">
        <motion.header
          className="projects-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          <h2 className="projects-title">
            My <span className="projects-title-accent">Projects</span>
          </h2>
          <p className="projects-subtitle">
            Here are some of my recent projects. Each one reflects my passion
            for building modern, user-friendly web applications.
          </p>
        </motion.header>

        <div className="projects-stack">
          {projectCards.map((project, index) => (
            <motion.article
              key={project.id}
              className={`project-card ${
                project.image ? "project-card--media" : ""
              }`}
              style={
                project.image
                  ? { backgroundImage: `url("${project.image}")` }
                  : undefined
              }
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={cardReveal}
              custom={index}
            >
              {!project.image && <aside className="project-aside" />}
              <main className="project-main" />
            </motion.article>
          ))}
        </div>

        <div className="projects-footer">
          <i className="fa-solid fa-star" aria-hidden="true" />
          Thanks for visiting my projects!
        </div>
      </div>
    </MotionConfig>
  );
}
