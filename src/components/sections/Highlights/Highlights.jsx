import Container from "../../layout/Container";
import HighlightCard from "./HighlightCard";
import highlights from "./highlightsData";

function Highlights() {
  return (
    <section
      id="highlights"
      className="py-28"
    >
      <Container>

        <div className="text-center mb-20">

          <p className="uppercase tracking-[6px] text-purple-400 font-semibold">
            Highlights
          </p>

          <h2 className="text-5xl font-black mt-4">
            What I Build
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mt-6">
            I build scalable software systems and modern AI applications,
            combining backend engineering with production-ready LLM solutions.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {highlights.map((item, index) => (
            <HighlightCard
              key={item.title}
              item={item}
              index={index}
            />
          ))}

        </div>

      </Container>
    </section>
  );
}

export default Highlights;