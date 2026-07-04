function Button({
  children,
  href,
  outline = false,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={
        outline
          ? "px-7 py-4 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-400 hover:text-slate-950 duration-300 font-semibold"
          : "px-7 py-4 rounded-xl bg-purple-500 text-slate-950 hover:bg-purple-400 duration-300 font-semibold"
      }
    >
      {children}
    </a>
  );
}

export default Button;