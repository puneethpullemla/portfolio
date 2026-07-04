import { useEffect, useState } from "react";

function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed pointer-events-none -z-10 h-96 w-96 rounded-full blur-[120px] transition-all duration-300"
      style={{
        left: position.x - 192,
        top: position.y - 192,
        background:
          "radial-gradient(circle, rgba(168,85,247,.18) 0%, transparent 70%)",
      }}
    />
  );
}

export default MouseGlow;