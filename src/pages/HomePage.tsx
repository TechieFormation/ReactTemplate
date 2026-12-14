import React from 'react';
import { CCTVProduct } from '../types';
import { CCTV_PRODUCTS } from '../data/cctvProducts';
import { ProductCard } from '../components/ProductCard';
import { FovSimulator } from '../components/FovSimulator';
import { NightVisionDemo } from '../components/NightVisionDemo';
import { 
  ShieldCheck, 
  Camera, 
  Cpu, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  Activity, 
  Award,
  ChevronRight,
  ExternalLink,
  PhoneCall
} from 'lucide-react';

interface HomePageProps {
  onSelectProduct: (product: CCTVProduct) => void;
  onInquireProduct: (product: CCTVProduct) => void;
  onOpenQuickQuote: () => void;
  onOpenTechieFormation: () => void;
  setActivePage: (page: string) => void;
  comparedProducts: CCTVProduct[];
  onToggleCompare: (product: CCTVProduct) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectProduct,
  onInquireProduct,
  onOpenQuickQuote,
  onOpenTechieFormation,
  setActivePage,
  comparedProducts,
  onToggleCompare
}) => {
  const featuredProducts = CCTV_PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div className="space-y-16 pb-16 bg-[#F8F9FA] text-gray-800">
      {/* Hero Section (Hikvision Corporate White/Light Style) */}
      <section className="relative bg-white border-b border-gray-200 overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Headline & Value Statement */}
            <div className="lg:col-span-7 space-y-6">
              {/* Official Brand Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-red-50 border border-red-200 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#E60012]"></span>
                <span className="text-[#E60012] font-black uppercase tracking-wider">
                  Hi Vision® Register brand
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-gray-600 font-medium">
                  CCTV Camera &amp; Digital Video Recorder
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.15]">
                Intelligent <br />
                <span className="text-[#E60012]">
                  CCTV Video Surveillance
                </span>
                <br /> For Enterprise &amp; Industry
              </h1>

              <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
                Specialized exclusively in professional CCTV cameras and digital video recorders. Featuring 4K Starlight Bullets, IK10 Vandal Domes, 42x PTZ Speed Domes, and AI Perimeter Detection. Backed by a 3-Year Replacement Guarantee.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  onClick={onOpenQuickQuote}
                  className="px-6 py-3.5 rounded-lg bg-[#E60012] hover:bg-[#CC0010] active:scale-98 text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request Instant Quote</span>
                  <ArrowRight className="w-4 h-4 ml-0.5" />
                </button>

                <button
                  onClick={() => {
                    setActivePage('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs sm:text-sm border border-gray-300 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-[#E60012]" />
                  <span>Browse Camera Catalog</span>
                </button>
              </div>

              {/* Trust Metrics */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200 text-xs">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-gray-900 font-mono">15,000+</div>
                  <div className="text-gray-500 mt-0.5 font-medium">CCTV Points Active</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-[#E60012] font-mono">3-Year</div>
                  <div className="text-gray-500 mt-0.5 font-medium">Hardware Warranty</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-700 font-mono">99.8%</div>
                  <div className="text-gray-500 mt-0.5 font-medium">Verified System Uptime</div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-xl group">
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80"
                    alt="Hi Vision Ultra 4K CCTV Camera"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Overlaid Live Feed HUD */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#1F2429]/90 text-white font-mono text-[11px] shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#E60012] animate-pulse"></span>
                    <span>LIVE 4K • 60FPS</span>
                  </div>

                  <span className="px-2.5 py-1 rounded bg-emerald-900/90 text-emerald-200 font-mono text-[11px] font-bold shadow-sm">
                    AI TRIPWIRE: ACTIVE
                  </span>
                </div>

                <div className="p-6 bg-white border-t border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#E60012]">
                      HV-B800-4K FLAGSHIP BULLET
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      IP67 Weatherproof
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900">
                    Ultra 4K Starlight Bullet with Smart Dual-Light
                  </h3>
                  <p className="text-xs text-gray-500">
                    True 120dB hardware WDR, 60m infrared range, and active deterrence strobe.
                  </p>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      onClick={() => onSelectProduct(CCTV_PRODUCTS[0])}
                      className="text-xs text-[#E60012] hover:underline font-bold flex items-center gap-1"
                    >
                      <span>View Technical Specs</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onInquireProduct(CCTV_PRODUCTS[0])}
                      className="px-3.5 py-1.5 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white text-xs font-bold transition-colors"
                    >
                      Quote Model
                    </button>
                  </div>
                </div>
              </div>

              {/* Clickable Powered by TechieFormation Floating Badge */}
              <div 
                onClick={onOpenTechieFormation}
                className="absolute -bottom-4 -left-3 sm:-left-4 p-3 bg-white border border-gray-300 hover:border-[#E60012] rounded-xl shadow-lg flex items-center gap-3 cursor-pointer transition-all group"
                title="Click to view TechieFormation Engineering details"
              >
                <div className="w-8 h-8 rounded-lg bg-red-50 text-[#E60012] flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 block uppercase font-medium">
                    Engineering Architecture
                  </span>
                  <span className="text-xs font-bold text-gray-900 group-hover:text-[#E60012] flex items-center gap-1 transition-colors">
                    Powered by TechieFormation <ExternalLink className="w-3 h-3 text-[#E60012]" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E60012] mb-1">
              <Camera className="w-4 h-4" />
              High-Resolution CCTV Showcase
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Featured Surveillance Cameras
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Industrial grade optical sensors, anti-vandal housings, and ultra-high dynamic range.
            </p>
          </div>

          <button
            onClick={() => {
              setActivePage('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs sm:text-sm font-bold text-[#E60012] hover:underline flex items-center gap-1 group cursor-pointer"
          >
            <span>Explore All Cameras</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onSelectProduct={onSelectProduct}
              onInquire={onInquireProduct}
              isCompared={comparedProducts.some((c) => c.id === prod.id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      </section>

      {/* Interactive Lens & FOV Simulator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FovSimulator />
      </section>

      {/* Night Vision Comparison Demo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NightVisionDemo />
      </section>

      {/* Enterprise Security Standards (Hikvision Red Style) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E60012]">
            Hardware Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Engineered For Mission-Critical Security
          </h2>
          <p className="text-sm text-gray-500">
            Hi Vision cameras are validated under strict climatic and physical durability benchmarks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-[#E60012]">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-gray-900">Zero-Backdoor Security &amp; NDAA</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Strict encrypted firmware architecture compliant with security guidelines. Zero unauthenticated remote backdoors, local NVR data ownership, and TLS 1.3 stream encryption.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-[#E60012]">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-gray-900">H.265+ Smart Bandwidth Compression</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Proprietary intelligent scene encoding cuts storage bandwidth consumption by up to 75% compared to standard H.264, quadrupling hard disk recording retention days.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-[#E60012]">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-gray-900">IK10 Vandal-Proof Armor</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Cast die-aluminum housing with anti-vandal polycarbonate domes engineered to withstand heavy blunt impacts (20 Joules) and sub-zero freeze conditions.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview Banner */}
      <section className="bg-white border-y border-gray-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E60012]">
                Certified Implementation
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                Turnkey CCTV Installation &amp; Annual Maintenance (AMC)
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Beyond supplying premier camera hardware, our certified engineering team plans laser 3D site surveys, installs shielded Cat6/Fiber infrastructure, configures centralized NVR storage, and provides guaranteed 24/7 SLA maintenance.
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-700 pt-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Neat Conduit Piping &amp; Cable Trays</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Central NVR RAID 5 Storage Sizing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Remote Mobile CMS App Configuration</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>4-Hour Emergency Response SLA</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setActivePage('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold border border-gray-300 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Explore Complete Services Suite</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E60012]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-red-50 to-gray-50 p-6 sm:p-8 rounded-2xl border border-red-200 text-center space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Need an Official CCTV Quote?</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Provide your camera point count and property type for an instant customized line-item proposal from Hi Vision engineers.
              </p>
              <button
                onClick={onOpenQuickQuote}
                className="w-full py-3.5 px-4 bg-[#E60012] hover:bg-[#CC0010] active:scale-98 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Launch Quote Estimator Form</span>
              </button>
              <span className="text-[11px] text-gray-500 block">
                Direct channel • Powered by TechieFormation
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
