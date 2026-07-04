import Container from "../../layout/Container";

const certs = [
  "Prompt Engineering with OpenAI API — DataCamp",
  "Working with OpenAI API — DataCamp",
  "Introduction to Data Analytics — IBM",
  "AWS Solutions Architecture Job Simulation",
];

function Certifications() {
  return (
    <section id="certifications" className="py-32">
      <Container>

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-purple-400">
            Certifications
          </p>

          <h2 className="text-5xl font-black mt-4">
            Certifications
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {certs.map((cert) => (
            <div
              key={cert}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl hover:border-purple-400 transition"
            >
              {cert}
            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}

export default Certifications;