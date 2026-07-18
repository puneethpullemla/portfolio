import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import Container from "../../layout/Container";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 lg:pt-0"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20 py-12">
          <HeroContent />
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}

export default Hero;