function GlassCard({ children }) {
  return (
    <div
      className="
      rounded-3xl

      border

      border-white/10

      bg-white/5

      backdrop-blur-xl

      p-8

      transition

      duration-300

      hover:border-purple-400

      hover:-translate-y-2
      "
    >
      {children}
    </div>
  );
}

export default GlassCard;