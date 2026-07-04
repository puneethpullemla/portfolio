import GridBackground from "./components/background/GridBackground";
import Glow from "./components/background/Glow";
import MouseGlow from "./components/background/MouseGlow";

import Navbar from "./components/layout/Navbar";

import Hero from "./components/sections/Hero/Hero";
import Highlights from "./components/sections/Highlights/Highlights";
import Projects from "./components/sections/Projects/Projects";
import TechStack from "./components/sections/TechStack/TechStack";
import Experience from "./components/sections/Experience/Experience";
import Certifications from "./components/sections/Certifications/Certifications";
import Contact from "./components/sections/Contact/Contact";
import Footer from "./components/sections/Footer/Footer";
import Education from "./components/sections/Education/Education";

function App() {
  return (
    <>
      <GridBackground />
      <Glow />
      <MouseGlow />

      <Navbar />

      <Hero />
      <Highlights />
      <Projects />
      <TechStack />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
}

export default App;