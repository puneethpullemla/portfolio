import Container from "../../layout/Container";
import ProjectCard from "./ProjectCard";
import projects from "./projectsData";

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-28"
    >
      <Container>

        <div className="text-center mb-16 md:mb-20">

          <p className="uppercase tracking-[6px] text-purple-400 font-semibold">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-black mt-4">
            Featured Projects
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mt-6 px-2">
            Full-stack software systems, production AI applications,
            Retrieval-Augmented Generation pipelines, and multi-agent
            architectures built from idea to deployment.
          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">

          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}

export default Projects;