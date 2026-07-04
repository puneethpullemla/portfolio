import { motion } from "framer-motion";

function SkillCard({ skill, index }) {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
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
        hover:border-purple-400/60
        hover:shadow-[0_0_40px_rgba(168,85,247,0.20)]
      "
    >
      <Icon className={`text-5xl mb-6 ${skill.color}`} />

      <h3 className="text-2xl font-bold mb-4">
        {skill.title}
      </h3>

      <p className="text-gray-400 leading-7 mb-6">
        {skill.description}
      </p>

      <div className="flex flex-wrap gap-3">
        {skill.items.map((item) => (
          <span
            key={item}
            className="
              rounded-xl
              border
              border-purple-500/20
              bg-purple-500/10
              px-3
              py-2
              text-sm
              text-gray-300
              transition
              hover:border-purple-400
              hover:bg-purple-500/20
            "
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default SkillCard;