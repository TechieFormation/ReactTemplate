import React, { useState } from 'react';
import { Compass, Target } from 'lucide-react';

interface LensOption {
  focal: string;
  name: string;
  hFov: number;
  maxDistance: string;
  bestUse: string;
  dori: {
    detect: string;
    observe: string;
    recognize: string;
    identify: string;
  };
}

export const FovSimulator: React.FC = () => {
  const [selectedLensIndex, setSelectedLensIndex] = useState(0);

  const lenses: LensOption[] = [
    {
      focal: '2.8mm',
      name: 'Ultra-Wide Angle Lens',
      hFov: 108,
      maxDistance: '15m - 25m',
      bestUse: 'Small rooms, storefront porches, parking entrances, broad perimeter overview',
      dori: {
        detect: '56 meters',
        observe: '22 meters',
        recognize: '11 meters',
        identify: '5.6 meters'
      }
    },
    {
      focal: '3.6mm',
      name: 'Standard Broad Lens',
      hFov: 88,
      maxDistance: '25m - 40m',
      bestUse: 'Corridors, residential yards, office suites, general street views',
      dori: {
        detect: '80 meters',
        observe: '32 meters',
        recognize: '16 meters',
        identify: '8.0 meters'
      }
    },
    {
      focal: '6.0mm',
      name: 'Telephoto Corridor Lens',
      hFov: 54,
      maxDistance: '40m - 70m',
      bestUse: 'Long warehouse aisles, driveway approaches, cashier registers, fence lines',
      dori: {
        detect: '120 meters',
        observe: '48 meters',
        recognize: '24 meters',
        identify: '12 meters'
      }
    },
    {
      focal: '12.0mm',
      name: 'Long-Range Optical Telephoto',
      hFov: 28,
      maxDistance: '70m - 140m',
      bestUse: 'Gate license plate checkpoints, perimeter boundary lines, distant parking corners',
      dori: {
        detect: '220 meters',
        observe: '88 meters',
        recognize: '44 meters',
        identify: '22 meters'
      }
    }
  ];

  const current = lenses[selectedLensIndex];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 text-gray-800 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-50 border border-red-200 text-[#E60012] text-xs font-bold uppercase tracking-wider mb-2">
            <Compass className="w-3.5 h-3.5" />
            Interactive CCTV Optical Calculator
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
            Hi Vision Lens &amp; Field of View (FOV) Simulator
          </h3>
          <p className="text-gray-500 text-sm mt-1">
            Toggle focal lengths to see the exact coverage angle and DORI target identification distances.
          </p>
        </div>

        {/* Lens selector pills */}
        <div className="flex flex-wrap gap-2">
          {lenses.map((lens, idx) => (
            <button
              key={lens.focal}
              onClick={() => setSelectedLensIndex(idx)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedLensIndex === idx
                  ? 'bg-[#E60012] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {lens.focal}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        {/* Visual Cone Diagram */}
        <div className="lg:col-span-7 bg-[#1F2429] rounded-xl p-6 border border-gray-700 flex flex-col items-center justify-center relative overflow-hidden min-h-[300px]">
          {/* Grid background */}
          <div 
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'radial-gradient(#E60012 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          ></div>

          {/* SVG Camera & Cone */}
          <div className="relative w-full max-w-md h-64 flex items-center justify-center">
            {/* Camera origin */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <div className="w-12 h-10 bg-[#E60012] text-white rounded-lg flex items-center justify-center shadow-lg shadow-red-900/40">
                <span className="text-[9px] font-mono font-bold">CAM</span>
              </div>
              <span className="text-[10px] text-gray-300 mt-1 font-mono font-bold">{current.focal}</span>
            </div>

            {/* Simulated Angle Cone */}
            <svg className="w-full h-full" viewBox="0 0 400 240">
              <defs>
                <linearGradient id="coneGradRed" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#E60012" stopOpacity="0.65" />
                  <stop offset="60%" stopColor="#E60012" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#E60012" stopOpacity="0.05" />
                </linearGradient>
              </defs>

              {/* Dynamic Cone polygon based on hFov */}
              {(() => {
                const spreadY = (current.hFov / 120) * 105;
                const topY = 120 - spreadY;
                const bottomY = 120 + spreadY;
                return (
                  <g>
                    <polygon
                      points={`60,120 380,${topY} 380,${bottomY}`}
                      fill="url(#coneGradRed)"
                      stroke="#E60012"
                      strokeWidth="1.5"
                      strokeDasharray="4 2"
                      className="transition-all duration-500"
                    />

                    {/* Concentric distance arc lines */}
                    <path d={`M 140,${120 - spreadY * 0.3} A 80 80 0 0 1 140,${120 + spreadY * 0.3}`} fill="none" stroke="#F87171" strokeWidth="1" opacity="0.6" />
                    <path d={`M 220,${120 - spreadY * 0.6} A 160 160 0 0 1 220,${120 + spreadY * 0.6}`} fill="none" stroke="#F87171" strokeWidth="1" opacity="0.6" />
                    <path d={`M 300,${120 - spreadY * 0.85} A 240 240 0 0 1 300,${120 + spreadY * 0.85}`} fill="none" stroke="#F87171" strokeWidth="1" opacity="0.6" />

                    {/* Labels on arc */}
                    <text x="145" y="124" fill="#E5E7EB" fontSize="10" fontFamily="monospace">Identify</text>
                    <text x="225" y="124" fill="#E5E7EB" fontSize="10" fontFamily="monospace">Recognize</text>
                    <text x="305" y="124" fill="#E5E7EB" fontSize="10" fontFamily="monospace">Detect</text>
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="w-full flex items-center justify-between text-xs text-gray-300 pt-2 border-t border-gray-700 font-mono">
            <span>Horizontal FOV: <strong className="text-[#FF4D4F] font-bold">{current.hFov}° Angle</strong></span>
            <span>Recommended Depth: <strong className="text-white font-bold">{current.maxDistance}</strong></span>
          </div>
        </div>

        {/* DORI Standard Distance Metrics */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-[#E60012]" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                EN 62676-4 DORI Standard Distances
              </h4>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              International surveillance benchmark for clear identification of human faces and license plates.
            </p>

            <div className="space-y-2.5">
              <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">Identify (250 px/m)</span>
                  <span className="text-[11px] text-gray-500">Positive court-admissible facial identity</span>
                </div>
                <span className="text-sm font-black text-emerald-700 font-mono">{current.dori.identify}</span>
              </div>

              <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">Recognize (125 px/m)</span>
                  <span className="text-[11px] text-gray-500">Confirm known staff or registered vehicle</span>
                </div>
                <span className="text-sm font-black text-[#E60012] font-mono">{current.dori.recognize}</span>
              </div>

              <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">Observe (62 px/m)</span>
                  <span className="text-[11px] text-gray-500">General actions, clothing color &amp; movement</span>
                </div>
                <span className="text-sm font-black text-gray-800 font-mono">{current.dori.observe}</span>
              </div>

              <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">Detect (25 px/m)</span>
                  <span className="text-[11px] text-gray-500">Presence of human or vehicle in scene</span>
                </div>
                <span className="text-sm font-black text-gray-800 font-mono">{current.dori.detect}</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 bg-red-50 rounded-lg border border-red-200 text-xs text-gray-800">
            <span className="font-bold text-[#E60012] block mb-1">Recommended Deployment:</span>
            {current.bestUse}
          </div>
        </div>
      </div>
    </div>
  );
};
