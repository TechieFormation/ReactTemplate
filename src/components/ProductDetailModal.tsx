import React, { useState } from 'react';
import { CCTVProduct } from '../types';
import { 
  X, 
  ShieldCheck, 
  FileDown, 
  FileText, 
  Check, 
  CheckCircle2,
  Printer
} from 'lucide-react';

interface ProductDetailModalProps {
  product: CCTVProduct | null;
  onClose: () => void;
  onInquire: (product: CCTVProduct) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onInquire
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'applications'>('specs');
  const [datasheetDownloaded, setDatasheetDownloaded] = useState(false);

  if (!product) return null;

  const images = product.additionalImages?.length > 0 
    ? product.additionalImages 
    : [product.image];

  const handleDownloadDatasheet = () => {
    setDatasheetDownloaded(true);
    const content = `HI VISION® REGISTER BRAND - OFFICIAL CCTV DATASHEET\nModel: ${product.modelCode}\nName: ${product.name}\nResolution: ${product.specs.resolution}\nSensor: ${product.specs.sensor}\nFOV: ${product.specs.fov}\nNight Vision: ${product.specs.irDistance}\nIngress: ${product.specs.ingress}\nPowered by TechieFormation`;
    const element = document.createElement("a");
    const file = new Blob([content], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${product.modelCode}_HiVision_Datasheet.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setTimeout(() => setDatasheetDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-5xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden text-gray-800 my-8"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-red-50 border border-red-200 text-[#E60012] font-mono font-bold text-xs">
              {product.modelCode}
            </span>
            <span className="text-xs text-gray-500 hidden sm:inline">
              Hi Vision® Register brand • Technical Datasheet
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-200 transition-colors"
              title="Print Specification Sheet"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-200 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          {/* Top Overview: Visual Gallery & Key Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-200 relative group">
                <img
                  src={images[activeImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#1F2429] text-white text-[11px] font-bold shadow">
                  {product.resolutionBadge}
                </span>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex items-center gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx ? 'border-[#E60012] scale-105' : 'border-gray-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Meta */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase font-bold tracking-wider text-gray-500">
                    {product.category} Camera
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {product.warrantyYears}-Year Direct Replacement
                  </span>
                </div>

                <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                  {product.name}
                </h2>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.tagline}
                </p>
              </div>

              {/* Key Highlights */}
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2 text-xs">
                <span className="font-bold text-gray-900 block">Core Optical Highlights:</span>
                <div className="grid grid-cols-2 gap-2 text-gray-600">
                  <div>• Sensor: <strong className="text-gray-900">{product.specs.sensor}</strong></div>
                  <div>• FOV Angle: <strong className="text-gray-900">{product.specs.fov}</strong></div>
                  <div>• Night Range: <strong className="text-[#E60012]">{product.specs.irDistance}</strong></div>
                  <div>• Ingress: <strong className="text-gray-900">{product.specs.ingress}</strong></div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onInquire(product);
                  }}
                  className="flex-1 py-3 px-5 rounded-lg bg-[#E60012] hover:bg-[#CC0010] active:scale-98 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Inquire / Request Quote</span>
                </button>

                <button
                  onClick={handleDownloadDatasheet}
                  className="py-3 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-gray-300"
                >
                  {datasheetDownloaded ? <Check className="w-4 h-4 text-emerald-600" /> : <FileDown className="w-4 h-4" />}
                  <span>{datasheetDownloaded ? 'Downloaded' : 'PDF Datasheet'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Technical Tabs */}
          <div className="border-t border-gray-200 pt-6 space-y-4">
            <div className="flex items-center gap-4 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-3 text-xs sm:text-sm font-bold transition-all border-b-2 cursor-pointer ${
                  activeTab === 'specs'
                    ? 'border-[#E60012] text-[#E60012]'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Detailed Technical Specifications
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`pb-3 text-xs sm:text-sm font-bold transition-all border-b-2 cursor-pointer ${
                  activeTab === 'features'
                    ? 'border-[#E60012] text-[#E60012]'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Key Features
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`pb-3 text-xs sm:text-sm font-bold transition-all border-b-2 cursor-pointer ${
                  activeTab === 'applications'
                    ? 'border-[#E60012] text-[#E60012]'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                Recommended Applications
              </button>
            </div>

            {/* Tab 1: Specs Table */}
            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Model Number:</span>
                  <span className="font-mono font-bold text-gray-900">{product.modelCode}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Effective Resolution:</span>
                  <span className="font-semibold text-gray-900">{product.specs.resolution}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Image Sensor:</span>
                  <span className="font-semibold text-gray-900">{product.specs.sensor}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Optical Lens &amp; FOV:</span>
                  <span className="font-semibold text-gray-900">{product.specs.fov}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Night Vision / IR Range:</span>
                  <span className="font-semibold text-[#E60012]">{product.specs.irDistance}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Wide Dynamic Range (WDR):</span>
                  <span className="font-semibold text-gray-900">{product.specs.wdr}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Video Compression:</span>
                  <span className="font-semibold text-gray-900">{product.specs.compression}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Ingress Protection &amp; Armor:</span>
                  <span className="font-semibold text-gray-900">{product.specs.ingress}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Power Supply:</span>
                  <span className="font-semibold text-gray-900">{product.specs.power}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Operating Temperature:</span>
                  <span className="font-semibold text-gray-900">{product.specs.operatingTemp}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Dimensions:</span>
                  <span className="font-semibold text-gray-900">{product.specs.dimensions}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Net Weight:</span>
                  <span className="font-semibold text-gray-900">{product.specs.weight}</span>
                </div>
              </div>
            )}

            {/* Tab 2: Key Features */}
            {activeTab === 'features' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {product.keyHighlights.map((feat: string, idx: number) => (
                  <div key={idx} className="p-3 rounded-lg bg-gray-50 border border-gray-200 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-gray-700 font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: Applications */}
            {activeTab === 'applications' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {product.idealFor.map((app: string, idx: number) => (
                  <div key={idx} className="p-3 rounded-lg bg-red-50 border border-red-200 text-gray-800">
                    <span className="font-bold text-[#E60012] block mb-0.5">• Deployment Venue</span>
                    {app}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
