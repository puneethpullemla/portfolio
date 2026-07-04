import { motion } from "framer-motion";

function SectionTitle({ title, highlight }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: .6 }}
      viewport={{ once: true }}
      className="text-5xl md:text-6xl font-black mb-16"
    >
      {title}

      <span className="text-purple-400">
        {" "}
        {highlight}
      </span>
    </motion.h2>
  );
}

export default SectionTitle;