import React from 'react';
import { HiVisionLogo } from './HiVisionLogo';
import { 
  ShieldCheck, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ExternalLink,
  ChevronRight,
  Award,
  FileCheck
} from 'lucide-react';

interface FooterProps {
  setActivePage: (page: string) => void;
  onOpenTechieFormation: () => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActivePage,
  onOpenTechieFormation,
  onOpenInquiry
}) => {
  const handleNavClick = (pageId: string) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#181B20] text-gray-300 border-t border-gray-800">
      {/* Top CTA Banner (Hikvision style) */}
      <div className="bg-[#E60012] py-8 px-4 sm:px-8 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              Looking for Enterprise CCTV Camera Surveillance Solutions?
            </h3>
            <p className="text-sm text-red-100">
              Get an engineered line-item bill of materials and optical layout within 2 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenInquiry}
              className="px-6 py-3 rounded-lg bg-white hover:bg-gray-100 text-[#E60012] font-black text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
            >
              Request Custom Quote
            </button>
            <a
              href="mailto:techieformation@gmail.com"
              className="px-5 py-3 rounded-lg bg-red-800 hover:bg-red-900 text-white font-semibold text-xs tracking-wide transition-colors"
            >
              Email Technical Desk
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <HiVisionLogo variant="dark" size="lg" />

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              <strong className="text-white">Hi Vision® Register brand</strong> specializes exclusively in high-definition CCTV Cameras and Digital Video Recorders. Engineered for uninterrupted 24/7 security with ultra-low-light optical sensors, vandal-proof armor, and hardware-level encryption.
            </p>

            {/* Clickable Powered by TechieFormation */}
            <div className="pt-1">
              <button
                onClick={onOpenTechieFormation}
                className="p-3 bg-[#22262C] hover:bg-[#2A3037] border border-gray-700 hover:border-[#E60012] rounded-xl text-left transition-all flex items-center justify-between w-full max-w-sm group cursor-pointer"
                title="Click to view TechieFormation Engineering details"
              >
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase tracking-wider font-semibold">
                    Engineering Architecture
                  </span>
                  <span className="text-xs font-bold text-white group-hover:text-red-400 transition-colors">
                    Powered by TechieFormation
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-red-400 transition-colors" />
              </button>
            </div>
          </div>

          {/* CCTV Product Lines */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-[#E60012] pl-2.5">
              CCTV Camera Systems
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                  4K Ultra HD Starlight Bullet Cameras
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                  IK10 Vandal-Proof Turret &amp; Dome Cameras
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                  PTZ Speed Domes (42x Optical Zoom)
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                  360° Panoramic Fisheye Cameras
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                  Bi-Spectrum Thermal &amp; Optical Cameras
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('products')} className="hover:text-white transition-colors">
                  Digital Video Recorders &amp; NVR Arrays
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links & Static Pages */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-[#E60012] pl-2.5">
              Company &amp; Support
            </h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors">
                  About Hi Vision
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors">
                  Turnkey Installation &amp; AMC
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('testimonials')} className="hover:text-white transition-colors">
                  Client Case Studies
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('inquiry')} className="hover:text-white transition-colors">
                  Inquiry &amp; Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('warranty')} className="hover:text-white transition-colors">
                  3-Year Warranty Policy
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('privacy')} className="hover:text-white transition-colors">
                  Privacy &amp; Data Security
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('terms')} className="hover:text-white transition-colors">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Coordinates */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-l-2 border-[#E60012] pl-2.5">
              Contact &amp; Quotation
            </h4>

            <div className="space-y-3 text-xs text-gray-400">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E60012] shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-500 block">Technical RFQ Email:</span>
                  <a href="mailto:techieformation@gmail.com" className="text-white hover:text-red-400 font-semibold break-all">
                    techieformation@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E60012] shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-500 block">Toll-Free Hotline:</span>
                  <a href="tel:+18005558474" className="text-white hover:text-red-400 font-semibold">
                    +1 (800) 555-8474
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E60012] shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-500 block">Support Desk Hours:</span>
                  <span className="text-gray-300">Mon - Sat: 8:00 AM - 8:00 PM</span>
                  <span className="text-red-400 block text-[10px] font-semibold mt-0.5">24/7 SLA for AMC Clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Legal Copyright */}
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div className="text-center md:text-left">
            <p>
              © {new Date().getFullYear()} <strong className="text-white">Hi Vision Register brand</strong>. All rights reserved.
            </p>
            <p className="text-[11px] text-gray-500 mt-0.5">
              CCTV Camera &amp; Digital Video Recorder Systems •{' '}
              <button
                onClick={onOpenTechieFormation}
                className="text-gray-400 hover:text-red-400 font-semibold underline underline-offset-2 cursor-pointer"
              >
                Powered by TechieFormation (Clickable)
              </button>
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-gray-500">
            <button onClick={() => handleNavClick('warranty')} className="hover:text-white">
              Warranty Policy
            </button>
            <span>•</span>
            <button onClick={() => handleNavClick('privacy')} className="hover:text-white">
              Data Privacy
            </button>
            <span>•</span>
            <button onClick={() => handleNavClick('terms')} className="hover:text-white">
              Terms of Sale
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
