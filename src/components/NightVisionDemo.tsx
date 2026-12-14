import React, { useState } from 'react';
import { Moon, Sparkles, Sliders } from 'lucide-react';

export const NightVisionDemo: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activePreset, setActivePreset] = useState<'starlight' | 'ir'>('starlight');

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 text-gray-800 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-50 border border-red-200 text-[#E60012] text-xs font-bold uppercase tracking-wider mb-2">
            <Moon className="w-3.5 h-3.5" />
            Optics Technology Showcase
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
            Hi Vision ColorVu Starlight vs Conventional IR Night Vision
          </h3>
          <p className="text-gray-500 text-sm mt-1">
            Slide horizontally to compare standard grainy black &amp; white infrared against Hi Vision F1.0 24/7 vivid color sensor.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setActivePreset('ir');
              setSliderPosition(15);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activePreset === 'ir' ? 'bg-[#1F2429] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Show Standard IR
          </button>
          <button
            onClick={() => {
              setActivePreset('starlight');
              setSliderPosition(85);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activePreset === 'starlight' ? 'bg-[#E60012] text-white shadow-sm' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Show Hi Vision Color
          </button>
        </div>
      </div>

      <div className="pt-6">
        {/* Interactive Split View Slider */}
        <div className="relative w-full h-[320px] sm:h-[420px] rounded-xl overflow-hidden select-none border border-gray-300 shadow-md group">
          {/* Layer 1: Hi Vision Full Color (Background) */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1549109926-58f039549485?auto=format&fit=crop&w=1600&q=80)',
              filter: 'brightness(1.05) contrast(1.1) saturate(1.15)'
            }}
          >
            <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-md bg-[#E60012] text-white text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-md">
              <Sparkles className="w-3.5 h-3.5" />
              HI VISION® 24/7 VIVID COLOR (F1.0)
            </div>
            
            <div className="absolute bottom-4 right-4 z-10 text-right text-xs bg-white/90 text-gray-900 px-3 py-1.5 rounded-md border border-gray-200 shadow-md backdrop-blur-sm">
              <span className="text-emerald-700 font-bold block">✓ Accurate Color Identification</span>
              <span className="text-gray-600 text-[11px]">Subject clothing &amp; vehicle paint preserved</span>
            </div>
          </div>

          {/* Layer 2: Standard Monochrome IR (Clipped with slider width) */}
          <div 
            className="absolute inset-y-0 left-0 overflow-hidden bg-cover bg-center transition-all duration-75"
            style={{
              width: `${sliderPosition}%`,
              backgroundImage: 'url(https://images.unsplash.com/photo-1549109926-58f039549485?auto=format&fit=crop&w=1600&q=80)',
              filter: 'grayscale(100%) contrast(1.5) brightness(0.7) blur(0.5px)'
            }}
          >
            <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-md bg-[#1F2429] text-gray-100 text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-md">
              <Moon className="w-3.5 h-3.5 text-gray-400" />
              CONVENTIONAL BLACK &amp; WHITE IR
            </div>

            <div className="absolute bottom-4 left-4 z-10 text-left text-xs bg-white/90 text-gray-900 px-3 py-1.5 rounded-md border border-gray-200 shadow-md backdrop-blur-sm">
              <span className="text-red-600 font-bold block">✗ Washed-out Overexposed Faces</span>
              <span className="text-gray-600 text-[11px]">Cannot distinguish vehicle paint or clothing</span>
            </div>
          </div>

          {/* Draggable Divider Bar */}
          <div 
            className="absolute inset-y-0 w-1 bg-[#E60012] cursor-ew-resize flex items-center justify-center z-20 transition-all duration-75"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-9 h-9 rounded-full bg-white border-2 border-[#E60012] flex items-center justify-center text-[#E60012] shadow-xl">
              <Sliders className="w-4 h-4" />
            </div>
          </div>

          {/* Hidden Range Input over entire area for seamless touch & drag */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => {
              setSliderPosition(Number(e.target.value));
              setActivePreset(Number(e.target.value) > 50 ? 'starlight' : 'ir');
            }}
            className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
            aria-label="Night vision comparison slider"
          />
        </div>

        {/* Feature comparison grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs">
            <span className="text-[#E60012] font-bold block mb-1">F1.0 Super Aperture</span>
            <p className="text-gray-600">Captures 400% more optical light photons than traditional F2.0 security camera lenses.</p>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs">
            <span className="text-[#E60012] font-bold block mb-1">Forensic Evidence Quality</span>
            <p className="text-gray-600">Accurately preserves suspect jacket color, vehicle paint tint, and hair tone without color bleed.</p>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs">
            <span className="text-[#E60012] font-bold block mb-1">Supplemental Soft Light</span>
            <p className="text-gray-600">Gentle 3000K warm soft light illuminates without blinding human eyes or attracting nighttime insect swarms.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
