function WorldAtlasBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#FFFFFF] select-none">
      <svg
        aria-hidden="true"
        className="h-full w-full object-cover"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
      >
        {/* Fine Latitude & Longitude Graticule */}
        <g stroke="#E5E8EC" strokeWidth="0.75">
          <line x1="0" y1="150" x2="1440" y2="150" />
          <line x1="0" y1="275" x2="1440" y2="275" />
          <line x1="0" y1="400" x2="1440" y2="400" />
          <line x1="0" y1="525" x2="1440" y2="525" strokeDasharray="4 4" />
          <line x1="0" y1="650" x2="1440" y2="650" />
          <line x1="0" y1="775" x2="1440" y2="775" />

          <line x1="180" y1="0" x2="180" y2="900" />
          <line x1="360" y1="0" x2="360" y2="900" />
          <line x1="540" y1="0" x2="540" y2="900" />
          <line x1="720" y1="0" x2="720" y2="900" strokeDasharray="4 4" />
          <line x1="900" y1="0" x2="900" y2="900" />
          <line x1="1080" y1="0" x2="1080" y2="900" />
          <line x1="1260" y1="0" x2="1260" y2="900" />
        </g>

        {/* Refined Vector World Continents */}
        <g fill="#F4F6F8" stroke="#CBD5E1" strokeLinejoin="round" strokeWidth="1">
          {/* North America */}
          <path d="M160 190 L230 165 L310 175 L350 215 L335 275 L295 315 L265 360 L235 350 L210 305 L165 265 Z" />
          {/* Greenland */}
          <path d="M365 110 L435 95 L465 140 L415 175 L370 155 Z" />
          {/* South America */}
          <path d="M295 405 L355 415 L395 475 L370 570 L325 660 L295 635 L285 525 L270 455 Z" />
          {/* Europe */}
          <path d="M595 190 L665 170 L725 185 L740 245 L695 275 L635 280 L595 245 Z" />
          {/* UK & Ireland */}
          <path d="M565 205 L582 198 L585 225 L568 230 Z" />
          {/* Africa */}
          <path d="M605 310 L695 305 L755 345 L775 435 L735 545 L685 605 L650 560 L635 455 L585 395 Z" />
          {/* Asia */}
          <path d="M745 175 L920 150 L1085 175 L1175 235 L1140 315 L1065 365 L985 385 L920 415 L855 395 L810 350 L755 315 L735 245 Z" />
          {/* Indian Subcontinent */}
          <path d="M885 355 L935 355 L955 410 L915 465 L885 410 Z" />
          {/* Japan */}
          <path d="M1175 265 L1195 255 L1205 290 L1182 305 Z" />
          {/* Southeast Asia */}
          <path d="M1015 445 L1075 440 L1095 470 L1035 475 Z" />
          {/* Australia */}
          <path d="M1075 545 L1185 535 L1235 595 L1205 665 L1115 675 L1065 625 Z" />
        </g>

        {/* Muted Coral Weather Zones & Isobar Contours (#D98B87) */}
        <g fill="none" stroke="#D98B87" strokeLinecap="round">
          <path
            d="M510 215 C580 185, 675 205, 735 255"
            strokeOpacity="0.55"
            strokeWidth="1.25"
          />
          <path
            d="M490 245 C575 215, 685 235, 755 290"
            strokeDasharray="5 5"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <circle
            cx="915"
            cy="405"
            r="46"
            fill="#D98B87"
            fillOpacity="0.09"
            stroke="#D98B87"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle
            cx="915"
            cy="405"
            r="74"
            stroke="#D98B87"
            strokeDasharray="3 4"
            strokeOpacity="0.28"
            strokeWidth="0.85"
          />
          <path
            d="M1110 250 C1165 230, 1225 255, 1260 315"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <path
            d="M1040 580 C1110 545, 1200 560, 1265 615"
            strokeDasharray="4 4"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
        </g>

        {/* Minimal Cartographic City & Weather Markers */}
        <g className="tabular-nums">
          <g transform="translate(310, 278)">
            <circle cx="0" cy="0" r="3" fill="#17212B" />
            <circle cx="0" cy="0" r="7" stroke="#17212B" strokeOpacity="0.3" strokeWidth="0.75" />
            <text x="12" y="-2" fill="#17212B" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
              New York
            </text>
            <text x="12" y="11" fill="#66717D" fontFamily="Inter, sans-serif" fontSize="10">
              40.7°N · 18°C
            </text>
          </g>

          <g transform="translate(578, 218)">
            <circle cx="0" cy="0" r="3" fill="#17212B" />
            <circle cx="0" cy="0" r="7" stroke="#17212B" strokeOpacity="0.3" strokeWidth="0.75" />
            <text x="12" y="-2" fill="#17212B" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
              London
            </text>
            <text x="12" y="11" fill="#66717D" fontFamily="Inter, sans-serif" fontSize="10">
              51.5°N · 14°C
            </text>
          </g>

          <g transform="translate(915, 405)">
            <circle cx="0" cy="0" r="4" fill="#0EA5E9" />
            <circle
              cx="0"
              cy="0"
              r="11"
              stroke="#0EA5E9"
              strokeOpacity="0.4"
              strokeWidth="1"
              className="atlas-pulse"
            />
            <text x="14" y="-2" fill="#17212B" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">
              Bhopal
            </text>
            <text x="14" y="11" fill="#66717D" fontFamily="Inter, sans-serif" fontSize="10">
              23.3°N · 24°C
            </text>
          </g>

          <g transform="translate(1185, 282)">
            <circle cx="0" cy="0" r="3" fill="#17212B" />
            <circle cx="0" cy="0" r="7" stroke="#17212B" strokeOpacity="0.3" strokeWidth="0.75" />
            <text x="12" y="-2" fill="#17212B" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">
              Tokyo
            </text>
            <text x="12" y="11" fill="#66717D" fontFamily="Inter, sans-serif" fontSize="10">
              35.7°N · 16°C
            </text>
          </g>
        </g>
      </svg>

      {/* Subtle white readability veil on left/center for mobile & editorial balance */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF]/90 via-[#FFFFFF]/40 to-transparent lg:via-[#FFFFFF]/20" />
    </div>
  );
}

export default function AuthLayout({ children }) {
  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#FFFFFF] text-[#17212B]">
      <WorldAtlasBackdrop />

      {/* Main Content Area: Clean White Editorial Form Panel + Visible World Map */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-8 sm:px-10 lg:justify-start">
        <div className="w-full max-w-md rounded-2xl border border-[#E5E8EC] bg-[#FFFFFF]/95 p-7 shadow-[0_12px_40px_rgba(23,33,43,0.06)] backdrop-blur-xs sm:p-9">
          {children}
        </div>
      </div>
    </main>
  );
}
