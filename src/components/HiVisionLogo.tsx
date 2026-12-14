import React from 'react';

interface HiVisionLogoProps {
  className?: string;
  variant?: 'light' | 'dark'; // light: on white/light bg; dark: on dark bg
  size?: 'sm' | 'md' | 'lg';
}

export const HiVisionLogo: React.FC<HiVisionLogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md'
}) => {
  const isDark = variant === 'dark';
  const textColor = isDark ? '#F3F4F6' : '#374151';
  const subtitleColor = isDark ? '#D1D5DB' : '#1F2937';
  const redColor = '#E60012'; // Official Hi Vision / Hikvision Red

  const scale = size === 'sm' ? 'h-9' : size === 'lg' ? 'h-16' : 'h-11';

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <svg
        viewBox="0 0 320 80"
        className={`${scale} w-auto`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Hi Vision® CCTV Camera & Digital Video Recorder"
      >
        {/* === Red "H" with technician & ladder === */}
        {/* Left vertical bar of H */}
        <path
          d="M 12 20 L 25 20 C 27 20 28 21 28 23 L 28 42 L 39 42 L 39 23 C 39 21 40 20 42 20 L 54 20 C 56 20 57 21 57 23 L 57 59 C 57 61 56 62 54 62 L 42 62 C 40 62 39 61 39 59 L 39 48 L 28 48 L 28 59 C 28 61 27 62 25 62 L 12 62 C 10 62 9 61 9 59 L 9 23 C 9 21 10 20 12 20 Z"
          fill={redColor}
        />

        {/* The "i" with technician climbing ladder installing CCTV Dome */}
        {/* Ladder */}
        <g stroke={redColor} strokeWidth="1.5" strokeLinecap="round">
          {/* Ladder rails */}
          <line x1="68" y1="28" x2="62" y2="62" />
          <line x1="75" y1="28" x2="71" y2="62" />
          {/* Rungs */}
          <line x1="67" y1="34" x2="74" y2="34" />
          <line x1="66" y1="40" x2="73" y2="40" />
          <line x1="65" y1="46" x2="72" y2="46" />
          <line x1="64" y1="52" x2="71" y2="52" />
          <line x1="63" y1="58" x2="70" y2="58" />
        </g>

        {/* Technician figure in orange/red outfit */}
        <g>
          {/* Head */}
          <circle cx="68" cy="20" r="3.2" fill="#EA580C" />
          {/* Torso */}
          <path d="M 65 24 L 71 24 L 70 33 L 66 33 Z" fill="#F97316" />
          {/* Raised Arm reaching for camera */}
          <path d="M 70 25 L 75 16 L 76.5 17 L 71 27 Z" fill="#EA580C" />
          {/* Lower Arm holding ladder */}
          <path d="M 65 26 L 61 31 L 62.5 32 L 66 27 Z" fill="#EA580C" />
          {/* Overalls / Legs on ladder */}
          <path d="M 66 33 L 64 45 L 66 45 L 68 36 L 70 44 L 72 44 L 70 33 Z" fill={redColor} />
        </g>

        {/* Red Dome CCTV Camera (The dot of the 'i') */}
        <g>
          {/* Mounting base */}
          <rect x="73" y="11" width="10" height="2.5" rx="1" fill={redColor} />
          {/* Dome bubble */}
          <path d="M 73.5 13.5 Q 78 19 82.5 13.5 Z" fill={redColor} />
          {/* Camera lens glint inside dome */}
          <circle cx="78" cy="15" r="1.5" fill="#FFFFFF" opacity="0.9" />
        </g>

        {/* === "Vision" in Charcoal Slate with Lens 'o' === */}
        {/* V */}
        <path
          d="M 92 24 L 105 57 C 105.5 58.5 106.5 59 108 59 C 109.5 59 110.5 58.5 111 57 L 124 24 L 115 24 L 108 45 L 101 24 Z"
          fill={textColor}
        />

        {/* i */}
        <rect x="127" y="22" width="7" height="6" rx="1" fill={textColor} />
        <rect x="127" y="32" width="7" height="27" rx="1" fill={textColor} />

        {/* s */}
        <path
          d="M 148 32 C 143 32 139 34 139 38 C 139 44 152 42 152 49 C 152 52 149 54 144 54 C 140 54 137 52 136 50 L 136 56 C 138 58 141 59 145 59 C 152 59 158 56 158 49 C 158 42 145 44 145 38 C 145 36 147 35 150 35 C 153 35 156 36 157 38 L 157 33 C 155 32 152 32 148 32 Z"
          fill={textColor}
        />

        {/* i */}
        <rect x="162" y="22" width="7" height="6" rx="1" fill={textColor} />
        <rect x="162" y="32" width="7" height="27" rx="1" fill={textColor} />

        {/* o (Iconic CCTV Camera Lens) */}
        <g>
          {/* Outer lens bezel */}
          <circle cx="193" cy="45" r="14.5" fill={textColor} />
          {/* Aperture ring */}
          <circle cx="193" cy="45" r="11" fill={isDark ? '#111827' : '#FFFFFF'} />
          {/* Metallic lens ring */}
          <circle cx="193" cy="45" r="9.5" fill={textColor} />
          {/* Core dark optical glass */}
          <circle cx="193" cy="45" r="7" fill={isDark ? '#030712' : '#1F2937'} />
          {/* Center sensor / red IR indicator */}
          <circle cx="193" cy="45" r="3.2" fill={redColor} />
          {/* Lens glare reflection */}
          <ellipse cx="190.5" cy="42" rx="2" ry="1.2" transform="rotate(-30 190.5 42)" fill="#FFFFFF" opacity="0.85" />
          <ellipse cx="195.5" cy="47" rx="1" ry="0.6" fill="#FFFFFF" opacity="0.4" />
        </g>

        {/* n */}
        <path
          d="M 213 32 L 219 32 L 219 37 C 221 33.5 225 32 229 32 C 235 32 239 35.5 239 42 L 239 59 L 232 59 L 232 44 C 232 40 230 38 226 38 C 222 38 219 41 219 45 L 219 59 L 213 59 Z"
          fill={textColor}
        />

        {/* Registered Trademark ® symbol */}
        <g>
          <circle cx="247" cy="27" r="4" stroke={textColor} strokeWidth="1" fill="none" />
          <text
            x="247"
            y="29.5"
            fontSize="5"
            fontWeight="bold"
            fill={textColor}
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
          >
            R
          </text>
        </g>

        {/* === Subtitle: CCTV CAMERA & DIGITAL VIDEO RECORDER === */}
        <text
          x="12"
          y="74"
          fontSize="8.5"
          fontWeight="800"
          letterSpacing="0.8"
          fill={subtitleColor}
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          CCTV CAMERA &amp; DIGITAL VIDEO RECORDER
        </text>
      </svg>
    </div>
  );
};
