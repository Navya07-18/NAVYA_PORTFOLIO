import { CustomCursor } from "./components/CustomCursor";
import { SparkleBackground } from "./components/SparkleBackground";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Certifications } from "./components/Certifications";
import { Research } from "./components/Research";
import { Hackathons } from "./components/Hackathons";
import { Achievements } from "./components/Achievements";
import { BeyondCoding } from "./components/BeyondCoding";
import { Contact } from "./components/Contact";
import { motion, useScroll, useSpring } from "framer-motion";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-background text-foreground min-h-screen font-sans selection:bg-primary/30 selection:text-primary">
      <SparkleBackground />
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent origin-left z-[100]"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <Hero />
      <About />
      <Achievements />
      <Skills />
      <Experience />
      <Projects />
      <Research />
      <Certifications />
      <Hackathons />
      <BeyondCoding />
      <Contact />
      
      <footer className="py-8 text-center text-muted-foreground glass-panel border-t border-white/5 relative z-10">
        <p className="font-display tracking-widest text-sm uppercase">Designed and Developed by Navya Myadarapu</p>
        <p className="mt-2 text-sm flex items-center justify-center gap-2">
          Made with <span className="text-red-500 animate-pulse">❤️</span> and React
        </p>
      </footer>
    </main>
  );
}

export default App;
