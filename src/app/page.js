import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Career from '@/sections/Career';
import Contact from '@/sections/Contact';
import Experience from '@/sections/Experience';
import Hero from '@/sections/Hero';
import Projects from '@/sections/Projects';
import Tools from '@/sections/Tools';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Tools />
        <Career />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
