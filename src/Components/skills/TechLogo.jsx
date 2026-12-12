import { motion } from "framer-motion";

// Fades in when the parent "My Tech Universe" section becomes visible.
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

// A single logo card in the "My Tech Universe" grid.
export default function TechLogo({ tech }) {
  const Icon = tech.icon;

  return (
    <motion.div
      className="tech-logo"
      style={{ "--brand-color": tech.color }}
      variants={fadeIn}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <span className="tech-logo__icon">
        <Icon aria-hidden="true" focusable="false" />
      </span>
      <span className="tech-logo__name">{tech.name}</span>
    </motion.div>
  );
}
