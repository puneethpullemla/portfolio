import { motion } from "framer-motion";
import Button from "../../ui/Button";
import Stats from "./Stats";

function HeroContent() {
  return (
    <div className="text-center lg:text-left">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-white/5 backdrop-blur-xl px-4 py-2 mb-8">
          <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>

          <span className="text-xs sm:text-sm text-gray-300">
            Available for SDE & AI Engineer Roles
          </span>
        </div>

        {/* Role */}
        <p className="uppercase tracking-[4px] sm:tracking-[6px] text-purple-400 font-semibold mb-5 text-xs sm:text-sm">
          SOFTWARE ENGINEER • AI ENGINEER
        </p>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-none">
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-300 bg-clip-text text-transparent">
            Puneeth
          </span>

          <br />

          <span className="text-white">
            Kumar
          </span>
        </h1>

        {/* Tagline */}
        <h2 className="mt-6 sm:mt-8 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          Building{" "}
          <span className="text-purple-400">
            Production-Ready
          </span>

          <br />

          AI Systems & Modern Software
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-base sm:text-lg mt-6 sm:mt-8 leading-7 sm:leading-8 max-w-2xl mx-auto lg:mx-0">
          AI & Software Engineer passionate about building scalable backend
          systems, intelligent AI applications, Retrieval-Augmented Generation
          (RAG) pipelines, and Multi-Agent workflows using FastAPI, React,
          LangGraph, Docker, AWS, and modern LLM technologies.
        </p>
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex flex-wrap justify-center lg:justify-start gap-4 mt-10"
      >
        <Button href="/resume.pdf">
          Download Resume
        </Button>

        <Button
          href="https://github.com/puneethpullemla"
          outline
        >
          GitHub
        </Button>

        <Button
          href="https://www.linkedin.com/in/puneethpullemla/"
          outline
        >
          LinkedIn
        </Button>
      </motion.div>

      {/* Stats */}
      <Stats />
    </div>
  );
}

export default HeroContent;