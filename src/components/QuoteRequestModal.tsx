import React, { useState, useEffect } from 'react';
import { CCTVProduct, QuoteRequestFormData, SubmittedQuote } from '../types';
import { CCTV_PRODUCTS } from '../data/cctvProducts';
import { 
  X, 
  Send, 
  CheckCircle2, 
  FileText, 
  Mail, 
  Building2, 
  Calculator, 
  Clock, 
  Printer, 
  Copy, 
  Check
} from 'lucide-react';

interface QuoteRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProduct?: CCTVProduct | null;
  onOpenTechieFormation: () => void;
}

export const QuoteRequestModal: React.FC<QuoteRequestModalProps> = ({
  isOpen,
  onClose,
  preselectedProduct,
  onOpenTechieFormation
}) => {
  const [formData, setFormData] = useState<QuoteRequestFormData>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    city: '',
    propertyType: 'commercial',
    cameraTypePreference: preselectedProduct?.modelCode || 'Mixed Solution Recommendation',
    estimatedCameraCount: '5-8',
    storageRetention: '30-days',
    installationRequired: 'yes-turnkey',
    cableInfrastructureNeeded: true,
    selectedProductId: preselectedProduct?.id || '',
    selectedProductModel: preselectedProduct?.modelCode || '',
    projectNotes: preselectedProduct ? `Inquiring specifically for model ${preselectedProduct.name} (${preselectedProduct.modelCode}).` : ''
  });

  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      setFormData((prev) => ({
        ...prev,
        cameraTypePreference: preselectedProduct.modelCode,
        selectedProductId: preselectedProduct.id,
        selectedProductModel: preselectedProduct.modelCode,
        projectNotes: `Inquiring specifically for model ${preselectedProduct.name} (${preselectedProduct.modelCode}).`
      }));
    }
  }, [preselectedProduct]);

  if (!isOpen) return null;

  const calculateEstimate = () => {
    let basePerCamera = 160;
    if (formData.cameraTypePreference.includes('4K') || formData.cameraTypePreference.includes('800')) {
      basePerCamera = 210;
    } else if (formData.cameraTypePreference.includes('PTZ') || formData.cameraTypePreference.includes('950')) {
      basePerCamera = 650;
    } else if (formData.cameraTypePreference.includes('TH') || formData.cameraTypePreference.includes('Thermal')) {
      basePerCamera = 950;
    }

    let count = 6;
    if (formData.estimatedCameraCount === '1-4') count = 4;
    else if (formData.estimatedCameraCount === '5-8') count = 8;
    else if (formData.estimatedCameraCount === '9-16') count = 16;
    else if (formData.estimatedCameraCount === '17-32') count = 28;
    else if (formData.estimatedCameraCount === '33+') count = 48;

    let storageMultiplier = 250;
    if (formData.storageRetention === '15-days') storageMultiplier = 150;
    if (formData.storageRetention === '60-days') storageMultiplier = 450;
    if (formData.storageRetention === '90-days') storageMultiplier = 750;

    let installCost = 0;
    if (formData.installationRequired === 'yes-turnkey') {
      installCost = count * 65 + (formData.cableInfrastructureNeeded ? count * 45 : 0);
    }

    const cameraTotal = count * basePerCamera;
    const nvrTotal = count <= 8 ? 280 : count <= 16 ? 480 : 1200;
    const subtotal = cameraTotal + nvrTotal + storageMultiplier + installCost;

    return {
      min: Math.round(subtotal * 0.9),
      max: Math.round(subtotal * 1.15),
      currency: 'USD'
    };
  };

  const estimate = calculateEstimate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedId = `HV-RFQ-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedQuote({
        quoteId: generatedId,
        timestamp: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        estimatedRange: estimate,
        formData: { ...formData }
      });
      setIsSubmitting(false);
    }, 700);
  };

  const handleCopyQuoteId = () => {
    if (submittedQuote) {
      navigator.clipboard.writeText(submittedQuote.quoteId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden text-gray-800 my-8"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-[#E60012]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-gray-900 tracking-tight">
                  Hi Vision® Quote &amp; Inquiry Request
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded bg-red-50 border border-red-200 text-[#E60012] font-bold uppercase">
                  Fast SLA
                </span>
              </div>
              <p className="text-xs text-gray-500">
                Register brand • Powered by TechieFormation
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content area */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {!submittedQuote ? (
            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              {/* If preselected product banner */}
              {preselectedProduct && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#E60012] animate-pulse"></span>
                    <span className="text-gray-700">
                      Selected Camera: <strong className="text-[#E60012] font-mono">{preselectedProduct.modelCode}</strong> - {preselectedProduct.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#E60012] font-bold px-2 py-0.5 rounded bg-white border border-red-200">
                    {preselectedProduct.resolutionBadge}
                  </span>
                </div>
              )}

              {/* Step 1: Contact Details */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E60012] mb-3 flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5" /> 1. Contact &amp; Site Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Vance"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Company / Society / Organization *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Logistics Hub or Resident Welfare"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Work Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. dvance@apexlogistics.com"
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
                      placeholder="e.g. +1 (555) 349-2910"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-gray-700 mb-1 font-semibold">Installation City &amp; State *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Atlanta, GA"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: CCTV Scope */}
              <div className="pt-2 border-t border-gray-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E60012] mb-3">
                  2. System Configuration
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Estimated Camera Count</label>
                    <select
                      value={formData.estimatedCameraCount}
                      onChange={(e) => setFormData({ ...formData, estimatedCameraCount: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none font-medium"
                    >
                      <option value="1-4">1-4 Cameras (Small Office / Home)</option>
                      <option value="5-8">5-8 Cameras (Standard Business)</option>
                      <option value="9-16">9-16 Cameras (Multi-story Building)</option>
                      <option value="17-32">17-32 Cameras (Warehouse / Gated Society)</option>
                      <option value="33+">33+ Cameras (Enterprise / Campus Wide)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Recording Storage Retention</label>
                    <select
                      value={formData.storageRetention}
                      onChange={(e) => setFormData({ ...formData, storageRetention: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none font-medium"
                    >
                      <option value="15-days">15 Days (Basic)</option>
                      <option value="30-days">30 Days (Recommended Standard)</option>
                      <option value="60-days">60 Days (Industrial)</option>
                      <option value="90-days">90 Days (Financial / High-Security)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-1 font-semibold">Turnkey Installation Service</label>
                    <select
                      value={formData.installationRequired}
                      onChange={(e) => setFormData({ ...formData, installationRequired: e.target.value as 'yes-turnkey' | 'supply-only' | 'site-survey-first' })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] text-gray-900 outline-none font-medium"
                    >
                      <option value="yes-turnkey">Full Turnkey (Cabling + Mounting + NVR Setup)</option>
                      <option value="site-survey-first">Site Survey &amp; Engineering Plan First</option>
                      <option value="supply-only">Hardware Supply Only</option>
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
                      <span>Include Cat6 Pure Copper Cable &amp; Conduits</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Indicative Calculation Banner */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold block">
                    Estimated Budgetary Range
                  </span>
                  <span className="text-xl font-bold font-mono text-[#E60012]">
                    ${estimate.min.toLocaleString()} - ${estimate.max.toLocaleString()}
                  </span>
                </div>
                <span className="text-[11px] text-gray-400">Hardware + Storage + Deployment</span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-lg bg-[#E60012] hover:bg-[#CC0010] active:scale-98 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Generating Official Proposal...</span>
                  ) : (
                    <>
                      <FileText className="w-4 h-4" />
                      <span>Submit Inquiry &amp; Receive Formal Quote</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-gray-400 text-center mt-2">
                  No obligation • Quote processed by Hi Vision registered technical team
                </p>
              </div>
            </form>
          ) : (
            /* Submission Confirmation Receipt */
            <div className="space-y-6 animate-in zoom-in-95 duration-150 text-xs">
              <div className="text-center space-y-2 py-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Inquiry Successfully Registered</h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Your official CCTV system quote request has been transmitted to our engineering desk. A Hi Vision technical specialist will contact you within 2 business hours.
                </p>
              </div>

              {/* Quote Reference Card */}
              <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200">
                  <div>
                    <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">Quote Reference ID</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-lg font-mono font-bold text-[#E60012]">{submittedQuote.quoteId}</span>
                      <button
                        onClick={handleCopyQuoteId}
                        className="p-1 text-gray-500 hover:text-gray-800 rounded transition-colors"
                        title="Copy Quote ID"
                      >
                        {copiedId ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">Indicative Budget</span>
                    <div className="text-lg font-mono font-bold text-gray-900">
                      ${submittedQuote.estimatedRange.min.toLocaleString()} - ${submittedQuote.estimatedRange.max.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <span className="text-gray-500 block">Client Name</span>
                    <span className="font-semibold text-gray-900">{submittedQuote.formData.fullName}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Organization</span>
                    <span className="font-semibold text-gray-900">{submittedQuote.formData.companyName}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Camera Points</span>
                    <span className="font-semibold text-[#E60012]">{submittedQuote.formData.estimatedCameraCount} Points</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Service Scope</span>
                    <span className="font-semibold text-gray-900 uppercase">{submittedQuote.formData.installationRequired.replace('-', ' ')}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons in Confirmation */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="w-full sm:w-1/2 py-3 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-xs flex items-center justify-center gap-2 border border-gray-300 transition-colors"
                >
                  <Printer className="w-4 h-4 text-[#E60012]" />
                  <span>Print / Save Quote PDF</span>
                </button>

                <a
                  href={`mailto:techieformation@gmail.com?subject=Inquiry ${submittedQuote.quoteId}&body=Hello Hi Vision Team, I submitted quote inquiry ${submittedQuote.quoteId} for ${submittedQuote.formData.companyName}.`}
                  className="w-full sm:w-1/2 py-3 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors text-center"
                >
                  <Mail className="w-4 h-4" />
                  <span>Direct Email TechieFormation</span>
                </a>
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => {
                    setSubmittedQuote(null);
                    onClose();
                  }}
                  className="text-xs text-gray-500 hover:text-gray-800 underline underline-offset-4 cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
