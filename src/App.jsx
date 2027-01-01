import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { FeaturedProject } from './components/FeaturedProject';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PORTFOLIO_DATA } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navLinks.map((link) => link.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -54% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    sections.forEach((section) => observer.observe(section));

    const handleEdgeScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 100) {
        setActiveSection('home');
        return;
      }
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && scrollY >= maxScroll - 64) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleEdgeScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleEdgeScroll);
    };
  }, []);

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar activeSection={activeSection} />
      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Skills />
        <FeaturedProject />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
