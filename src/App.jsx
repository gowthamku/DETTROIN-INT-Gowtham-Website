import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsCounter from './components/StatsCounter';
import AboutSection from './components/AboutSection';
import CurriculumExplorer from './components/CurriculumExplorer';
import VirtualTour from './components/VirtualTour';
import FeeCalculator from './components/FeeCalculator';
import NewsAndEvents from './components/NewsAndEvents';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdmissionsModal from './components/AdmissionsModal';
import PortalModal from './components/PortalModal';
import SearchModal from './components/SearchModal';

export default function App() {
  const [admissionsModalOpen, setAdmissionsModalOpen] = useState(false);
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const handleScrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col font-sans">
        
        {/* Top News Flash Announcement Ticker */}
        <AnnouncementBar onOpenAdmissions={() => setAdmissionsModalOpen(true)} />

        {/* Sticky Glass Navbar */}
        <Navbar
          onOpenAdmissions={() => setAdmissionsModalOpen(true)}
          onOpenPortal={() => setPortalModalOpen(true)}
          onOpenSearch={() => setSearchModalOpen(true)}
        />

        {/* Main Content Sections */}
        <main className="flex-grow">
          <Hero
            onOpenAdmissions={() => setAdmissionsModalOpen(true)}
            onScrollToSection={handleScrollToSection}
          />
          <StatsCounter />
          <AboutSection />
          <CurriculumExplorer />
          <VirtualTour />
          <FeeCalculator onOpenAdmissions={() => setAdmissionsModalOpen(true)} />
          <NewsAndEvents />
          <Gallery />
          <Testimonials />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer onOpenAdmissions={() => setAdmissionsModalOpen(true)} />

        {/* Modals */}
        <AdmissionsModal
          isOpen={admissionsModalOpen}
          onClose={() => setAdmissionsModalOpen(false)}
        />
        <PortalModal
          isOpen={portalModalOpen}
          onClose={() => setPortalModalOpen(false)}
        />
        <SearchModal
          isOpen={searchModalOpen}
          onClose={() => setSearchModalOpen(false)}
          onNavigate={handleScrollToSection}
        />

      </div>
    </ThemeProvider>
  );
}
