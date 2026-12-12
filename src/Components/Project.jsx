import { motion, MotionConfig } from "framer-motion";
import {
  FaCss3Alt,
  FaExternalLinkAlt,
  FaGithub,
  FaReact,
} from "react-icons/fa";
import { SiThemoviedatabase, SiVite } from "react-icons/si";

import pacflixImage from "../assets/PacFlix .png";

import "./Project.css";

const projectCards = [
  { id: 1, image: pacflixImage },
  {
    id: 2,
    title: "Movie",
    accent: "Show",
    description:
      "A modern movie website that allows users to explore movies, series and cast. It features a beautiful UI, search functionality and categorized content.",
    technologies: [
      { name: "React", icon: FaReact, color: "#61dafb" },
      { name: "Vite", icon: SiVite, color: "#bd34fe" },
      { name: "TMDB", icon: SiThemoviedatabase, color: "#01b4e4" },
      { name: "CSS", icon: FaCss3Alt, color: "#1572b6" },
    ],
    live: "https://github.com/IMPACIFIQUE",
    github: "https://github.com/IMPACIFIQUE",
  },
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
              {!project.image && (
                <div className="project-details">
                  <h3 className="project-details__title">
                    {project.title}
                    <span>{project.accent}</span>
                  </h3>
                  <span
                    className="project-details__rule"
                    aria-hidden="true"
                  />
                  <p className="project-details__description">
                    {project.description}
                  </p>

                  <div className="project-details__tech-block">
                    <p className="project-details__tech-heading">
                      Technologies Used
                    </p>
                    <ul className="project-details__tech-list">
                      {project.technologies.map(
                        ({ name, icon: Icon, color }) => (
                          <li key={name} className="project-details__tech">
                            <Icon style={{ color }} aria-hidden="true" />
                            {name}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>

                  <div className="project-details__actions">
                    <a
                      className="project-details__link project-details__link--primary"
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaExternalLinkAlt aria-hidden="true" />
                      View Live
                    </a>
                    <a
                      className="project-details__link project-details__link--ghost"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub aria-hidden="true" />
                      GitHub
                    </a>
                  </div>
                </div>
              )}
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
