import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import PulseDivider from "@/components/PulseDivider";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-paper antialiased">
      <Navbar />
      <main>
        <Hero />
        <PulseDivider />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
    </div>
  );
}