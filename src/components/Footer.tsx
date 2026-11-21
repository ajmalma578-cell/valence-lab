import React from 'react';
import {
  SERVICES_DATA,
  ServiceItem,
  VALENCE_INSTAGRAM_DM_URL,
  VALENCE_INSTAGRAM_URL,
  VALENCE_LINKEDIN_URL,
} from '../data/valenceData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
}

const FOOTER_NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectServiceDetail,
}) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="bg-white border-t border-[#EAEAEA] py-7">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-5 border-b border-[#EAEAEA] items-start">
          {/* Column 1: Compact Brand Identity */}
          <div className="md:col-span-4 space-y-2">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-[#111111] hover:text-[#1557F5] transition-colors group"
            >
              <img
                src="/assets/aistudio/image_b1fd9c43.png"
                alt="VALENCE LAB Logo"
                className="w-7 h-7 rounded-lg object-contain bg-black shadow-xs transition-transform duration-200 group-hover:scale-105"
              />
              <span>VALENCE LAB</span>
            </a>
            <p className="text-xs font-semibold text-[#1557F5]">
              Let&apos;s build your online presence.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="md:col-span-3 space-y-2">
            <h3 className="font-display text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
              Navigation
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#111111]/75">
              {FOOTER_NAV_LINKS.map((link) => {
                const isContact = link.id === 'contact';
                return (
                  <li key={link.id}>
                    <a
                      href={isContact ? VALENCE_INSTAGRAM_DM_URL : `#${link.id}`}
                      target={isContact ? '_blank' : undefined}
                      rel={isContact ? 'noopener noreferrer' : undefined}
                      onClick={isContact ? undefined : (e) => handleNavClick(e, link.id)}
                      className="hover:text-[#1557F5] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="md:col-span-3 space-y-2">
            <h3 className="font-display text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
              Services
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#111111]/75">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceDetail(service)}
                    className="text-left hover:text-[#1557F5] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social */}
          <div className="md:col-span-2 space-y-2">
            <h3 className="font-display text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
              Connect
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#111111]/75">
              <li>
                <a
                  href={VALENCE_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1557F5] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={VALENCE_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1557F5] transition-colors"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Copyright Row */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#111111]/55">
          <p>© {new Date().getFullYear()} VALENCE LAB. All rights reserved.</p>
          <p>NO WEBSITE? NO WAY!</p>
        </div>
      </div>
    </footer>
  );
};
