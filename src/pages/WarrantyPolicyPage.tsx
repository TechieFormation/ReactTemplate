import React from 'react';
import { ShieldCheck, Award, Wrench, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

interface WarrantyPolicyPageProps {
  onOpenQuickQuote: () => void;
}

export const WarrantyPolicyPage: React.FC<WarrantyPolicyPageProps> = ({
  onOpenQuickQuote
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="border-b border-slate-800 pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          Hi Vision Registered Brand Guarantee
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          3-Year Direct Hardware Replacement Warranty
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
          Official warranty policy and service level agreement (SLA) for Hi Vision CCTV cameras, network video recorders, and surveillance infrastructure.
        </p>
      </div>

      <div className="space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-cyan-400" />
            1. Comprehensive 36-Month Coverage Scope
          </h2>
          <p>
            All Hi Vision® Registered Brand equipment, including Bullet Cameras, Vandal Domes, PTZ Speed Domes, Panoramic Fisheye, Thermal cameras, and Enterprise NVRs, carry a full <strong>36-month (3-Year) warranty</strong> from the date of official invoice and commissioning.
          </p>
          <ul className="space-y-2 pt-2 text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Full optical sensor failure, dead pixel clustering, and ISP processor defects.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Motorized zoom mechanism and PTZ stepper motor gear degradation.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>PoE Ethernet port controller and on-board power management failure.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Starlight illumination LED arrays and IR night vision emitter malfunction.</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-cyan-400" />
            2. Rapid RMA & Standby Replacement SLA
          </h2>
          <p>
            We understand that downtime in security infrastructure creates vulnerability. Under our certified warranty:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
              <span className="font-bold text-white block mb-1">Advance Standby Unit</span>
              <p className="text-xs text-slate-400">
                A temporary functional camera is dispatched or mounted on-site prior to removing the defective unit, ensuring zero blind-spot gaps.
              </p>
            </div>
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
              <span className="font-bold text-white block mb-1">48-Hour Turnaround</span>
              <p className="text-xs text-slate-400">
                Verified defective cameras are replaced with brand-new units within 48 business hours of RMA authorization.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            3. Warranty Limitations & Conditions
          </h2>
          <p className="text-xs text-slate-400">
            The standard warranty remains valid provided the system is operated in accordance with manufacturer electrical specifications:
          </p>
          <ul className="space-y-1.5 text-xs text-slate-400 list-disc pl-5">
            <li>Outdoor cameras must be mounted using proper weatherproof junction boxes and silicone-sealed gland connectors.</li>
            <li>Damage resulting from lightning strikes where surge protection devices (SPD) were omitted during cabling is exempt from free replacement.</li>
            <li>Unauthorized firmware modification using third-party non-Hi Vision binaries voids optical support.</li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-white">Need to lodge an RMA claim or verify camera serial number?</h3>
          <p className="text-xs text-slate-400">Contact our technical RMA desk at techieformation@gmail.com with your serial code.</p>
        </div>
        <button
          onClick={onOpenQuickQuote}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs uppercase tracking-wider transition-colors"
        >
          Contact Support Desk
        </button>
      </div>
    </div>
  );
};
