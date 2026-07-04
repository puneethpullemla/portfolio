import { motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import BrowserMockup from "../../ui/BrowserMockup";

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-purple-400/60
        hover:shadow-[0_0_60px_rgba(168,85,247,0.25)]
      "
    >
      {/* Project Preview */}

      <div className="relative overflow-hidden p-6">

        {/* Purple Glow */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-60
            w-60
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-purple-500/20
            blur-3xl
          "
        />

        {/* Browser Mockup */}

        <BrowserMockup
          image={project.image}
          title={project.title}
        />

        {/* Featured Badge */}

        <div className="absolute top-10 left-10">

          <span
            className="
              rounded-full
              bg-purple-600
              px-4
              py-1
              text-sm
              font-semibold
            "
          >
            Featured
          </span>

        </div>

      </div>

      {/* Content */}

      <div className="p-8">

        <h3 className="text-3xl font-bold">
          {project.title}
        </h3>

        <p className="mt-2 text-purple-400">
          {project.subtitle}
        </p>

        <p className="mt-5 leading-7 text-gray-400">
          {project.description}
        </p>

        {/* Metrics */}

        <div className="mt-6 flex flex-wrap gap-2">

          {project.metrics.map((metric) => (

            <span
              key={metric}
              className="
                rounded-full
                border
                border-purple-500/30
                bg-purple-500/10
                px-3
                py-1
                text-sm
                text-purple-300
              "
            >
              {metric}
            </span>

          ))}

        </div>

        {/* Tech Stack */}

        <div className="mt-6 flex flex-wrap gap-2">

          {project.tech.map((tech) => (

            <span
              key={tech}
              className="
                rounded-lg
                border
                border-white/10
                bg-white/5
                px-3
                py-2
                text-sm
                text-gray-300
              "
            >
              {tech}
            </span>

          ))}

        </div>

        {/* Buttons */}

        <div className="mt-8 flex gap-4">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              flex-1
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-white/10
              py-3
              transition-all
              duration-300
              hover:border-purple-400
              hover:bg-white/10
            "
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              flex-1
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-purple-600
              py-3
              transition-all
              duration-300
              hover:bg-purple-500
            "
          >
            Live Demo
            <FaArrowUpRightFromSquare />
          </a>

        </div>

      </div>
    </motion.div>
  );
}

export default ProjectCard;