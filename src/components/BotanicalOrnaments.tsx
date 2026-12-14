export function FourPointStar({
  className = 'w-4 h-4',
  color = '#F3D98B',
  glowColor,
}: {
  className?: string;
  color?: string;
  glowColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={
        glowColor
          ? { filter: `drop-shadow(0 0 6px ${glowColor})` }
          : undefined
      }
    >
      <path
        d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

export function GoldGeometricMandala({
  className = 'w-64 h-64',
}: {
  className?: string;
}) {
  const angles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  const cardinalAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="120" cy="120" r="112" stroke="#E7C873" strokeWidth="0.9" strokeDasharray="3 4" />
      <circle cx="120" cy="120" r="98" stroke="#E7C873" strokeWidth="1.1" />
      <circle cx="120" cy="120" r="72" stroke="#D4AF37" strokeWidth="0.9" />
      <circle cx="120" cy="120" r="44" stroke="#E7C873" strokeWidth="1" />
      <circle cx="120" cy="120" r="18" stroke="#F3D98B" strokeWidth="1.2" />

      {/* Rotated squares */}
      <rect
        x="52"
        y="52"
        width="136"
        height="136"
        stroke="#E7C873"
        strokeWidth="0.85"
      />
      <rect
        x="52"
        y="52"
        width="136"
        height="136"
        stroke="#E7C873"
        strokeWidth="0.85"
        transform="rotate(45 120 120)"
      />

      {/* Lotus / botanical geometric petals */}
      {angles.map((deg) => (
        <path
          key={deg}
          d="M120 22 C131 44, 131 64, 120 82 C109 64, 109 44, 120 22 Z"
          stroke="#E7C873"
          strokeWidth="0.9"
          transform={`rotate(${deg} 120 120)`}
        />
      ))}

      {/* Inner radial geometric lines */}
      {cardinalAngles.map((deg) => (
        <line
          key={`line-${deg}`}
          x1="120"
          y1="12"
          x2="120"
          y2="228"
          stroke="#F3D98B"
          strokeWidth="0.6"
          strokeOpacity="0.65"
          transform={`rotate(${deg} 120 120)`}
        />
      ))}

      {/* Central Four Point Star */}
      <path
        d="M120 96 L125.5 114.5 L144 120 L125.5 125.5 L120 144 L114.5 125.5 L96 120 L114.5 114.5 Z"
        fill="#F3D98B"
        fillOpacity="0.85"
      />
    </svg>
  );
}

export function GlowingLeafVine({
  className = 'w-44 h-44',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{
        transform: flip ? 'scaleX(-1)' : undefined,
        filter: 'drop-shadow(0 0 8px rgba(163, 230, 53, 0.55))',
      }}
    >
      {/* Main curving vine stem */}
      <path
        d="M14 166 C34 124, 58 92, 96 64 C122 44, 146 28, 168 14"
        stroke="#BEF264"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M42 132 C56 146, 84 148, 108 134"
        stroke="#86EFAC"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M78 86 C64 64, 62 42, 74 24"
        stroke="#86EFAC"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Botanical leaves with center veins */}
      <path
        d="M44 124 C24 114, 18 94, 28 76 C46 84, 54 102, 44 124 Z"
        fill="#A3E635"
        fillOpacity="0.22"
        stroke="#D9F99D"
        strokeWidth="1.3"
      />
      <path d="M44 124 L30 82" stroke="#ECFCCB" strokeWidth="0.9" />

      <path
        d="M84 74 C98 54, 122 52, 136 66 C120 82, 100 84, 84 74 Z"
        fill="#86EFAC"
        fillOpacity="0.24"
        stroke="#D9F99D"
        strokeWidth="1.3"
      />
      <path d="M84 74 L130 66" stroke="#ECFCCB" strokeWidth="0.9" />

      <path
        d="M126 42 C126 24, 140 12, 158 14 C154 32, 142 42, 126 42 Z"
        fill="#BEF264"
        fillOpacity="0.26"
        stroke="#ECFCCB"
        strokeWidth="1.3"
      />
      <path d="M126 42 L154 18" stroke="#ECFCCB" strokeWidth="0.9" />

      <path
        d="M88 136 C100 122, 118 122, 130 132 C118 146, 100 148, 88 136 Z"
        fill="#A3E635"
        fillOpacity="0.22"
        stroke="#D9F99D"
        strokeWidth="1.2"
      />

      {/* Glowing green magic sparkles & four-point stars */}
      <path
        d="M164 26 L166.2 31.8 L172 34 L166.2 36.2 L164 42 L161.8 36.2 L156 34 L161.8 31.8 Z"
        fill="#F3D98B"
      />
      <path
        d="M66 28 L67.8 32.2 L72 34 L67.8 35.8 L66 40 L64.2 35.8 L60 34 L64.2 32.2 Z"
        fill="#D9F99D"
      />
      <circle cx="114" cy="96" r="2.5" fill="#BEF264" />
      <circle cx="34" cy="148" r="2" fill="#D9F99D" />
    </svg>
  );
}

