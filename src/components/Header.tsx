import React, { useState } from 'react';
import { HiVisionLogo } from './HiVisionLogo';
import { 
  Menu, 
  X, 
  PhoneCall, 
  FileText, 
  ChevronRight, 
  SlidersHorizontal,
  Mail,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

interface HeaderProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onOpenQuickQuote: () => void;
  onOpenTechieFormation: () => void;
  compareCount: number;
  onOpenCompare: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  setActivePage,
  onOpenQuickQuote,
  onOpenTechieFormation,
  compareCount,
  onOpenCompare
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products & Specs' },
    { id: 'services', label: 'Services & AMC' },
    { id: 'about', label: 'About Us' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'inquiry', label: 'Inquiry & Contact' },
  ];

  const handleNavClick = (pageId: string) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm border-b border-gray-200">
      {/* Top Utility Bar (Hikvision Style) */}
      <div className="bg-[#1F2429] text-gray-300 py-1.5 px-4 sm:px-8 text-xs border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Left Brand info */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-red-950/70 border border-red-500/40 text-red-400 font-bold text-[10px] tracking-wide uppercase">
              <ShieldCheck className="w-3 h-3" />
              Hi Vision® Register Brand
            </span>
            <span className="text-gray-500 hidden sm:inline">|</span>
            <span className="text-gray-300 text-[11px] hidden sm:inline">
              CCTV Camera &amp; Digital Video Recorder Specialist
            </span>
          </div>

          {/* Right Support & Clickable Powered by TechieFormation */}
          <div className="flex items-center gap-4 text-[11px]">
            <a
              href="mailto:techieformation@gmail.com"
              className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#E60012]" />
              <span className="hidden md:inline">techieformation@gmail.com</span>
              <span className="md:hidden">Email Us</span>
            </a>

            <a
              href="tel:+18005558474"
              className="flex items-center gap-1 text-gray-300 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#E60012]" />
              <span className="hidden md:inline">+1 (800) 555-8474</span>
              <span className="md:hidden">Call</span>
            </a>

            {/* Clickable Powered by TechieFormation */}
            <button
              onClick={onOpenTechieFormation}
              className="px-2 py-0.5 rounded bg-gray-800 hover:bg-gray-700 text-gray-200 text-[10px] font-semibold border border-gray-700 transition-colors flex items-center gap-1 group cursor-pointer"
              title="Click to view TechieFormation Engineering credentials"
            >
              <span>Powered by <strong className="text-white group-hover:text-red-400">TechieFormation</strong></span>
              <ExternalLink className="w-2.5 h-2.5 text-gray-400 group-hover:text-red-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Official Hi Vision Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none py-1 group"
          >
            <HiVisionLogo variant="light" size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-all relative ${
                    isActive
                      ? 'text-[#E60012]'
                      : 'text-gray-700 hover:text-[#E60012] hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#E60012] rounded-full"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Compare & Red Quote Button */}
          <div className="hidden sm:flex items-center gap-3">
            {compareCount > 0 && (
              <button
                onClick={onOpenCompare}
                className="relative px-3.5 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold border border-gray-300 transition-colors flex items-center gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#E60012]" />
                <span>Compare</span>
                <span className="px-1.5 py-0.2 rounded-full bg-[#E60012] text-white text-[10px] font-bold">
                  {compareCount}
                </span>
              </button>
            )}

            {/* Official Hikvision-Red CTA Button */}
            <button
              onClick={onOpenQuickQuote}
              className="px-5 py-2.5 rounded-lg bg-[#E60012] hover:bg-[#CC0010] active:scale-98 text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Inquiry / Quote</span>
            </button>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {compareCount > 0 && (
              <button
                onClick={onOpenCompare}
                className="p-2 rounded-lg bg-gray-100 text-[#E60012] relative"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E60012] text-white text-[10px] font-bold flex items-center justify-center">
                  {compareCount}
                </span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-3 pb-6 space-y-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-red-50 text-[#E60012] font-bold border-l-4 border-[#E60012]'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#E60012]' : 'text-gray-400'}`} />
                </button>
              );
            })}

            <div className="pt-4 border-t border-gray-200 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuickQuote();
                }}
                className="w-full py-3 px-4 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Request Custom Quote</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTechieFormation();
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span>Powered by TechieFormation (Clickable)</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
