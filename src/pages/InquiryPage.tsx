import React, { useState } from 'react';
import { CCTV_PRODUCTS } from '../data/cctvProducts';
import { CCTVProduct, QuoteRequestFormData, SubmittedQuote } from '../types';
import { 
  Mail, 
  Phone, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  Printer,
  Copy,
  Check,
  Building2,
  Calculator,
  ExternalLink
} from 'lucide-react';

interface InquiryPageProps {
  onOpenTechieFormation: () => void;
  preselectedProduct?: CCTVProduct | null;
}

export const InquiryPage: React.FC<InquiryPageProps> = ({
  onOpenTechieFormation,
  preselectedProduct
}) => {
  const [formData, setFormData] = useState<QuoteRequestFormData>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    city: '',
    propertyType: 'commercial',
    cameraTypePreference: preselectedProduct?.modelCode || 'Mixed Solution Recommendation',
    estimatedCameraCount: '9-16',
    storageRetention: '30-days',
    installationRequired: 'yes-turnkey',
    cableInfrastructureNeeded: true,
    selectedProductId: preselectedProduct?.id || '',
    selectedProductModel: preselectedProduct?.modelCode || '',
    projectNotes: preselectedProduct ? `Inquiring for model ${preselectedProduct.name} (${preselectedProduct.modelCode}).` : ''
  });

  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Dynamic estimate calculator
  const calculateEstimate = () => {
    let basePerCamera = 160;
    if (formData.cameraTypePreference.includes('4K') || formData.cameraTypePreference.includes('800')) {
      basePerCamera = 210;
    } else if (formData.cameraTypePreference.includes('PTZ') || formData.cameraTypePreference.includes('950')) {
      basePerCamera = 650;
    } else if (formData.cameraTypePreference.includes('Thermal')) {
      basePerCamera = 1100;
    }

    let multiplier = 12;
    if (formData.estimatedCameraCount === '1-4') multiplier = 3;
    if (formData.estimatedCameraCount === '5-8') multiplier = 6;
    if (formData.estimatedCameraCount === '9-16') multiplier = 12;
    if (formData.estimatedCameraCount === '17-32') multiplier = 24;
    if (formData.estimatedCameraCount === '33+') multiplier = 48;

    let totalHardware = basePerCamera * multiplier;

    let storageCost = 280;
    if (formData.storageRetention === '30-days') storageCost = 480;
    if (formData.storageRetention === '60-days') storageCost = 890;
    if (formData.storageRetention === '90-days+') storageCost = 1450;

    let installCost = 0;
    if (formData.installationRequired === 'yes-turnkey') {
      installCost = multiplier * 55;
      if (formData.cableInfrastructureNeeded) {
        installCost += multiplier * 35;
      }
    } else if (formData.installationRequired === 'site-survey-first') {
      installCost = 150;
    }

    const estimatedTotal = totalHardware + storageCost + installCost;

    return {
      cameraPoints: multiplier,
      hardwareSubtotal: totalHardware,
      storageSubtotal: storageCost,
      installSubtotal: installCost,
      total: estimatedTotal
    };
  };

  const estimate = calculateEstimate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedId = `HV-RFQ-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      const result: SubmittedQuote = {
        quoteId: generatedId,
        timestamp: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        estimatedRange: {
          min: Math.round(estimate.total * 0.9),
          max: Math.round(estimate.total * 1.15),
          currency: 'USD'
        },
        formData: { ...formData }
      };

      setSubmittedQuote(result);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  const copyQuoteId = () => {
    if (!submittedQuote) return;
    navigator.clipboard.writeText(submittedQuote.quoteId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const faqs = [
    {
      q: 'What is the typical warranty on Hi Vision camera installations?',
      a: 'All Hi Vision cameras and NVR video recorders come with a direct 3-Year Factory Replacement Warranty. For AMC clients, we provide immediate on-site standby units within 4 hours to eliminate security blindspots.'
    },
    {
      q: 'Can I view live CCTV feeds on my smartphone and laptop remotely?',
      a: 'Yes. Hi Vision systems integrate with our mobile CMS application powered by TechieFormation cloud relay. Feeds are fully end-to-end encrypted with zero unauthenticated third-party backdoors.'
    },
    {
      q: 'Do you carry out physical site surveys prior to installation?',
      a: 'Yes. Our certified engineers conduct free preliminary site surveys, mapping CAD floorplans to calculate exact lens focal lengths (2.8mm vs 6.0mm) and ensure zero optical blindspots.'
    },
    {
      q: 'What type of cabling is used for long-distance perimeter cameras?',
      a: 'We use 100% pure copper Category 6 shielded cables for runs up to 90 meters, and armored single-mode fiber optic links with gigabit optical transceivers for extended industrial perimeter gates.'
    }
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-50 border border-red-200 text-[#E60012] text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Direct Factory Inquiry Desk
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
              CCTV Surveillance Quotation &amp; Technical Consultation
            </h1>
            <p className="text-sm text-gray-600 mt-1 max-w-2xl">
              Receive a certified line-item bill of materials, camera sensor recommendations, and storage sizing within 2 hours.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:techieformation@gmail.com"
              className="px-4 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition-colors flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-[#E60012]" />
              <span>techieformation@gmail.com</span>
            </a>

            <a
              href="tel:+18005558474"
              className="px-4 py-2.5 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white text-xs font-bold transition-colors flex items-center gap-2 shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span>+1 (800) 555-8474</span>
            </a>
          </div>
        </div>

        {/* Success Banner when Quote Submitted */}
        {submittedQuote && (
          <div className="bg-white border-2 border-emerald-500 rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Quote Request Received Successfully
                  </span>
                  <h3 className="text-xl font-bold text-gray-900">
                    Reference ID: <span className="font-mono text-[#E60012]">{submittedQuote.quoteId}</span>
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyQuoteId}
                  className="px-3.5 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedId ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedId ? 'Copied' : 'Copy ID'}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#E60012]" />
                  <span>Print Receipt</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Estimated Budget Range</span>
                <span className="text-xl font-black text-gray-900 font-mono">
                  ${submittedQuote.estimatedRange.min.toLocaleString()} - ${submittedQuote.estimatedRange.max.toLocaleString()}
                </span>
                <span className="text-[11px] text-gray-400 block mt-1">Approximate hardware + storage + deployment</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Contact Information</span>
                <span className="font-bold text-gray-900 block">{submittedQuote.formData.fullName}</span>
                <span className="text-gray-600 truncate block">{submittedQuote.formData.email}</span>
                <span className="text-gray-600 block">{submittedQuote.formData.phone}</span>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Surveillance Scope</span>
                <span className="font-bold text-gray-900 block">{submittedQuote.formData.estimatedCameraCount} Points</span>
                <span className="text-gray-600 block">{submittedQuote.formData.storageRetention} retention</span>
                <span className="text-[#E60012] font-semibold block">{submittedQuote.formData.installationRequired}</span>
              </div>
            </div>

            <div className="text-xs text-gray-600 flex items-center gap-2 pt-2">
              <Clock className="w-4 h-4 text-[#E60012]" />
              <span>A Hi Vision field engineer will email your formal PDF quotation within 2 business hours.</span>
            </div>
          </div>
        )}

        {/* Main Form & Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Quote Submission Form */}
          <div className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 mb-2">
              Request Project Quotation &amp; Bill of Materials
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Complete the parameters below. Our calculation engine will dynamically generate real-time budgetary figures.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              {/* Step 1: Contact Details */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E60012]">
                  1. Contact &amp; Site Details
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Miller"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Company / Society / Facility Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Distribution Park"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. david@apexlogistics.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (555) 019-2831"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-gray-700 mb-1 font-semibold">Site Location City &amp; State *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dallas, TX"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: CCTV Hardware & Site */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E60012]">
                  2. Surveillance Scope
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Facility / Property Type</label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none font-medium"
                    >
                      <option value="commercial">Commercial Office &amp; IT Park</option>
                      <option value="warehouse">Warehouse &amp; Distribution Center</option>
                      <option value="residential">Gated Residential Society / High-rise</option>
                      <option value="retail">Retail Store &amp; Supermarket</option>
                      <option value="industrial">Factory &amp; Manufacturing Plant</option>
                      <option value="educational">School &amp; University Campus</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Camera Preference</label>
                    <select
                      value={formData.cameraTypePreference}
                      onChange={(e) => setFormData({ ...formData, cameraTypePreference: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none font-medium"
                    >
                      <option value="Mixed Solution Recommendation">Mixed Recommendation (Engineered Survey)</option>
                      {CCTV_PRODUCTS.map((prod) => (
                        <option key={prod.id} value={prod.modelCode}>
                          {prod.modelCode} - {prod.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Total Camera Points</label>
                    <select
                      value={formData.estimatedCameraCount}
                      onChange={(e) => setFormData({ ...formData, estimatedCameraCount: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none font-medium"
                    >
                      <option value="1-4">1 to 4 Points (Small Unit)</option>
                      <option value="5-8">5 to 8 Points (Standard)</option>
                      <option value="9-16">9 to 16 Points (Floor / Multi-room)</option>
                      <option value="17-32">17 to 32 Points (Complex)</option>
                      <option value="33+">33 to 64+ Points (Campus Wide)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Video Retention Sizing</label>
                    <select
                      value={formData.storageRetention}
                      onChange={(e) => setFormData({ ...formData, storageRetention: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none font-medium"
                    >
                      <option value="15-days">15 Days Continuous Recording</option>
                      <option value="30-days">30 Days (Standard Commercial)</option>
                      <option value="60-days">60 Days (Regulatory Compliance)</option>
                      <option value="90-days+">90+ Days (High Security / Bank)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 3: Installation & Cabling */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E60012]">
                  3. Implementation Mode
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Turnkey Installation Service</label>
                    <select
                      value={formData.installationRequired}
                      onChange={(e) => setFormData({ ...formData, installationRequired: e.target.value as 'yes-turnkey' | 'supply-only' | 'site-survey-first' })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none font-medium"
                    >
                      <option value="yes-turnkey">Full Turnkey (Wiring, Mounting, NVR Setup)</option>
                      <option value="site-survey-first">Site Inspection &amp; Survey First</option>
                      <option value="supply-only">Hardware Supply Only (Self Install)</option>
                    </select>
                  </div>

                  <div className="flex items-center pt-6">
                    <label className="flex items-center gap-2 cursor-pointer text-gray-700 select-none">
                      <input
                        type="checkbox"
                        checked={formData.cableInfrastructureNeeded}
                        onChange={(e) => setFormData({ ...formData, cableInfrastructureNeeded: e.target.checked })}
                        className="w-4 h-4 rounded text-[#E60012] focus:ring-[#E60012] border-gray-300"
                      />
                      <span>Include Cat6 Pure Copper Cable &amp; Conduit PVC Piping</span>
                    </label>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-gray-700 mb-1 font-semibold">Additional Site Notes</label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Need perimeter cameras with number plate recognition, height of ceiling is 6m, long run to guard cabin..."
                      value={formData.projectNotes}
                      onChange={(e) => setFormData({ ...formData, projectNotes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-lg bg-[#E60012] hover:bg-[#CC0010] active:scale-98 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <FileText className="w-4 h-4" />
                <span>{isSubmitting ? 'Generating Official Quote...' : 'Submit Inquiry & Generate Proposal'}</span>
              </button>
            </form>
          </div>

          {/* Right: Real-time Budgetary Estimator Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-[#E60012]" />
                  <h4 className="text-sm font-black text-gray-900">
                    Live Cost Estimator
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-[#E60012] bg-red-50 px-2 py-0.5 rounded border border-red-200">
                  Real-Time
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Camera Points ({estimate.cameraPoints} units):</span>
                  <span className="font-mono font-bold text-gray-900">${estimate.hardwareSubtotal}</span>
                </div>

                <div className="flex items-center justify-between text-gray-600">
                  <span>Storage NVR &amp; Surveillance HDDs:</span>
                  <span className="font-mono font-bold text-gray-900">${estimate.storageSubtotal}</span>
                </div>

                <div className="flex items-center justify-between text-gray-600">
                  <span>Cabling &amp; Certified Labor:</span>
                  <span className="font-mono font-bold text-gray-900">${estimate.installSubtotal}</span>
                </div>

                <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Total Budgetary Estimate</span>
                    <span className="text-[10px] text-gray-500">Includes 3-Year Warranty</span>
                  </div>
                  <span className="text-2xl font-black text-[#E60012] font-mono">
                    ${estimate.total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-red-50 rounded-lg border border-red-200 text-[11px] text-gray-700 leading-relaxed">
                <strong className="text-[#E60012]">Note:</strong> Estimated price is indicative for preliminary budgeting. A formal itemized quote will be confirmed upon CAD drawing or site visit review.
              </div>
            </div>

            {/* Direct Engineering Attribution Card */}
            <div 
              onClick={onOpenTechieFormation}
              className="bg-white border border-gray-200 hover:border-[#E60012] rounded-2xl p-6 shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                    Surveillance Software Engine
                  </span>
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#E60012] transition-colors">
                    Powered by TechieFormation
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Direct technical desk: <span className="text-[#E60012] font-medium">techieformation@gmail.com</span>
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-[#E60012] transition-colors shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* Technical FAQ Accordion */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E60012]">
              Technical Consultation
            </span>
            <h3 className="text-xl font-black text-gray-900 tracking-tight">
              Frequently Asked Questions (CCTV Engineering)
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-xl overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between bg-gray-50/50 hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-gray-900">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#E60012]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 bg-white border-t border-gray-100 text-xs text-gray-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
