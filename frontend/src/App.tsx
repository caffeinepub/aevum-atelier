import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Specialisation } from './components/Specialisation';
import { FeaturedProjects } from './components/FeaturedProjects';
import { DesignPhilosophy } from './components/DesignPhilosophy';
import { Services } from './components/Services';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AnimatedSection } from './components/AnimatedSection';

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'oklch(0.97 0.012 80)' }}>
      <Navbar />

      <Hero />

      <AnimatedSection>
        <About />
      </AnimatedSection>

      <AnimatedSection>
        <Specialisation />
      </AnimatedSection>

      <AnimatedSection>
        <FeaturedProjects />
      </AnimatedSection>

      <AnimatedSection>
        <DesignPhilosophy />
      </AnimatedSection>

      <AnimatedSection>
        <Services />
      </AnimatedSection>

      <AnimatedSection>
        <Team />
      </AnimatedSection>

      <AnimatedSection>
        <Contact />
      </AnimatedSection>

      <Footer />
    </div>
  );
}
