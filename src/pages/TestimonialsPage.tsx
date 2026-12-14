import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';
import { TestimonialItem } from '../types';
import { 
  Star, 
  ShieldCheck, 
  Building2, 
  MapPin, 
  Calendar, 
  Quote, 
  Plus, 
  CheckCircle2, 
  X,
  FileText
} from 'lucide-react';

interface TestimonialsPageProps {
  onOpenQuickQuote: () => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({
  onOpenQuickQuote
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(false);

  const [newReview, setNewReview] = useState({
    name: '',
    organization: '',
    role: '',
    industry: 'Logistics & Warehousing',
    rating: 5,
    review: '',
    camerasInstalled: ''
  });

  const industries = [
    { id: 'all', label: 'All Industries' },
    { id: 'Logistics & Warehousing', label: 'Logistics & Warehousing' },
    { id: 'Residential & Gated Communities', label: 'Residential Estates' },
    { id: 'Retail & Supermarkets', label: 'Retail & Supermarkets' },
    { id: 'Education & Institutional', label: 'Education & Campuses' },
    { id: 'Manufacturing & Industrial', label: 'Manufacturing' },
    { id: 'Commercial Real Estate', label: 'Commercial Buildings' }
  ];

  const filteredTestimonials = selectedIndustry === 'all'
    ? TESTIMONIALS_DATA
    : TESTIMONIALS_DATA.filter((t) => t.industry === selectedIndustry);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedReview(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setSubmittedReview(false);
      setNewReview({
        name: '',
        organization: '',
        role: '',
        industry: 'Logistics & Warehousing',
        rating: 5,
        review: '',
        camerasInstalled: ''
      });
    }, 1500);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-50 border border-red-200 text-[#E60012] text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Client Deployments
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Customer Success Stories &amp; Case Studies
            </h1>
            <p className="text-sm text-gray-600 mt-1 max-w-2xl">
              Discover how enterprises, logistics centers, residential societies, and campuses safeguard their critical assets with Hi Vision® CCTV systems.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs flex items-center gap-2 self-start md:self-auto transition-colors cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4 text-[#E60012]" />
            <span>Submit Client Review</span>
          </button>
        </div>

        {/* Industry Filter Pills */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-2 overflow-x-auto scrollbar-none">
          {industries.map((ind) => {
            const isSelected = selectedIndustry === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustry(ind.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#E60012] text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {ind.label}
              </button>
            );
          })}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>

                  <span className="text-[11px] font-bold text-[#E60012] bg-red-50 px-2 py-0.5 rounded border border-red-200">
                    {t.systemInstalled}
                  </span>
                </div>

                <p className="text-xs text-gray-700 leading-relaxed italic">
                  "{t.review}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-2">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{t.clientName}</h4>
                  <span className="text-xs text-gray-500 block">
                    {t.designation}, <strong className="text-gray-700">{t.organization}</strong>
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#E60012]" />
                    {t.location}
                  </span>
                  <span>{t.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Review Submission Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
            <div className="bg-white rounded-2xl border border-gray-200 max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">
                  Submit Client Feedback
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submittedReview ? (
                <div className="p-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-gray-900">Thank You For Your Review</h4>
                  <p className="text-xs text-gray-500">
                    Your testimonial has been submitted to our technical validation team.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 outline-none focus:border-[#E60012]"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Organization</label>
                      <input
                        type="text"
                        required
                        value={newReview.organization}
                        onChange={(e) => setNewReview({ ...newReview, organization: e.target.value })}
                        className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 outline-none focus:border-[#E60012]"
                        placeholder="Logistics Hub Ltd"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">Designation / Role</label>
                    <input
                      type="text"
                      required
                      value={newReview.role}
                      onChange={(e) => setNewReview({ ...newReview, role: e.target.value })}
                      className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 outline-none focus:border-[#E60012]"
                      placeholder="Head of Physical Security"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">Your Testimonial</label>
                    <textarea
                      rows={4}
                      required
                      value={newReview.review}
                      onChange={(e) => setNewReview({ ...newReview, review: e.target.value })}
                      className="w-full p-2.5 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 outline-none focus:border-[#E60012]"
                      placeholder="Describe camera clarity, nighttime identification, uptime, or engineer installation quality..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                  >
                    Submit Verified Review
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
