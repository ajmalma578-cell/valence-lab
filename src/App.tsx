import { useState, useEffect, useCallback } from 'react';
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
import { BackToTop } from './components/BackToTop';
import { ScrollRevealSection } from './components/ScrollRevealSection';
import { WebsiteEntryIntro } from './components/WebsiteEntryIntro';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProcessPage } from './pages/ProcessPage';
import { ContactPage } from './pages/ContactPage';
import { SERVICES_DATA, ServiceItem, ProjectDemoItem } from './data/valenceData';
import {
  AppRoute,
  findServiceById,
  getActiveNavSection,
  getRouteTitle,
  parseHashToRoute,
  routeToHash,
} from './utils/router';

const HOME_SECTION_IDS = ['home', 'about', 'services', 'projects', 'process', 'contact'];

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseHashToRoute(window.location.hash) : { page: 'home' }
  );
  const [homeScrollSection, setHomeScrollSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectDemoItem | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [heroRevealReady, setHeroRevealReady] = useState<boolean>(false);

  const handleHeroRevealReady = useCallback(() => {
    setHeroRevealReady(true);
  }, []);

  const navigateToRoute = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    if (nextRoute.page === 'home') {
      setHomeScrollSection('home');
    }

    if (typeof window !== 'undefined') {
      const nextHash = routeToHash(nextRoute);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      switch (sectionId) {
        case 'about':
          navigateToRoute({ page: 'about' });
          return;
        case 'services':
          navigateToRoute({ page: 'services' });
          return;
        case 'projects':
          navigateToRoute({ page: 'projects' });
          return;
        case 'process':
          navigateToRoute({ page: 'process' });
          return;
        case 'contact':
          navigateToRoute({ page: 'contact' });
          return;
        case 'home':
        default:
          navigateToRoute({ page: 'home' });
      }
    },
    [navigateToRoute]
  );

  const handleSelectServiceDetail = useCallback(
    (service: ServiceItem) => {
      setSelectedProject(null);
      navigateToRoute({ page: 'service-detail', serviceId: service.id });
    },
    [navigateToRoute]
  );

  const handlePrefillService = useCallback(
    (serviceTitle: string) => {
      setPrefilledService(serviceTitle);
      navigateToRoute({ page: 'contact' });
    },
    [navigateToRoute]
  );

  // Sync with browser Back / Forward buttons and direct hash changes
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const syncFromHash = () => {
      const parsed = parseHashToRoute(window.location.hash);
      setRoute(parsed);
      if (parsed.page === 'home') {
        setHomeScrollSection('home');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // Update document title per subpage
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = getRouteTitle(route);
    }
  }, [route]);

  // Track active Home section on scroll when viewing the Home landing page
  useEffect(() => {
    if (route.page !== 'home') return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = HOME_SECTION_IDS.length - 1; i >= 0; i--) {
        const id = HOME_SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setHomeScrollSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route.page]);

  const activeNavSection =
    route.page === 'home' ? homeScrollSection : getActiveNavSection(route);

  const renderPage = () => {
    switch (route.page) {
      case 'about':
        return (
          <AboutPage
            onNavigate={handleNavigate}
            onNavigateRoute={navigateToRoute}
            onSelectServiceDetail={handleSelectServiceDetail}
            onPrefillService={handlePrefillService}
          />
        );
      case 'services':
        return (
          <ServicesPage
            onNavigate={handleNavigate}
            onNavigateRoute={navigateToRoute}
            onSelectServiceDetail={handleSelectServiceDetail}
            onPrefillService={handlePrefillService}
          />
        );
      case 'service-detail': {
        const service = findServiceById(route.serviceId) ?? SERVICES_DATA[0];
        return (
          <ServiceDetailPage
            service={service}
            onNavigate={handleNavigate}
            onNavigateRoute={navigateToRoute}
            onSelectServiceDetail={handleSelectServiceDetail}
            onPrefillService={handlePrefillService}
          />
        );
      }
      case 'projects':
        return (
          <ProjectsPage
            onNavigate={handleNavigate}
            onNavigateRoute={navigateToRoute}
            onSelectServiceDetail={handleSelectServiceDetail}
            onPrefillService={handlePrefillService}
          />
        );
      case 'process':
        return (
          <ProcessPage
            onNavigate={handleNavigate}
            onNavigateRoute={navigateToRoute}
          />
        );
      case 'contact':
        return (
          <ContactPage
            prefilledService={prefilledService}
            onNavigateRoute={navigateToRoute}
          />
        );
      case 'home':
      default:
        return (
          <>
            <ScrollRevealSection immediate={true} testId="reveal-home-hero">
              <HeroSection
                onNavigate={handleNavigate}
                onSelectServiceDetail={handleSelectServiceDetail}
                revealReady={heroRevealReady}
              />
            </ScrollRevealSection>

            <ScrollRevealSection testId="reveal-home-about">
              <AboutSection
                onNavigate={handleNavigate}
                onPrefillService={handlePrefillService}
                showBlueprint={false}
                compactHome={true}
              />
            </ScrollRevealSection>

            <ScrollRevealSection testId="reveal-home-services">
              <ServicesSection
                onNavigate={handleNavigate}
                onSelectServiceDetail={handleSelectServiceDetail}
                onPrefillService={handlePrefillService}
              />
            </ScrollRevealSection>

            <ScrollRevealSection testId="reveal-home-why-choose-us">
              <WhyChooseUsSection collapsibleHome={true} />
            </ScrollRevealSection>

            <ScrollRevealSection testId="reveal-home-projects">
              <ProjectsSection
                onSelectProjectDemo={(project) => {
                  setSelectedProject(project);
                }}
                onPrefillService={handlePrefillService}
              />
            </ScrollRevealSection>

            <ScrollRevealSection testId="reveal-home-process">
              <ProcessSection onNavigate={handleNavigate} />
            </ScrollRevealSection>

            <ScrollRevealSection testId="reveal-home-cta">
              <CtaBannerSection />
            </ScrollRevealSection>

            <ScrollRevealSection testId="reveal-home-contact">
              <ContactSection prefilledService={prefilledService} />
            </ScrollRevealSection>
          </>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <WebsiteEntryIntro onHeroRevealReady={handleHeroRevealReady} />
      <CustomCursor />
      <BackToTop />
      <div className="min-h-screen bg-[#FAF9F8] text-[#111111] flex flex-col">
        <Navbar activeSection={activeNavSection} onNavigate={handleNavigate} />

        <main className="flex-1">{renderPage()}</main>

        <Footer
          onNavigate={handleNavigate}
          onSelectServiceDetail={handleSelectServiceDetail}
        />

        <DetailModal
          selectedService={null}
          selectedProject={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