export function BotanicalLineDivider({
  label,
}: {
  label?: string;
}) {
  return (
    <div className="flex items-center justify-center gap-4 my-6" aria-hidden="true">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#E7C873]/70 to-[#E7C873]" />
      <svg
        viewBox="0 0 120 28"
        className="w-28 h-7 shrink-0"
        fill="none"
      >
        <path
          d="M10 14 C24 14, 34 6, 46 14 C34 22, 24 14, 10 14 Z"
          stroke="#E7C873"
          strokeWidth="1.2"
          fill="#BEF264"
          fillOpacity="0.16"
        />
        <path
          d="M110 14 C96 14, 86 6, 74 14 C86 22, 96 14, 110 14 Z"
          stroke="#E7C873"
          strokeWidth="1.2"
          fill="#BEF264"
          fillOpacity="0.16"
        />
        <path
          d="M60 3 L62.8 11.2 L71 14 L62.8 16.8 L60 25 L57.2 16.8 L49 14 L57.2 11.2 Z"
          fill="#F3D98B"
        />
      </svg>
      {label && (
        <span className="font-display text-xs tracking-wider text-[#F3D98B] whitespace-nowrap">
          {label}
        </span>
      )}
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#E7C873]/70 to-[#E7C873]" />
    </div>
  );
}

export function ParchmentCornerOrnament({
  position,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const transformMap = {
    'top-left': undefined,
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  const posClassMap = {
    'top-left': 'top-2.5 left-2.5',
    'top-right': 'top-2.5 right-2.5',
    'bottom-left': 'bottom-2.5 left-2.5',
    'bottom-right': 'bottom-2.5 right-2.5',
  };

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute w-9 h-9 ${posClassMap[position]}`}
      style={{ transform: transformMap[position] }}
    >
      <path
        d="M3 38 L3 8 C3 5.2, 5.2 3, 8 3 L38 3"
        stroke="#B88E38"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M8 22 C11 14, 14 11, 22 8"
        stroke="#4C9A2A"
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      <path
        d="M11 11 L12.4 14.6 L16 16 L12.4 17.4 L11 21 L9.6 17.4 L6 16 L9.6 14.6 Z"
        fill="#C99A3B"
        fillOpacity="0.65"
      />
    </svg>
  );
}

export function MagicSparkleField() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Gold geometric mandala watermark */}
      <GoldGeometricMandala className="absolute -right-20 -top-16 w-[380px] h-[380px] opacity-20" />
      <GoldGeometricMandala className="hidden lg:block absolute left-1/3 -bottom-28 w-[300px] h-[300px] opacity-15" />

      {/* Glowing leaf vines */}
      <GlowingLeafVine className="absolute -top-2 -left-2 w-40 h-40 sm:w-52 sm:h-52 opacity-75" />
      <GlowingLeafVine
        flip
        className="hidden sm:block absolute -bottom-2 -right-2 w-44 h-44 opacity-70"
      />

      {/* Magic green sparkles & four-point stars */}
      <div className="magic-sparkle absolute top-14 left-[28%]">
        <FourPointStar className="w-3.5 h-3.5" color="#D9F99D" glowColor="#A3E635" />
      </div>
      <div
        className="magic-sparkle absolute top-28 right-[18%]"
        style={{ animationDelay: '1.1s' }}
      >
        <FourPointStar className="w-4 h-4" color="#F3D98B" glowColor="#F3D98B" />
      </div>
      <div
        className="magic-sparkle absolute bottom-20 left-[14%]"
        style={{ animationDelay: '2.2s' }}
      >
        <FourPointStar className="w-3 h-3" color="#BEF264" glowColor="#86EFAC" />
      </div>
      <div
        className="magic-sparkle absolute bottom-14 right-[44%]"
        style={{ animationDelay: '0.7s' }}
      >
        <FourPointStar className="w-3.5 h-3.5" color="#D9F99D" glowColor="#A3E635" />
      </div>
    </div>
  );
}
