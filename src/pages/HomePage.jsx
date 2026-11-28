import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import About from '../components/sections/About';
import Contact from '../components/sections/Contact';
import Experience from '../components/sections/Experience';
import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import Research from '../components/sections/Research';
import Skills from '../components/sections/Skills';
import { sections } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';
import { useReveal } from '../hooks/useReveal';

const ids = sections.map((section) => section.id);

export default function HomePage() {
  const active = useActiveSection(ids);
  useReveal();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active={active} onHome />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Skills />
        <Contact />
      </main>
      <Footer onHome />
    </>
  );
}
