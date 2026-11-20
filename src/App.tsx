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
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectDemoItem | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrefillService = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    handleNavigate('contact');
  };

  useEffect(() => {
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
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <div className="min-h-screen bg-[#FAF9F8] text-[#111111] flex flex-col">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main className="flex-1">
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
