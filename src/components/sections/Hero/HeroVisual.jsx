import { motion } from "framer-motion";
import FloatingIcons from "./FloatingIcons";

function HeroVisual() {
  return (
    <div className="relative flex items-center justify-center h-[420px] sm:h-[520px] lg:h-[650px] scale-75 sm:scale-90 lg:scale-100">

      {/* Animated Glow */}

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="
          absolute
          h-[280px]
          w-[280px]
          sm:h-[350px]
          sm:w-[350px]
          lg:h-[420px]
          lg:w-[420px]
          rounded-full
          bg-gradient-to-r
          from-purple-500/20
          via-fuchsia-500/20
          to-violet-500/20
          blur-3xl
        "
      />

      <div className="absolute h-[360px] w-[360px] sm:h-[430px] sm:w-[430px] lg:h-[520px] lg:w-[520px] rounded-full border border-purple-500/10" />

      <div className="absolute h-[260px] w-[260px] sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px] rounded-full border border-purple-500/20" />

      <div className="absolute h-[170px] w-[170px] sm:h-[200px] sm:w-[200px] lg:h-[240px] lg:w-[240px] rounded-full border border-purple-500/30" />

      <FloatingIcons />

    </div>
  );
}

export default HeroVisual;