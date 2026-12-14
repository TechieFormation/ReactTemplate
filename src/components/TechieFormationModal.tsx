import React from 'react';
import { X, ShieldCheck, Mail, Cpu, Award, ExternalLink, CheckCircle2 } from 'lucide-react';

interface TechieFormationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenInquiry: () => void;
}

export const TechieFormationModal: React.FC<TechieFormationModalProps> = ({
  isOpen,
  onClose,
  onOpenInquiry
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden text-gray-800"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-gray-50 px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-[#E60012]">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">TechieFormation</h3>
                <span className="text-xs px-2 py-0.5 rounded bg-red-50 text-[#E60012] font-semibold border border-red-200">
                  Engineering Partner
                </span>
              </div>
              <p className="text-xs text-gray-500">Technology Systems &amp; Surveillance Architecture</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto text-xs">
          <div>
            <h4 className="text-xs font-bold text-[#E60012] uppercase tracking-wider mb-2">About TechieFormation</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              TechieFormation is the authorized systems integration and technical engineering partner for <strong className="text-gray-900">Hi Vision® Register brand</strong>. Specializing in advanced IP CCTV design, enterprise video storage networks, AI perimeter intrusion algorithms, and certified turnkey physical installations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-[#E60012] mt-0.5 shrink-0" />
              <div>
                <span className="font-bold text-gray-900 block text-xs">Full Hardware Warranty</span>
                <span className="text-gray-500 text-[11px]">3-year certified replacement on all Hi Vision cameras &amp; NVRs</span>
              </div>
            </div>

            <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 flex items-start space-x-3">
              <Award className="w-5 h-5 text-[#E60012] mt-0.5 shrink-0" />
              <div>
                <span className="font-bold text-gray-900 block text-xs">Certified Engineers</span>
                <span className="text-gray-500 text-[11px]">Fiber splicing, structured cabling &amp; CAD site planners</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-900 uppercase tracking-wider block">Scope of TechieFormation Services:</span>
            <ul className="space-y-1.5 text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>End-to-end site blueprint assessment &amp; blindspot elimination</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Multi-branch central monitoring station (CMS) software deployment</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Annual Maintenance Contracts (AMC) with 4-hour on-site SLA response</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero-trust network segmentation and remote mobile app streaming</span>
              </li>
            </ul>
          </div>

          {/* Contact Box */}
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
            <span className="text-xs font-bold text-gray-900 block">Direct Engineering Consultation:</span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center space-x-2 text-gray-700">
                <Mail className="w-4 h-4 text-[#E60012]" />
                <a 
                  href="mailto:techieformation@gmail.com" 
                  className="font-mono font-medium hover:text-[#E60012] transition-colors"
                >
                  techieformation@gmail.com
                </a>
              </div>

              <a
                href="mailto:techieformation@gmail.com?subject=Inquiry for Hi Vision Systems"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs self-start transition-colors"
              >
                <span>Email Directly</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#E60012]" />
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-2 flex items-center justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenInquiry();
              }}
              className="px-5 py-2.5 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
            >
              Book Engineering Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
