import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Leadership from './components/Leadership';
import Certifications from './components/Certifications';
import CoreCompetencies from './components/CoreCompetencies';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DetailModal from './components/DetailModal';

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 selection:text-white">
      {/* Floating Navigation */}
      <Navbar />

      {/* Main Content Sections in exact reference order */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={setSelectedItem} />
        <Experience />
        <Education />
        <Leadership />
        <Certifications />
        <CoreCompetencies />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Detail Dialog Modal */}
      <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
