import { motion } from "framer-motion";
import FloatingIcons from "./FloatingIcons";

function HeroVisual() {
  return (
    <div className="relative flex items-center justify-center h-[650px]">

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
        h-[420px]
        w-[420px]
        rounded-full
        bg-gradient-to-r
        from-purple-500/20
        via-fuchsia-500/20
        to-violet-500/20
        blur-3xl
        "
      />

      {/* Rings */}

      <div className="absolute h-[520px] w-[520px] rounded-full border border-purple-500/10" />

      <div className="absolute h-[380px] w-[380px] rounded-full border border-purple-500/20" />

      <div className="absolute h-[240px] w-[240px] rounded-full border border-purple-500/30" />

      <FloatingIcons />

    </div>
  );
}

export default HeroVisual;