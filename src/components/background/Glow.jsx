import Particles from "./Particles";

function Glow() {
  return (
    <>
      <Particles />

      {/* Top Left Glow */}
      <div
        className="
          fixed
          top-[-200px]
          left-[-200px]
          h-[550px]
          w-[550px]
          rounded-full
          bg-purple-500/20
          blur-[160px]
          -z-10
        "
      />

      {/* Bottom Right Glow */}
      <div
        className="
          fixed
          bottom-[-250px]
          right-[-200px]
          h-[650px]
          w-[650px]
          rounded-full
          bg-fuchsia-500/20
          blur-[200px]
          -z-10
        "
      />

      {/* Center Glow */}
      <div
        className="
          fixed
          top-1/2
          left-1/2
          h-[300px]
          w-[300px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-violet-500/10
          blur-[120px]
          -z-10
        "
      />
    </>
  );
}

export default Glow;