import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { CustomCursor } from './components/CustomCursor';
import { ServiceItem, ProjectDemoItem } from './data/valenceData';

const SECTION_IDS = ['home', 'about', 'services', 'projects', 'process', 'contact'];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#about' ? 'about' : 'home'
  );
  const [activeSection, setActiveSection] = useState<string>(() =>
    typeof window !== 'undefined' && window.location.hash === '#about' ? 'about' : 'home'
  );
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectDemoItem | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('');

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'about') {
      setCurrentPage('about');
      setActiveSection('about');
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', '#about');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const wasOnAbout = currentPage === 'about';
    setCurrentPage('home');
    setActiveSection(sectionId);

    const scrollToTarget = () => {
      if (sectionId === 'home') {
        window.history.replaceState(null, '', '#home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      window.history.replaceState(null, '', `#${sectionId}`);
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (wasOnAbout) {
      window.setTimeout(scrollToTarget, 60);
    } else {
      scrollToTarget();
    }
  };

  const handlePrefillService = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    handleNavigate('contact');
  };

  useEffect(() => {
    if (currentPage === 'about') {
      setActiveSection('about');
      return;
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <div className="min-h-screen bg-[#FAF9F8] text-[#111111] flex flex-col">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
          {currentPage === 'about' ? (
            <AboutSection
              onNavigate={handleNavigate}
              onPrefillService={handlePrefillService}
              showBlueprint={true}
              isStandalonePage={true}
            />
          ) : (
            <>
              <HeroSection
                onNavigate={handleNavigate}
                onSelectServiceDetail={(service) => {
                  setSelectedProject(null);
                  setSelectedService(service);
                }}
              />

              <AboutSection
                onNavigate={handleNavigate}
                onPrefillService={handlePrefillService}
                showBlueprint={false}
              />

              <ServicesSection
                onSelectServiceDetail={(service) => {
                  setSelectedProject(null);
                  setSelectedService(service);
                }}
                onPrefillService={handlePrefillService}
              />

              <WhyChooseUsSection />

              <ProjectsSection
                onSelectProjectDemo={(project) => {
                  setSelectedService(null);
                  setSelectedProject(project);
                }}
                onPrefillService={handlePrefillService}
              />

              <ProcessSection onNavigate={handleNavigate} />

              <CtaBannerSection onNavigate={handleNavigate} />

              <ContactSection prefilledService={prefilledService} />
            </>
          )}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onSelectServiceDetail={(service) => {
            setSelectedProject(null);
            setSelectedService(service);
          }}
        />

        <DetailModal
          selectedService={selectedService}
          selectedProject={selectedProject}
          onClose={() => {
            setSelectedService(null);
            setSelectedProject(null);
          }}
          onPrefillService={handlePrefillService}
        />
      </div>
    </MotionConfig>
  );
}
