function Particles() {
  return (
    <>
      {[...Array(25)].map((_, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-purple-400/20 animate-pulse"
          style={{
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${2 + Math.random() * 5}s`,
          }}
        />
      ))}
    </>
  );
}

export default Particles;