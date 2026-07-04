import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import Container from "../../layout/Container";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <Container>
        <div className="grid lg:grid-cols-2 items-center gap-16 pt-28">
          <HeroContent />
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}

export default Hero;