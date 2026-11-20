import React from 'react';
import { SERVICES_DATA, ServiceItem } from '../data/valenceData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectServiceDetail,
}) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="bg-white border-t border-[#EAEAEA] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#EAEAEA]">
          {/* Column 1: Brand Identity & Footer Tagline */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className="inline-flex items-center gap-3 font-display text-2xl font-extrabold tracking-tight text-[#111111] hover:text-[#1557F5] transition-colors group"
            >
              <img
                src="/assets/aistudio/image_b1fd9c43.png"
                alt="VALENCE LAB Logo"
                className="w-10 h-10 rounded-xl object-contain bg-black shadow-sm transition-transform duration-200 group-hover:scale-105"
              />
              <span>VALENCE LAB</span>
            </a>

            <p className="font-display text-base font-bold text-[#1557F5]">
              Let&apos;s build your online presence.
            </p>

            <p className="text-sm text-[#111111]/70 max-w-md leading-relaxed">
              VALENCE LAB helps businesses and individuals establish a professional online
              presence through modern website development, customised ERP systems,
              e-commerce platforms and personal portfolio websites.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#111111]">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#111111]/75">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'services', label: 'Services' },
                { id: 'projects', label: 'Projects' },
                { id: 'process', label: 'Process' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className="hover:text-[#1557F5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#111111]">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#111111]/75">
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

          {/* Column 4: Social Channels */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#111111]">
              Social Channels
            </h3>
            <ul className="space-y-2.5 text-sm text-[#111111]/75">
              <li>
                <a
                  href="https://www.linkedin.com/company/valence-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1557F5] transition-colors inline-flex items-center gap-1.5"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/valence.lab?knvt=M3I2OGgyYXRjenpv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1557F5] transition-colors inline-flex items-center gap-1.5"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#111111]/60">
          <p>© {new Date().getFullYear()} VALENCE LAB. All rights reserved.</p>
          <p>NO WEBSITE? NO WAY! · Let&apos;s build your online presence.</p>
        </div>
      </div>
    </footer>
  );
};
