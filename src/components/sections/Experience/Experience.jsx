import { motion } from "framer-motion";
import Container from "../../layout/Container";

const experiences = [
  {
    role: "AI & Software Engineer",
    company: "Personal Projects",
    period: "2025 – Present",
    points: [
      "Built production-ready AI systems using LangGraph, LangChain, RAG and FastAPI.",
      "Developed full-stack applications using React, TypeScript and PostgreSQL.",
      "Deployed applications with Docker, AWS EC2, Render and GitHub Actions.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="py-32">
      <Container>
        <div className="text-center mb-20">
          <p className="uppercase tracking-[6px] text-purple-400 font-semibold">
            Experience
          </p>

          <h2 className="text-5xl font-black mt-4">
            Engineering Experience
          </h2>
        </div>

        {experiences.map((exp) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
          >
            <div className="flex flex-col md:flex-row justify-between">
              <div>
                <h3 className="text-3xl font-bold">{exp.role}</h3>
                <p className="text-purple-400 mt-2">{exp.company}</p>
              </div>

              <p className="text-gray-400">{exp.period}</p>
            </div>

            <ul className="mt-8 space-y-3 text-gray-300">
              {exp.points.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </Container>
    </section>
  );
}

export default Experience;