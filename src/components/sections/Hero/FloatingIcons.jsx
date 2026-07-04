import {
  FaPython,
  FaReact,
  FaDocker,
  FaAws,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiFastapi,
  SiPostgresql,
  SiLangchain,
  SiTypescript,
  SiGithubactions,
} from "react-icons/si";

import { motion } from "framer-motion";

const nodes = [
  {
    icon: <FaPython />,
    x: -170,
    y: -120,
    label: "Python",
  },
  {
    icon: <FaReact />,
    x: 170,
    y: -120,
    label: "React",
  },
  {
    icon: <FaDocker />,
    x: 180,
    y: 100,
    label: "Docker",
  },
  {
    icon: <FaAws />,
    x: -180,
    y: 100,
    label: "AWS",
  },
  {
    icon: <SiFastapi />,
    x: -90,
    y: 185,
    label: "FastAPI",
  },
  {
    icon: <SiPostgresql />,
    x: 90,
    y: 185,
    label: "PostgreSQL",
  },
  {
    icon: <SiLangchain />,
    x: 0,
    y: -200,
    label: "LangChain",
  },
  {
    icon: <SiTypescript />,
    x: -220,
    y: -10,
    label: "TypeScript",
  },
  {
    icon: <FaGitAlt />,
    x: 220,
    y: -10,
    label: "Git",
  },
  {
    icon: <SiGithubactions />,
    x: 0,
    y: 235,
    label: "CI/CD",
  },
];

function FloatingIcons() {
  return (
    <>
      {/* Center Core */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          rotate: [0, 3, -3, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
        }}
        className="
        absolute
        w-40
        h-40
        rounded-full
        bg-gradient-to-br
        from-purple-500
        via-fuchsia-500
        to-violet-600
        shadow-[0_0_90px_rgba(168,85,247,.65)]
        flex
        items-center
        justify-center
        "
      >
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-wide">
            SDE
          </h2>

          <div className="text-xl font-light my-1">
            +
          </div>

          <h2 className="text-3xl font-black tracking-wide">
            AI
          </h2>
        </div>
      </motion.div>

      {nodes.map((node) => (
        <motion.div
          key={node.label}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + Math.random(),
          }}
          style={{
            left: `calc(50% + ${node.x}px)`,
            top: `calc(50% + ${node.y}px)`,
          }}
          className="absolute"
        >
          <div
            className="
            w-16
            h-16
            rounded-full
            bg-white/5
            border
            border-purple-500/30
            backdrop-blur-xl
            flex
            items-center
            justify-center
            hover:scale-110
            hover:border-purple-400
            transition-all
            duration-300
            "
          >
            <div className="text-2xl text-purple-400">
              {node.icon}
            </div>
          </div>

          <p className="mt-2 text-center text-xs text-gray-400">
            {node.label}
          </p>
        </motion.div>
      ))}
    </>
  );
}

export default FloatingIcons;