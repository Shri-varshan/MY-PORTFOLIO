import { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import ProjectGallery from './components/ProjectGallery';
import DocumentViewer from './components/DocumentViewer';
import { ScrollProgressBar } from './components/motion-primitives';
import Hero from './sections/Hero';
import Manifesto from './sections/Manifesto';
import About from './sections/About';
import Expertise from './sections/Expertise';
import Projects from './sections/Projects';
import Process from './sections/Process';
import Freelance from './sections/Freelance';
import ExperienceSection from './sections/Experience';
import DocumentsBand from './sections/DocumentsBand';
import Beyond from './sections/Beyond';
import Contact from './sections/Contact';
import type { PortfolioDoc } from './data/documents';

function App() {
  const [docsOpen, setDocsOpen] = useState(false);
  const [activeDoc, setActiveDoc] = useState<PortfolioDoc | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const openDocs = () => {
    setActiveDoc(null);
    setDocsOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-black text-white">
      <ScrollProgressBar />
      <Preloader />
      <CustomCursor />
      <Navbar onOpenDocs={openDocs} />
      <DocumentViewer open={docsOpen} onClose={() => setDocsOpen(false)} initialDoc={activeDoc} />
      <main>
        <Hero />
        <Manifesto />
        <About />
        <Marquee
          variant="dark"
          items={[
            'FULL-STACK SYSTEMS',
            'ADVANCED AI TOOLS',
            'AI-BUILT SOFTWARE',
            'TECHNICAL SEO',
            'AUTOMOTIVE DIAGNOSTICS',
            'ENTERPRISE ERP',
          ]}
        />
        <Projects />
        <ProjectGallery />
        <Freelance />
        <Process />
        <Expertise />
        <ExperienceSection />
        <DocumentsBand
          onOpenDoc={(doc) => {
            setActiveDoc(doc);
            setDocsOpen(true);
          }}
        />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
