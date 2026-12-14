import React from 'react';
import { HiVisionLogo } from '../components/HiVisionLogo';
import { 
  ShieldCheck, 
  Award, 
  Camera, 
  Cpu, 
  FileCheck, 
  ExternalLink, 
  CheckCircle2, 
  FileText,
  Building,
  Users,
  HardHat
} from 'lucide-react';

interface AboutUsPageProps {
  onOpenTechieFormation: () => void;
  onOpenQuickQuote: () => void;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({
  onOpenTechieFormation,
  onOpenQuickQuote
}) => {
  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-50 border border-red-200 text-[#E60012] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            Hi Vision® Register brand
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Dedicated CCTV Camera &amp; Digital Video Recorder Specialist
          </h1>
          <p className="text-base text-gray-600 max-w-3xl leading-relaxed">
            Hi Vision was founded with a single uncompromising mission: build the most reliable, secure, and optically superior CCTV camera surveillance systems for enterprise, logistics, residential, and retail infrastructures.
          </p>
        </div>

        {/* Brand & Partnership Spotlight */}
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="pb-2">
              <HiVisionLogo variant="light" size="lg" />
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
              Hi Vision Brand Heritage &amp; TechieFormation Synergy
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              As a <strong className="text-gray-900">registered trademark brand</strong>, Hi Vision operates exclusively in the video surveillance vertical. Rather than diluting focus with generic consumer accessories, every millimeter of our circuit boards, image sensors, and optical lenses is engineered for 24/7 continuous operation under extreme temperature and light variations.
            </p>

            <p className="text-sm text-gray-600 leading-relaxed">
              Through our comprehensive engineering partnership with <strong className="text-[#E60012]">TechieFormation</strong>, we unite cutting-edge hardware manufacturing with enterprise software integration—delivering seamless mobile cloud monitoring, AI perimeter algorithms, and certified turnkey physical deployment.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenTechieFormation}
                className="px-5 py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold flex items-center gap-2 transition-all group cursor-pointer shadow-sm"
              >
                <span>Learn More About TechieFormation Architecture</span>
                <ExternalLink className="w-4 h-4 text-[#E60012]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-red-50 to-gray-50 p-6 rounded-2xl border border-red-200 space-y-4">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-[#E60012]" />
              Official Quality Certifications
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-white border border-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-gray-900 block">ISO 9001:2015 Manufacturing</span>
                  <span className="text-gray-500">Rigid quality assurance process</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-white border border-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-gray-900 block">CE, FCC &amp; RoHS Certified</span>
                  <span className="text-gray-500">Global environmental and electromagnetic compliance</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-white border border-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-gray-900 block">NDAA Section 889 Compliant</span>
                  <span className="text-gray-500">Zero foreign backdoor firmware code</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-white border border-gray-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-gray-900 block">IP67 &amp; IK10 Vandal-Proof</span>
                  <span className="text-gray-500">Certified dust, water, and impact resistance</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Stage Lab Testing Standards */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E60012]">
              Factory Reliability
            </span>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">
              4-Stage Stress Validation Labs
            </h2>
            <p className="text-xs text-gray-500">
              Every production batch undergoes 100% burn-in stress testing before dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-[#E60012]">STAGE 01</span>
              <h4 className="text-sm font-bold text-gray-900">Thermal Shock Test</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                72 hours continuous operation cycling between -40°C freeze and +65°C desert heat chambers without rebooting.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-[#E60012]">STAGE 02</span>
              <h4 className="text-sm font-bold text-gray-900">IP67 High-Pressure Jets</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Subjected to 100 kPa high-velocity water jets at all angles to verify hermetic silicone O-ring integrity.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-[#E60012]">STAGE 03</span>
              <h4 className="text-sm font-bold text-gray-900">IK10 Impact Hammer</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Impact testing using a 5.0 kg steel mass dropped from 40 cm (20 Joules) onto the optical dome bubble.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm space-y-2">
              <span className="text-xs font-mono font-bold text-[#E60012]">STAGE 04</span>
              <h4 className="text-sm font-bold text-gray-900">6KV Lightning Surge</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                PoE line surge protection with built-in TVS diodes capable of suppressing 6000V lightning discharge spikes.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Quote Banner */}
        <div className="bg-[#181B20] text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold">Ready to secure your premises with Hi Vision?</h3>
            <p className="text-xs text-gray-400">Speak directly with our technical team for custom project quotes and site inspections.</p>
          </div>

          <button
            onClick={onOpenQuickQuote}
            className="px-6 py-3 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white font-bold text-xs uppercase tracking-wider shrink-0 transition-all cursor-pointer shadow-sm"
          >
            Get Custom Quote
          </button>
        </div>
      </div>
    </div>
  );
};
