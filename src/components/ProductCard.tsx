import React from 'react';
import { CCTVProduct } from '../types';
import { 
  ShieldCheck, 
  Eye, 
  Layers, 
  FileText, 
  Check, 
  Plus, 
  CheckSquare, 
  Square,
  ArrowRight
} from 'lucide-react';

interface ProductCardProps {
  product: CCTVProduct;
  onSelectProduct: (product: CCTVProduct) => void;
  onInquire: (product: CCTVProduct) => void;
  isCompared: boolean;
  onToggleCompare: (product: CCTVProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onInquire,
  isCompared,
  onToggleCompare
}) => {
  return (
    <div className="group bg-white border border-gray-200 hover:border-[#E60012] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
      {/* Top Media Showcase */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-50 border-b border-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded bg-white/95 border border-red-200 text-[11px] font-mono font-bold text-[#E60012] shadow-sm">
            {product.modelCode}
          </span>
          <span className="px-2.5 py-1 rounded bg-[#1F2429] text-[11px] font-bold text-white shadow-sm">
            {product.resolutionBadge}
          </span>
        </div>

        {/* Compare Checkbox pill on image */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(product);
          }}
          className={`absolute bottom-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer ${
            isCompared 
              ? 'bg-[#E60012] text-white' 
              : 'bg-white/90 hover:bg-white text-gray-700 border border-gray-300'
          }`}
          title="Compare up to 3 cameras"
        >
          {isCompared ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
          <span>Compare</span>
        </button>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-gray-500 font-medium uppercase tracking-wider">{product.category} Series</span>
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {product.warrantyYears}-Yr Warranty
            </span>
          </div>

          <h3 
            onClick={() => onSelectProduct(product)}
            className="text-base font-bold text-gray-900 group-hover:text-[#E60012] transition-colors cursor-pointer line-clamp-1"
            title={product.name}
          >
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Quick Specs Matrix */}
        <div className="grid grid-cols-2 gap-2 py-3 border-y border-gray-100 text-xs bg-gray-50/70 p-2.5 rounded-lg">
          <div>
            <span className="text-gray-400 block text-[10px]">Optical Sensor:</span>
            <span className="font-semibold text-gray-800 text-[11px] truncate block">{product.specs.sensor}</span>
          </div>
          <div>
            <span className="text-gray-400 block text-[10px]">Field of View:</span>
            <span className="font-semibold text-gray-800 text-[11px] truncate block">{product.specs.fov}</span>
          </div>
          <div>
            <span className="text-gray-400 block text-[10px]">Night Vision:</span>
            <span className="font-semibold text-[#E60012] text-[11px] truncate block">{product.specs.irDistance}</span>
          </div>
          <div>
            <span className="text-gray-400 block text-[10px]">Ingress / Armor:</span>
            <span className="font-semibold text-gray-800 text-[11px] truncate block">{product.specs.ingress}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-1 grid grid-cols-2 gap-2.5">
          <button
            onClick={() => onSelectProduct(product)}
            className="w-full py-2 px-3 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-gray-600" />
            <span>View Specs</span>
          </button>

          <button
            onClick={() => onInquire(product)}
            className="w-full py-2 px-3 rounded-lg bg-[#E60012] hover:bg-[#CC0010] active:scale-98 text-white text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-sm cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Inquire</span>
          </button>
        </div>
      </div>
    </div>
  );
};
