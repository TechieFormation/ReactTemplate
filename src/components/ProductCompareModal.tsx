import React from 'react';
import { CCTVProduct } from '../types';
import { X, Trash2, FileText } from 'lucide-react';

interface ProductCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: CCTVProduct[];
  onRemoveFromCompare: (productId: string) => void;
  onClearCompare: () => void;
  onInquire: (product: CCTVProduct) => void;
}

export const ProductCompareModal: React.FC<ProductCompareModalProps> = ({
  isOpen,
  onClose,
  comparedProducts,
  onRemoveFromCompare,
  onClearCompare,
  onInquire
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-6xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden text-gray-800 my-8 flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="text-base font-bold text-gray-900 tracking-tight">
              Compare CCTV Cameras ({comparedProducts.length}/3)
            </h3>
            <span className="text-xs text-gray-500">Technical Spec Matrix</span>
          </div>

          <div className="flex items-center gap-3">
            {comparedProducts.length > 0 && (
              <button
                onClick={onClearCompare}
                className="text-xs text-gray-500 hover:text-[#E60012] transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table Body */}
        <div className="p-6 overflow-x-auto flex-1 text-xs">
          {comparedProducts.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-gray-500 text-sm">No cameras currently selected for comparison.</p>
              <p className="text-xs text-gray-400">
                Click the "Compare" checkbox on any camera card in the Products catalog.
              </p>
            </div>
          ) : (
            <div className="min-w-[700px]">
              {/* Product Headers Row */}
              <div className="grid grid-cols-4 gap-4 pb-6 border-b border-gray-200">
                <div className="text-xs uppercase tracking-wider text-gray-500 font-bold flex items-end">
                  Feature / Parameter
                </div>

                {comparedProducts.map((prod) => (
                  <div key={prod.id} className="relative bg-gray-50 p-4 rounded-xl border border-gray-200 flex flex-col justify-between">
                    <button
                      onClick={() => onRemoveFromCompare(prod.id)}
                      className="absolute top-2 right-2 p-1 text-gray-400 hover:text-[#E60012] hover:bg-gray-200 rounded transition-colors cursor-pointer"
                      title="Remove from comparison"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    <div className="w-full h-24 rounded-lg overflow-hidden bg-white mb-2 border border-gray-200">
                      <img 
                        src={prod.image} 
                        alt={prod.name} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <span className="text-[10px] font-mono font-bold text-[#E60012] block">{prod.modelCode}</span>
                    <h4 className="text-xs font-bold text-gray-900 line-clamp-1 mt-0.5">{prod.name}</h4>
                    <span className="text-[11px] text-gray-500">{prod.resolutionBadge}</span>

                    <button
                      onClick={() => {
                        onClose();
                        onInquire(prod);
                      }}
                      className="mt-3 w-full py-1.5 px-2 bg-[#E60012] hover:bg-[#CC0010] text-white rounded text-[11px] font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer shadow-sm"
                    >
                      <FileText className="w-3 h-3" />
                      <span>Quote</span>
                    </button>
                  </div>
                ))}
              </div>

              {/* Rows */}
              <div className="divide-y divide-gray-100 text-xs">
                {/* Resolution */}
                <div className="grid grid-cols-4 gap-4 py-3 items-center">
                  <span className="font-semibold text-gray-500">Resolution</span>
                  {comparedProducts.map((p) => (
                    <span key={p.id} className="text-gray-900 font-bold">{p.specs.resolution}</span>
                  ))}
                </div>

                {/* Sensor */}
                <div className="grid grid-cols-4 gap-4 py-3 items-center">
                  <span className="font-semibold text-gray-500">Optical Sensor</span>
                  {comparedProducts.map((p) => (
                    <span key={p.id} className="text-gray-800">{p.specs.sensor}</span>
                  ))}
                </div>

                {/* FOV */}
                <div className="grid grid-cols-4 gap-4 py-3 items-center">
                  <span className="font-semibold text-gray-500">Field of View (FOV)</span>
                  {comparedProducts.map((p) => (
                    <span key={p.id} className="text-gray-800 font-medium">{p.specs.fov}</span>
                  ))}
                </div>

                {/* Night Vision */}
                <div className="grid grid-cols-4 gap-4 py-3 items-center">
                  <span className="font-semibold text-gray-500">Night Vision Range</span>
                  {comparedProducts.map((p) => (
                    <span key={p.id} className="text-[#E60012] font-semibold">{p.specs.irDistance}</span>
                  ))}
                </div>

                {/* WDR */}
                <div className="grid grid-cols-4 gap-4 py-3 items-center">
                  <span className="font-semibold text-gray-500">Wide Dynamic Range</span>
                  {comparedProducts.map((p) => (
                    <span key={p.id} className="text-gray-800">{p.specs.wdr}</span>
                  ))}
                </div>

                {/* Ingress */}
                <div className="grid grid-cols-4 gap-4 py-3 items-center">
                  <span className="font-semibold text-gray-500">Ingress / Armor</span>
                  {comparedProducts.map((p) => (
                    <span key={p.id} className="text-gray-800">{p.specs.ingress}</span>
                  ))}
                </div>

                {/* Power */}
                <div className="grid grid-cols-4 gap-4 py-3 items-center">
                  <span className="font-semibold text-gray-500">Power Supply</span>
                  {comparedProducts.map((p) => (
                    <span key={p.id} className="text-gray-800">{p.specs.power}</span>
                  ))}
                </div>

                {/* Warranty */}
                <div className="grid grid-cols-4 gap-4 py-3 items-center">
                  <span className="font-semibold text-gray-500">Warranty</span>
                  {comparedProducts.map((p) => (
                    <span key={p.id} className="text-emerald-700 font-semibold">{p.warrantyYears} Years Direct</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
