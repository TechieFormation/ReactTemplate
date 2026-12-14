import React from 'react';
import { FileText, ShieldAlert, CheckCircle2, Scale } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="border-b border-slate-800 pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
          <Scale className="w-3.5 h-3.5" />
          Commercial Agreements
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Terms of Service & Commercial Quotation Policies
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
          Standard terms governing CCTV hardware sales, engineering site inspections, and turnkey deployment proposals by Hi Vision.
        </p>
      </div>

      <div className="space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            1. Quotation Validity & Pricing
          </h2>
          <p>
            All generated project estimates and formal PDF line-item quotations issued through the Hi Vision inquiry portal remain valid for <strong>30 calendar days</strong> from the date of issuance.
          </p>
          <p>
            Hardware prices include all specified cameras, brackets, power supplies, and manufacturer standard packaging. Turnkey installation pricing includes certified shielded Cat6 cabling, conduit labor, patch cord termination, and NVR IP configuration as itemized in the quote.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-cyan-400" />
            2. Site Readiness & Installation Prerequisites
          </h2>
          <p>
            For projects opting for full turnkey installation:
          </p>
          <ul className="space-y-2 pt-2 text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>Customer agrees to provide safe physical access to camera mounting points and server rack locations during scheduled engineering hours.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>Uninterrupted AC mains power (with recommended online UPS backup) must be provided at the central NVR rack location.</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-cyan-400" />
            3. Registered Brand & Intellectual Property
          </h2>
          <p>
            <strong>Hi Vision® is a registered trademark brand</strong>. All camera chassis designs, proprietary optical firmware, visual assets, and product catalog datasheets are protected by intellectual property laws. Powered by TechieFormation engineering infrastructure.
          </p>
        </div>
      </div>
    </div>
  );
};
