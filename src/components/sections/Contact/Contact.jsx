import Container from "../../layout/Container";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-32">
      <Container>

        <div className="text-center">

          <p className="uppercase tracking-[6px] text-purple-400">
            Contact
          </p>

          <h2 className="text-5xl font-black mt-4">
            Let's Build Something Amazing
          </h2>

          <p className="text-gray-400 mt-8 max-w-2xl mx-auto">
            I'm actively looking for Software Engineer and AI Engineer
            opportunities. Feel free to reach out.
          </p>

          <div className="flex justify-center gap-6 mt-12">

            <a href="mailto:puneethpullemla@gmail.com">
              <FaEnvelope size={28} />
            </a>

            <a
              href="https://github.com/puneethpullemla"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={28} />
            </a>

            <a
              href="https://linkedin.com/in/puneethpullemla"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={28} />
            </a>

          </div>

        </div>
      </Container>
    </section>
  );
}

export default Contact;