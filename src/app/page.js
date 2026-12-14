import Footer from '@/components/Footer';
import Header from '@/components/Header';
import AboutCareer from '@/sections/AboutCareer';
import Contact from '@/sections/Contact';
import Experience from '@/sections/Experience';
import Hero from '@/sections/Hero';
import Projects from '@/sections/Projects';

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skipLink">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <AboutCareer />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
