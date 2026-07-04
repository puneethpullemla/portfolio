import Container from "../../layout/Container";
import SkillCard from "./SkillCard";
import skills from "./skillsData";

function TechStack() {
  return (
    <section
      id="skills"
      className="py-32"
    >
      <Container>

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-purple-400 font-semibold">
            Technical Skills
          </p>

          <h2 className="text-5xl font-black mt-4">
            My Tech Stack
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
            From production software engineering to modern AI systems,
            these are the technologies I use to build scalable,
            real-world applications.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">

          {skills.map((skill, index) => (
            <SkillCard
              key={skill.title}
              skill={skill}
              index={index}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}

export default TechStack;