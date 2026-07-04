import { motion } from "framer-motion";
import Container from "../../layout/Container";
import { FaGraduationCap } from "react-icons/fa";

function Education() {
  return (
    <section id="education" className="py-28">
      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-purple-400 font-semibold">
            Education
          </p>

          <h2 className="text-5xl font-black mt-4">
            Academic Background
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            My academic foundation in Artificial Intelligence and Computer
            Science has strengthened my skills in software engineering,
            machine learning, backend development, and modern AI systems.
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
          p-10
          hover:border-purple-400/40
          transition-all
          duration-500
          "
        >
          {/* Glow */}
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row justify-between gap-10">

            {/* Left */}
            <div className="flex gap-6">

              <div className="h-16 w-16 rounded-2xl bg-purple-600 flex items-center justify-center text-3xl">
                <FaGraduationCap />
              </div>

              <div>

                <h3 className="text-3xl font-bold">
                  B.Tech – Computer Science & Engineering
                </h3>

                <p className="text-purple-400 mt-2">
                  Artificial Intelligence & Machine Learning
                </p>

                <p className="text-gray-400 mt-5">
                  Malla Reddy University, Hyderabad
                </p>

                <p className="text-gray-500 mt-2">
                  2022 – 2026
                </p>

              </div>

            </div>

            {/* Right */}
            <div className="grid grid-cols-2 gap-6 min-w-[260px]">

              <div className="rounded-2xl bg-purple-500/10 border border-purple-500/20 p-6 text-center">
                <p className="text-gray-400 text-sm">
                  CGPA
                </p>

                <h3 className="text-4xl font-black text-purple-400 mt-2">
                  8.41
                </h3>

                <p className="text-gray-500 mt-1">
                  / 10
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-center">
                <p className="text-gray-400 text-sm">
                  Graduation
                </p>

                <h3 className="text-4xl font-black mt-2">
                  2026
                </h3>

                <p className="text-gray-500 mt-1">
                  Expected
                </p>
              </div>

            </div>

          </div>



        </motion.div>
      </Container>
    </section>
  );
}

export default Education;