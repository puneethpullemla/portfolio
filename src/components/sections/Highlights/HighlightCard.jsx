import { motion } from "framer-motion";

function HighlightCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      className="
      group
      rounded-3xl
      border
      border-white/10
      bg-white/5
      backdrop-blur-xl
      p-8
      transition-all
      duration-500
      hover:-translate-y-2
      hover:border-purple-500/50
      hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]
      "
    >
      <Icon className="text-5xl text-purple-400 mb-6 group-hover:scale-110 transition" />

      <h3 className="text-2xl font-bold mb-4">
        {item.title}
      </h3>

      <p className="text-gray-400 leading-7">
        {item.description}
      </p>
    </motion.div>
  );
}

export default HighlightCard;