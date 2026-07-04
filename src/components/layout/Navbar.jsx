import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Highlights", href: "#highlights" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = document.querySelectorAll("section");

      sections.forEach((section) => {
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          setActive(`#${section.id}`);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[#030014]/85 border-b border-purple-500/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/* Logo */}

        <a
          href="#home"
          className="text-3xl font-black tracking-wide"
        >
          <span className="text-white">
            Puneeth
          </span>

          <span className="text-purple-400">
            {" "}Kumar
          </span>
        </a>

        {/* Desktop Menu */}

        <nav className="hidden lg:flex items-center gap-8">

          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`relative transition duration-300 ${
                active === item.href
                  ? "text-purple-400"
                  : "text-gray-300 hover:text-purple-300"
              }`}
            >
              {item.name}

              {active === item.href && (
                <span className="absolute left-0 -bottom-2 h-[2px] w-full rounded-full bg-purple-400" />
              )}
            </a>
          ))}

        </nav>

        {/* Resume */}

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="
          hidden
          lg:flex
          rounded-xl
          bg-purple-600
          px-5
          py-3
          font-semibold
          transition
          hover:bg-purple-500
          hover:shadow-[0_0_20px_rgba(168,85,247,0.45)]
          "
        >
          Resume
        </a>

        {/* Mobile Button */}

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-3xl text-white"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>

      </div>

      {/* Mobile Menu */}

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="bg-[#090015]/95 backdrop-blur-xl border-t border-purple-500/10">

          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block px-6 py-5 transition ${
                active === item.href
                  ? "text-purple-400 bg-purple-500/10"
                  : "text-gray-300 hover:bg-white/5"
              }`}
            >
              {item.name}
            </a>
          ))}

          <div className="px-6 py-5">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="
              block
              rounded-xl
              bg-purple-600
              py-3
              text-center
              font-semibold
              transition
              hover:bg-purple-500
              "
            >
              Download Resume
            </a>

          </div>

        </div>
      </div>
    </header>
  );
}

export default Navbar;