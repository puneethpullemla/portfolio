function GridBackground() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden">
      {/* Base Background */}
      <div className="absolute inset-0 bg-[#030014]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(168,85,247,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168,85,247,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          maskImage:
            "radial-gradient(circle at center, black 40%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 40%, transparent 90%)",
        }}
      />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#030014_90%)]" />
    </div>
  );
}

export default GridBackground;