import React, { useState } from 'react';
import { CCTVProduct, CameraCategory } from '../types';
import { CCTV_PRODUCTS } from '../data/cctvProducts';
import { ProductCard } from '../components/ProductCard';
import { 
  Search, 
  SlidersHorizontal, 
  Camera, 
  X, 
  ShieldCheck 
} from 'lucide-react';

interface ProductsPageProps {
  onSelectProduct: (product: CCTVProduct) => void;
  onInquireProduct: (product: CCTVProduct) => void;
  comparedProducts: CCTVProduct[];
  onToggleCompare: (product: CCTVProduct) => void;
  onOpenCompare: () => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onSelectProduct,
  onInquireProduct,
  comparedProducts,
  onToggleCompare,
  onOpenCompare
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CameraCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [resolutionFilter, setResolutionFilter] = useState('all');

  const categories: { id: CameraCategory; label: string }[] = [
    { id: 'all', label: 'All Cameras' },
    { id: 'bullet', label: 'Bullet Cameras' },
    { id: 'dome', label: 'Dome Cameras' },
    { id: 'ptz', label: 'PTZ Speed Domes' },
    { id: 'fisheye', label: '360° Fisheye' },
    { id: 'thermal', label: 'Thermal & Bi-Spectrum' },
    { id: 'nvr', label: 'NVR Storage Systems' }
  ];

  const filteredProducts = CCTV_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesResolution = resolutionFilter === 'all' || product.resolutionBadge.toLowerCase().includes(resolutionFilter.toLowerCase());
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.modelCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.specs.sensor.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesResolution && matchesSearch;
  });

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Banner */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-50 border border-red-200 text-[#E60012] text-xs font-bold uppercase tracking-wider mb-2">
              <Camera className="w-3.5 h-3.5" />
              Hi Vision® Register brand Catalog
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
              High-Resolution CCTV Cameras &amp; Systems
            </h1>
            <p className="text-sm text-gray-600 mt-1 max-w-2xl">
              Commercial and industrial video surveillance hardware with detailed technical datasheets, optical field-of-view angles, and direct quote requests.
            </p>
          </div>

          {comparedProducts.length > 0 && (
            <button
              onClick={onOpenCompare}
              className="px-5 py-2.5 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white font-bold text-xs flex items-center gap-2 shadow-sm active:scale-95 transition-all self-start md:self-auto cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Compare Cameras ({comparedProducts.length})</span>
            </button>
          )}
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search model (e.g. HV-B800), 4K, PTZ, Starlight..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-gray-50 border border-gray-300 focus:border-[#E60012] focus:ring-1 focus:ring-[#E60012] text-gray-900 text-xs outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Resolution Filter */}
            <div className="flex items-center gap-2 self-end md:self-auto text-xs">
              <span className="text-gray-500 font-medium">Resolution:</span>
              <select
                value={resolutionFilter}
                onChange={(e) => setResolutionFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 text-gray-800 outline-none focus:border-[#E60012] text-xs font-semibold"
              >
                <option value="all">All Resolutions</option>
                <option value="4K">4K Ultra HD (8MP)</option>
                <option value="5MP">5MP Super HD</option>
                <option value="4MP">4MP High Speed</option>
                <option value="12MP">12MP Fisheye</option>
                <option value="Thermal">Thermal 640×512</option>
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-t border-gray-100 pt-3">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#E60012] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="p-16 text-center bg-white border border-gray-200 rounded-2xl space-y-3">
            <Camera className="w-10 h-10 text-gray-400 mx-auto" />
            <h3 className="text-lg font-bold text-gray-800">No CCTV cameras match your filter</h3>
            <p className="text-xs text-gray-500">
              Try adjusting your search query or reset the resolution filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setResolutionFilter('all');
              }}
              className="px-4 py-2 bg-[#E60012] text-white text-xs font-bold rounded-lg mt-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
                onInquire={onInquireProduct}
                isCompared={comparedProducts.some((c) => c.id === product.id)}
                onToggleCompare={onToggleCompare}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
