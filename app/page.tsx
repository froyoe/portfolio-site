import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Timeline from "@/components/sections/Timeline";
import Projects from "@/components/sections/Projects";
import Competencies from "@/components/sections/Competencies";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Timeline />
        <Projects />
        <Competencies />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
