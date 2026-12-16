import { type FC } from 'react';

interface IndustryImageProps { className?: string; }

// Education Industry
export const EducationIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Education industry - modern campus">
    <defs>
      <linearGradient id="edusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#eff6ff"/>
        <stop offset="100%" stop-color="#dbeafe"/>
      </linearGradient>
      <linearGradient id="edubuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2563EB"/>
        <stop offset="100%" stop-color="#1d4ed8"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#edusk)" rx="12"/>
    {/* Sky */}
    <ellipse cx="350" cy="40" rx="80" ry="30" fill="#bfdbfe" opacity="0.6"/>
    <ellipse cx="380" cy="25" rx="15" ry="8" fill="#93c5fd" opacity="0.5"/>
    {/* Main building */}
    <rect x="60" y="80" width="280" height="150" fill="#fff" rx="8" stroke="#bfdbfe" stroke-width="2"/>
    {/* Columns */}
    <g fill="url(#edubuild)">
      <rect x="72" y="60" width="24" height="170" rx="4"/>
      <rect x="140" y="60" width="24" height="170" rx="4"/>
      <rect x="208" y="60" width="24" height="170" rx="4"/>
      <rect x="276" y="60" width="24" height="170" rx="4"/>
      <rect x="344" y="60" width="24" height="170" rx="4"/>
    </g>
    {/* Windows */}
    <g fill="#eff6ff" stroke="#93c5fd">
      <rect x="104" y="90" width="28" height="36" rx="4"/>
      <rect x="104" y="140" width="28" height="36" rx="4"/>
      <rect x="104" y="190" width="28" height="36" rx="4"/>
      <rect x="172" y="90" width="28" height="36" rx="4"/>
      <rect x="172" y="140" width="28" height="36" rx="4"/>
      <rect x="172" y="190" width="28" height="36" rx="4"/>
      <rect x="240" y="90" width="28" height="36" rx="4"/>
      <rect x="240" y="140" width="28" height="36" rx="4"/>
      <rect x="240" y="190" width="28" height="36" rx="4"/>
      <rect x="308" y="90" width="28" height="36" rx="4"/>
      <rect x="308" y="140" width="28" height="36" rx="4"/>
      <rect x="308" y="190" width="28" height="36" rx="4"/>
    </g>
    {/* Entrance */}
    <rect x="180" y="190" width="40" height="40" fill="#1e3a5f" rx="4"/>
    <rect x="192" y="200" width="16" height="30" fill="#2563EB" rx="2"/>
    {/* Lawn */}
    <ellipse cx="200" cy="250" rx="180" ry="30" fill="#86efac" opacity="0.4"/>
    {/* Students */}
    <g>
      <circle cx="100" cy="230" r="8" fill="#2563EB" opacity="0.8"/>
      <rect x="92" y="238" width="16" height="20" fill="#1e40af" rx="2"/>
      <circle cx="150" cy="232" r="7" fill="#06B6D4" opacity="0.8"/>
      <rect x="143" y="239" width="14" height="18" fill="#0891B2" rx="2"/>
      <circle cx="300" cy="228" r="8" fill="#2563EB" opacity="0.8"/>
      <rect x="292" y="236" width="16" height="20" fill="#1e40af" rx="2"/>
      <circle cx="350" cy="232" r="7" fill="#06B6D4" opacity="0.8"/>
      <rect x="343" y="239" width="14" height="18" fill="#0891B2" rx="2"/>
    </g>
    {/* Graduation caps floating */}
    <g fill="#f59e0b" opacity="0.9">
      <path d="M80 70 L70 50 L90 50 Z M70 50 L90 50" stroke="#f59e0b" stroke-width="2" fill="none"/>
      <path d="M330 70 L320 50 L340 50 Z L320 50 L340 50" stroke="#f59e0b" stroke-width="2" fill="none"/>
    </g>
  </svg>
);

// Healthcare Industry
export const HealthcareIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Healthcare industry - modern clinic">
    <defs>
      <linearGradient id="hcsk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f0fdf4"/>
        <stop offset="100%" stop-color="#dcfce7"/>
      </linearGradient>
      <linearGradient id="hcbuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10b981"/>
        <stop offset="100%" stop-color="#059669"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#hcsk)" rx="12"/>
    {/* Building */}
    <rect x="50" y="70" width="300" height="160" fill="#fff" rx="8" stroke="#86efac" stroke-width="2"/>
    {/* Cross on building */}
    <rect x="190" y="50" width="20" height="60" fill="url(#hcbuild)" rx="4"/>
    <rect x="170" y="70" width="60" height="20" fill="url(#hcbuild)" rx="4"/>
    {/* Windows with medical cross pattern */}
    <g fill="#f0fdf4" stroke="#86efac">
      <rect x="70" y="90" width="36" height="36" rx="6"/>
      <rect x="70" y="150" width="36" height="36" rx="6"/>
      <rect x="150" y="90" width="36" height="36" rx="6"/>
      <rect x="150" y="150" width="36" height="36" rx="6"/>
      <rect x="230" y="90" width="36" height="36" rx="6"/>
      <rect x="230" y="150" width="36" height="36" rx="6"/>
      <rect x="310" y="90" width="36" height="36" rx="6"/>
      <rect x="310" y="150" width="36" height="36" rx="6"/>
    </g>
    <g fill="#10b981">
      <rect x="85" y="100" width="6" height="16" rx="2"/>
      <rect x="82" y="107" width="12" height="6" rx="2"/>
      <rect x="165" y="100" width="6" height="16" rx="2"/>
      <rect x="162" y="107" width="12" height="6" rx="2"/>
      <rect x="245" y="100" width="6" height="16" rx="2"/>
      <rect x="242" y="107" width="12" height="6" rx="2"/>
      <rect x="325" y="100" width="6" height="16" rx="2"/>
      <rect x="322" y="107" width="12" height="6" rx="2"/>
      <rect x="85" y="160" width="6" height="16" rx="2"/>
      <rect x="82" y="167" width="12" height="6" rx="2"/>
      <rect x="165" y="160" width="6" height="16" rx="2"/>
      <rect x="162" y="167" width="12" height="6" rx="2"/>
      <rect x="245" y="160" width="6" height="16" rx="2"/>
      <rect x="242" y="167" width="12" height="6" rx="2"/>
      <rect x="325" y="160" width="6" height="16" rx="2"/>
      <rect x="322" y="167" width="12" height="6" rx="2"/>
    </g>
    {/* Reception */}
    <rect x="170" y="190" width="60" height="40" fill="#ecfdf5" rx="4" stroke="#86efac"/>
    <circle cx="200" cy="200" r="8" fill="#10b981" opacity="0.2"/>
    {/* Doctors/Patients */}
    <g>
      <circle cx="100" cy="230" r="10" fill="#10b981" opacity="0.9"/>
      <ellipse cx="100" cy="250" rx="14" ry="10" fill="#047857"/>
      <rect x="94" y="234" width="12" height="8" fill="#fff" opacity="0.3" rx="2"/>
      <circle cx="180" cy="232" r="9" fill="#fff" opacity="0.9"/>
      <ellipse cx="180" cy="250" rx="12" ry="10" fill="#10b981"/>
      <circle cx="280" cy="228" r="10" fill="#10b981" opacity="0.9"/>
      <ellipse cx="280" cy="248" rx="14" ry="10" fill="#047857"/>
      <circle cx="340" cy="232" r="9" fill="#fff" opacity="0.9"/>
      <ellipse cx="340" cy="250" rx="12" ry="10" fill="#10b981"/>
    </g>
    {/* Ambulance */}
    <rect x="320" y="200" width="50" height="24" fill="#fff" rx="4" stroke="#86efac"/>
    <rect x="330" y="204" width="8" height="16" fill="#ef4444" rx="2"/>
    <rect x="346" y="204" width="8" height="16" fill="#ef4444" rx="2"/>
    <circle cx="325" cy="224" r="4" fill="#334155"/>
    <circle cx="355" cy="224" r="4" fill="#334155"/>
  </svg>
);

// Retail Industry
export const RetailIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Retail industry - modern storefront">
    <defs>
      <linearGradient id="retsk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff7ed"/>
        <stop offset="100%" stop-color="#ffedd5"/>
      </linearGradient>
      <linearGradient id="retbuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#retsk)" rx="12"/>
    {/* Storefront */}
    <rect x="40" y="80" width="320" height="140" fill="#fff" rx="8" stroke="#fed7aa" stroke-width="2"/>
    {/* Awning */}
    <path d="M30 80 Q100 50 190 70 Q280 90 370 80" fill="url(#retbuild)" opacity="0.9"/>
    <path d="M30 80 Q100 50 190 70 Q280 90 370 80" stroke="#fff" stroke-width="2" fill="none" opacity="0.3" stroke-dasharray="10 5"/>
    {/* Shop windows */}
    <g fill="#fffef0" stroke="#fed7aa">
      <rect x="60" y="100" width="90" height="100" rx="6"/>
      <rect x="165" y="100" width="70" height="100" rx="6"/>
      <rect x="250" y="100" width="90" height="100" rx="6"/>
    </g>
    {/* Products in windows */}
    <g fill="#f97316" opacity="0.9">
      <circle cx="105" cy="130" r="16"/>
      <circle cx="105" cy="170" r="12"/>
      <rect x="180" y="120" width="40" height="60" rx="4"/>
      <circle cx="295" cy="140" r="18"/>
      <rect x="275" y="175" width="40" height="12" rx="2" fill="#ea580c" opacity="0.7"/>
    </g>
    {/* Entrance */}
    <rect x="190" y="160" width="20" height="60" fill="#ea580c" rx="2"/>
    <rect x="195" y="165" width="10" height="50" fill="#fff" opacity="0.3" rx="2"/>
    {/* Shopping bags */}
    <g>
      <rect x="80" y="230" width="24" height="30" fill="#f97316" rx="2"/>
      <path d="M80 230 Q104 220 92 230" stroke="#ea580c" stroke-width="3" fill="none"/>
      <rect x="140" y="230" width="28" height="32" fill="#10b981" rx="2"/>
      <path d="M140 230 Q168 220 156 230" stroke="#059669" stroke-width="3" fill="none"/>
      <rect x="200" y="230" width="24" height="30" fill="#2563EB" rx="2"/>
      <path d="M200 230 Q224 220 212 230" stroke="#1d4ed8" stroke-width="3" fill="none"/>
      <rect x="260" y="230" width="26" height="34" fill="#f59e0b" rx="2"/>
      <path d="M260 230 Q286 220 274 230" stroke="#d97706" stroke-width="3" fill="none"/>
       <rect x="320" y="230" width="22" height="28" fill="#ec4899" rx="2"/>
      <path d="M320 230 Q342 220 330 230" stroke="#db2777" stroke-width="3" fill="none"/>
    </g>
    {/* POS terminal */}
    <rect x="300" y="150" width="40" height="30" fill="#1e293b" rx="4"/>
    <rect x="305" y="154" width="30" height="14" fill="#0f172a" rx="2"/>
    <rect x="308" y="156" width="12" height="4" fill="#22c55e" rx="1"/>
    <rect x="308" y="162" width="20" height="4" fill="#22c55e" rx="1"/>
  </svg>
);

// E-commerce Industry
export const EcommerceIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-commerce industry - digital warehouse">
    <defs>
      <linearGradient id="ecsk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fdf4ff"/>
        <stop offset="100%" stop-color="#fae8ff"/>
      </linearGradient>
      <linearGradient id="ecbuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d946ef"/>
        <stop offset="100%" stop-color="#c026d3"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#ecsk)" rx="12"/>
    {/* Warehouse building */}
    <rect x="30" y="60" width="340" height="170" fill="#fff" rx="8" stroke="#f0abfc" stroke-width="2"/>
    {/* Loading docks */}
    <g fill="#f0abfc">
      <rect x="40" y="180" width="60" height="40" rx="4"/>
      <rect x="120" y="180" width="60" height="40" rx="4"/>
      <rect x="200" y="180" width="60" height="40" rx="4"/>
      <rect x="280" y="180" width="60" height="40" rx="4"/>
    </g>
    {/* Trucks at docks */}
    <g>
      <rect x="30" y="150" width="75" height="35" fill="#d946ef" opacity="0.9" rx="4"/>
      <rect x="35" y="145" width="30" height="10" fill="#fff" opacity="0.3" rx="2"/>
      <circle cx="45" cy="215" r="6" fill="#334155"/>
      <circle cx="90" cy="215" r="6" fill="#334155"/>

      <rect x="115" y="150" width="75" height="35" fill="#c026d3" opacity="0.9" rx="4"/>
      <rect x="120" y="145" width="30" height="10" fill="#fff" opacity="0.3" rx="2"/>
      <circle cx="130" cy="215" r="6" fill="#334155"/>
      <circle cx="175" cy="215" r="6" fill="#334155"/>

      <rect x="195" y="150" width="75" height="35" fill="#d946ef" opacity="0.9" rx="4"/>
      <circle cx="210" cy="215" r="6" fill="#334155"/>
      <circle cx="255" cy="215" r="6" fill="#334155"/>

      <rect x="275" y="150" width="75" height="35" fill="#c026d3" opacity="0.9" rx="4"/>
      <circle cx="290" cy="215" r="6" fill="#334155"/>
      <circle cx="335" cy="215" r="6" fill="#334155"/>
    </g>
    {/* Conveyor belt */}
    <rect x="40" y="90" width="300" height="8" fill="#f0abfc" rx="4"/>
    <g fill="#d946ef">
      <rect x="50" y="88" width="16" height="12" rx="2"/>
      <rect x="110" y="88" width="16" height="12" rx="2"/>
      <rect x="170" y="88" width="16" height="12" rx="2"/>
      <rect x="230" y="88" width="16" height="12" rx="2"/>
      <rect x="290" y="88" width="16" height="12" rx="2"/>
    </g>
    {/* Boxes on conveyor */}
    <g fill="#fff" stroke="#f0abfc" stroke-width="1.5" rx="3">
      <rect x="48" y="70" width="28" height="20"/>
      <rect x="108" y="70" width="32" height="22"/>
      <rect x="168" y="70" width="24" height="18"/>
      <rect x="228" y="70" width="30" height="20"/>
      <rect x="288" y="70" width="26" height="18"/>
    </g>
    {/* Shipping labels */}
    <g fill="#d946ef" font-size="5" font-family="system-ui" font-weight="600">
      <text x="62" y="83" text-anchor="middle">SHIP</text>
      <text x="124" y="83" text-anchor="middle">PACK</text>
      <text x="180" y="83" text-anchor="middle">SEND</text>
      <text x="243" y="83" text-anchor="middle">GO</text>
      <text x="301" y="83" text-anchor="middle">NOW</text>
    </g>
    {/* Digital overlay - phone with cart */}
    <rect x="350" y="40" width="36" height="64" fill="#1e293b" rx="6" transform="rotate(-15 368 72)"/>
    <rect x="354" y="48" width="28" height="48" fill="#fff" rx="4" transform="rotate(-15 368 72)"/>
    <circle cx="368" cy="60" r="10" fill="#d946ef" transform="rotate(-15 368 72)"/>
    <path d="M358 72 L363 78 L378 60" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-15 368 72)"/>
    {/* Laptop */}
    <rect x="10" y="40" width="50" height="32" fill="#1e293b" rx="4"/>
    <rect x="14" y="44" width="42" height="24" fill="#fdf4ff" rx="2"/>
    <rect x="18" y="50" width="34" height="4" fill="#d946ef" rx="1"/>
    <rect x="18" y="56" width="24" height="3" fill="#f0abfc" rx="1"/>
    <rect x="18" y="61" width="30" height="3" fill="#f0abfc" rx="1"/>
  </svg>
);

// Manufacturing Industry
export const ManufacturingIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Manufacturing industry - modern factory">
    <defs>
      <linearGradient id="mansk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fef3c7"/>
        <stop offset="100%" stop-color="#fde68a"/>
      </linearGradient>
      <linearGradient id="manbuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ca8a04"/>
        <stop offset="100%" stop-color="#a16207"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#mansk)" rx="12"/>
    {/* Factory building */}
    <rect x="20" y="50" width="360" height="180" fill="#fff" rx="8" stroke="#fcd34d" stroke-width="2"/>
    {/* Roof sawtooth */}
    <path d="M20 50 L60 30 L100 50 L140 30 L180 50 L220 30 L260 50 L300 30 L340 50 L380 30" stroke="#a16207" stroke-width="3" fill="none"/>
    {/* Chimneys with clean steam */}
    <g fill="#64748b">
      <rect x="60" y="10" width="16" height="45" rx="2"/>
      <rect x="160" y="10" width="16" height="55" rx="2"/>
      <rect x="260" y="10" width="16" height="40" rx="2"/>
      <rect x="340" y="10" width="16" height="50" rx="2"/>
    </g>
    <g fill="#94a3b8" opacity="0.5">
      <ellipse cx="68" cy="0" rx="12" ry="20"/>
      <ellipse cx="168" cy="0" rx="12" ry="25"/>
      <ellipse cx="268" cy="0" rx="12" ry="18"/>
      <ellipse cx="348" cy="0" rx="12" ry="22"/>
    </g>
    {/* Windows */}
    <g fill="#fef3c7" stroke="#fcd34d">
      <rect x="40" y="70" width="32" height="36" rx="4"/>
      <rect x="40" y="120" width="32" height="36" rx="4"/>
      <rect x="40" y="170" width="32" height="36" rx="4"/>
      <rect x="100" y="70" width="32" height="36" rx="4"/>
      <rect x="100" y="120" width="32" height="36" rx="4"/>
      <rect x="100" y="170" width="32" height="36" rx="4"/>
      <rect x="160" y="70" width="32" height="36" rx="4"/>
      <rect x="160" y="120" width="32" height="36" rx="4"/>
      <rect x="160" y="170" width="32" height="36" rx="4"/>
      <rect x="220" y="70" width="32" height="36" rx="4"/>
      <rect x="220" y="120" width="32" height="36" rx="4"/>
      <rect x="220" y="170" width="32" height="36" rx="4"/>
      <rect x="280" y="70" width="32" height="36" rx="4"/>
      <rect x="280" y="120" width="32" height="36" rx="4"/>
      <rect x="280" y="170" width="32" height="36" rx="4"/>
      <rect x="340" y="70" width="32" height="36" rx="4"/>
      <rect x="340" y="120" width="32" height="36" rx="4"/>
      <rect x="340" y="170" width="32" height="36" rx="4"/>
    </g>
    {/* Robotic arms */}
    <g stroke="#ca8a04" stroke-width="3" stroke-linecap="round">
      <path d="M130 80 Q110 60 90 90"/>
      <circle cx="90" cy="90" r="6" fill="#ca8a04"/>
      <path d="M230 80 Q250 60 270 90"/>
      <circle cx="270" cy="90" r="6" fill="#ca8a04"/>
      <path d="M330 120 Q350 100 370 120"/>
      <circle cx="370" cy="120" r="6" fill="#ca8a04"/>
    </g>
    {/* Conveyor with parts */}
    <rect x="40" y="220" width="300" height="12" fill="#ca8a04" rx="4"/>
    <g fill="#fff" stroke="#fcd34d" stroke-width="1.5" rx="2">
      <rect x="50" y="210" width="20" height="14"/>
      <rect x="110" y="210" width="24" height="16"/>
      <rect x="170" y="210" width="18" height="12"/>
      <rect x="230" y="210" width="22" height="14"/>
      <rect x="290" y="210" width="20" height="14"/>
    </g>
    {/* Quality check station */}
    <rect x="30" y="150" width="40" height="50" fill="#ecfdf5" rx="6" stroke="#86efac"/>
    <circle cx="50" cy="170" r="10" fill="#10b981" opacity="0.2"/>
    <path d="M42 170 L48 176 L58 164" stroke="#10b981" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    {/* Tablet showing data */}
    <rect x="330" y="150" width="40" height="55" fill="#1e293b" rx="6"/>
    <rect x="334" y="154" width="32" height="47" fill="#fef3c7" rx="4"/>
    <rect x="338" y="158" width="24" height="4" fill="#ca8a04" rx="1"/>
    <rect x="338" y="164" width="20" height="3" fill="#fcd34d" rx="1"/>
    <rect x="338" y="169" width="28" height="3" fill="#fcd34d" rx="1"/>
    <rect x="338" y="174" width="18" height="3" fill="#fcd34d" rx="1"/>
    <rect x="338" y="180" width="14" height="12" fill="#86efac" rx="2"/>
    <text x="350" y="188" fill="#047857" font-size="6" font-family="system-ui" text-anchor="middle" font-weight="600">98.5%</text>
  </svg>
);

// Real Estate Industry
export const RealEstateIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Real estate industry - modern properties">
    <defs>
      <linearGradient id="resk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ecfdf5"/>
        <stop offset="100%" stop-color="#d1fae5"/>
      </linearGradient>
      <linearGradient id="rebuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#059669"/>
        <stop offset="100%" stop-color="#047857"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#resk)" rx="12"/>
    {/* Sky */}
    <ellipse cx="50" cy="40" rx="60" ry="25" fill="#86efac" opacity="0.4"/>
    {/* Property 1 - Modern house */}
    <g transform="translate(20, 70)">
      <path d="M0 140 L40 60 L80 140 Z" fill="#fff" stroke="#86efac" stroke-width="2"/>
      <rect x="10" y="90" width="60" height="50" fill="#ecfdf5" rx="4" stroke="#86efac"/>
      <rect x="18" y="100" width="20" height="40" fill="#d1fae5" rx="2"/>
       <rect x="42" y="100" width="20" height="40" fill="#d1fae5" rx="2"/>
      <rect x="20" y="115" width="40" height="15" fill="#059669" rx="2"/>
    </g>
    {/* Property 2 - Apartment */}
    <g transform="translate(130, 50)">
      <rect x="0" y="0" width="100" height="160" fill="#fff" rx="6" stroke="#86efac" stroke-width="2"/>
      <g fill="#d1fae5" stroke="#86efac">
        <rect x="10" y="15" width="30" height="30" rx="3"/>
        <rect x="60" y="15" width="30" height="30" rx="3"/>
        <rect x="10" y="55" width="30" height="30" rx="3"/>
        <rect x="60" y="55" width="30" height="30" rx="3"/>
        <rect x="10" y="95" width="30" height="30" rx="3"/>
        <rect x="60" y="95" width="30" height="30" rx="3"/>
        <rect x="10" y="135" width="30" height="30" rx="3"/>
        <rect x="60" y="135" width="30" height="30" rx="3"/>
      </g>
      <rect x="35" y="160" width="30" height="10" fill="#059669" rx="3"/>
    </g>
    {/* Property 3 - Villa */}
    <g transform="translate(270, 80)">
      <path d="M0 120 L50 20 L100 120 Z" fill="#fff" stroke="#86efac" stroke-width="2"/>
      <rect x="15" y="60" width="70" height="60" fill="#ecfdf5" rx="4" stroke="#86efac"/>
      <circle cx="50" cy="90" r="12" fill="#d1fae5" stroke="#86efac" stroke-width="1.5"/>
      <rect x="35" y="80" width="30" height="20" fill="#059669" rx="3"/>
    </g>
    {/* Sold signs */}
    <g fill="#f59e0b">
      <path d="M50 60 L40 40 L60 40 Z" transform="translate(20, 70)"/>
      <rect x="42" y="35" width="16" height="8" rx="1" transform="translate(20, 70)"/>
      <path d="M50 40 L40 20 L60 20 Z" transform="translate(130, 50)"/>
      <rect x="42" y="15" width="16" height="8" rx="1" transform="translate(130, 50)"/>
      <path d="M50 10 L40 -10 L60 -10 Z" transform="translate(270, 80)"/>
      <rect x="42" y="-15" width="16" height="8" rx="1" transform="translate(270, 80)"/>
    </g>
    <g fill="#f59e0b" font-size="5" font-family="system-ui" font-weight="700">
      <text x="50" y="30" text-anchor="middle" transform="translate(20, 70)">SOLD</text>
      <text x="50" y="10" text-anchor="middle" transform="translate(130, 50)">SOLD</text>
      <text x="50" y="-20" text-anchor="middle" transform="translate(270, 80)">SOLD</text>
    </g>
    {/* Map pins */}
    <g fill="#059669">
      <path d="M90 220 Q90 200 80 200 Q70 200 70 220 Q70 230 80 240 Q90 230 90 220" transform="translate(20, 70)"/>
      <circle cx="85" cy="215" r="4" fill="#fff" transform="translate(20, 70)"/>
      <path d="M90 200 Q90 180 80 180 Q70 180 70 200 Q70 210 80 220 Q90 210 90 200" transform="translate(130, 50)"/>
      <circle cx="85" cy="195" r="4" fill="#fff" transform="translate(130, 50)"/>
      <path d="M90 200 Q90 180 80 180 Q70 180 70 200 Q70 210 80 220 Q90 210 90 200" transform="translate(270, 80)"/>
      <circle cx="85" cy="195" r="4" fill="#fff" transform="translate(270, 80)"/>
    </g>
    {/* Agent with tablet */}
    <rect x="300" y="180" width="80" height="100" fill="#fff" rx="12" stroke="#86efac" stroke-width="2"/>
    <rect x="308" y="188" width="64" height="84" fill="#ecfdf5" rx="8"/>
    <rect x="316" y="200" width="48" height="12" fill="#059669" rx="3"/>
    <rect x="316" y="220" width="48" height="4" fill="#86efac" rx="1"/>
    <rect x="316" y="230" width="36" height="4" fill="#86efac" rx="1"/>
    <rect x="316" y="240" width="56" height="4" fill="#86efac" rx="1"/>
    <rect x="316" y="250" width="40" height="4" fill="#86efac" rx="1"/>
    {/* House icons on tablet */}
    <g fill="#059669" opacity="0.8">
      <path d="M322 230 L328 224 L334 230 Z" stroke="#059669" stroke-width="1.5" fill="none"/>
      <path d="M338 230 L344 224 L350 230 Z" stroke="#059669" stroke-width="1.5" fill="none"/>
    </g>
  </svg>
);

// Hospitality Industry
export const HospitalityIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hospitality industry - luxury hotel">
    <defs>
      <linearGradient id="hossk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fef3c7"/>
        <stop offset="100%" stop-color="#fde68a"/>
      </linearGradient>
      <linearGradient id="hosbuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#d97706"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#hossk)" rx="12"/>
    {/* Hotel building */}
    <rect x="30" y="30" width="340" height="200" fill="#fff" rx="8" stroke="#fcd34d" stroke-width="2"/>
    {/* Floors */}
    <g stroke="#fcd34d" stroke-width="1.5">
      <line x1="30" y1="65" x2="370" y2="65"/>
      <line x1="30" y1="100" x2="370" y2="100"/>
      <line x1="30" y1="135" x2="370" y2="135"/>
      <line x1="30" y1="170" x2="370" y2="170"/>
    </g>
    {/* Windows per floor */}
    <g fill="#fef3c7" stroke="#fcd34d">
      <rect x="45" y="38" width="28" height="22" rx="3"/>
      <rect x="85" y="38" width="28" height="22" rx="3"/>
      <rect x="125" y="38" width="28" height="22" rx="3"/>
      <rect x="165" y="38" width="28" height="22" rx="3"/>
      <rect x="205" y="38" width="28" height="22" rx="3"/>
      <rect x="245" y="38" width="28" height="22" rx="3"/>
      <rect x="285" y="38" width="28" height="22" rx="3"/>
      <rect x="325" y="38" width="28" height="22" rx="3"/>

      <rect x="45" y="73" width="28" height="22" rx="3"/>
      <rect x="85" y="73" width="28" height="22" rx="3"/>
      <rect x="125" y="73" width="28" height="22" rx="3"/>
      <rect x="165" y="73" width="28" height="22" rx="3"/>
      <rect x="205" y="73" width="28" height="22" rx="3"/>
      <rect x="245" y="73" width="28" height="22" rx="3"/>
      <rect x="285" y="73" width="28" height="22" rx="3"/>
      <rect x="325" y="73" width="28" height="22" rx="3"/>

      <rect x="45" y="108" width="28" height="22" rx="3"/>
      <rect x="85" y="108" width="28" height="22" rx="3"/>
      <rect x="125" y="108" width="28" height="22" rx="3"/>
      <rect x="165" y="108" width="28" height="22" rx="3"/>
      <rect x="205" y="108" width="28" height="22" rx="3"/>
      <rect x="245" y="108" width="28" height="22" rx="3"/>
      <rect x="285" y="108" width="28" height="22" rx="3"/>
      <rect x="325" y="108" width="28" height="22" rx="3"/>

      <rect x="45" y="143" width="28" height="22" rx="3"/>
      <rect x="85" y="143" width="28" height="22" rx="3"/>
      <rect x="125" y="143" width="28" height="22" rx="3"/>
      <rect x="165" y="143" width="28" height="22" rx="3"/>
      <rect x="205" y="143" width="28" height="22" rx="3"/>
      <rect x="245" y="143" width="28" height="22" rx="3"/>
      <rect x="285" y="143" width="28" height="22" rx="3"/>
      <rect x="325" y="143" width="28" height="22" rx="3"/>
    </g>
    {/* Lit windows */}
    <g fill="#f59e0b" opacity="0.9">
      <rect x="55" y="42" width="16" height="12" rx="2"/>
      <rect x="135" y="42" width="16" height="12" rx="2"/>
      <rect x="215" y="42" width="16" height="12" rx="2"/>
      <rect x="295" y="42" width="16" height="12" rx="2"/>
      <rect x="55" y="77" width="16" height="12" rx="2"/>
      <rect x="175" y="77" width="16" height="12" rx="2"/>
      <rect x="255" y="77" width="16" height="12" rx="2"/>
      <rect x="95" y="112" width="16" height="12" rx="2"/>
      <rect x="215" y="112" width="16" height="12" rx="2"/>
      <rect x="335" y="112" width="16" height="12" rx="2"/>
      <rect x="135" y="147" width="16" height="12" rx="2"/>
      <rect x="295" y="147" width="16" height="12" rx="2"/>
    </g>
    {/* Entrance canopy */}
    <path d="M140 200 Q200 180 260 200" stroke="url(#hosbuild)" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="180" y="170" width="40" height="30" fill="url(#hosbuild)" rx="4"/>
    <rect x="190" y="175" width="20" height="20" fill="#fff" opacity="0.3" rx="2"/>
    {/* Concierge */}
    <circle cx="200" cy="210" r="12" fill="#d97706" opacity="0.9"/>
    <ellipse cx="200" cy="230" rx="16" ry="10" fill="#ca8a04"/>
    {/* Luggage cart */}
    <rect x="120" y="210" width="30" height="20" fill="#fff" rx="3" stroke="#fcd34d"/>
    <rect x="122" y="200" width="26" height="12" fill="#fef3c7" rx="2"/>
    <circle cx="125" cy="230" r="4" fill="#64748b"/>
    <circle cx="145" cy="230" r="4" fill="#64748b"/>
    {/* Guest with suitcase */}
    <circle cx="300" cy="210" r="10" fill="#d97706" opacity="0.9"/>
    <ellipse cx="300" cy="230" rx="14" ry="10" fill="#ca8a04"/>
    <rect x="312" y="215" width="12" height="20" fill="#fff" rx="2"/>
    <rect x="314" y="210" width="8" height="8" fill="#f59e0b" rx="1"/>
    {/* Stars rating */}
    <g fill="#f59e0b" transform="translate(50, 20)">
      <polygon points="15,0 18,8 26,8 20,13 22,21 15,17 8,21 10,13 4,8 12,8" transform="scale(0.6) translate(0,0)"/>
      <polygon points="15,0 18,8 26,8 20,13 22,21 15,17 8,21 10,13 4,8 12,8" transform="scale(0.6) translate(30,0)"/>
      <polygon points="15,0 18,8 26,8 20,13 22,21 15,17 8,21 10,13 4,8 12,8" transform="scale(0.6) translate(60,0)"/>
      <polygon points="15,0 18,8 26,8 20,13 22,21 15,17 8,21 10,13 4,8 12,8" transform="scale(0.6) translate(90,0)"/>
      <polygon points="15,0 18,8 26,8 20,13 22,21 15,17 8,21 10,13 4,8 12,8" transform="scale(0.6) translate(120,0)" opacity="0.4"/>
    </g>
  </svg>
);

// Startups Industry
export const StartupsIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Startups industry - innovation hub">
    <defs>
      <linearGradient id="stsk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#faf5ff"/>
        <stop offset="100%" stop-color="#f3e8ff"/>
      </linearGradient>
      <linearGradient id="stbuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8b5cf6"/>
        <stop offset="100%" stop-color="#7c3aed"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#stsk)" rx="12"/>
    {/* Co-working space */}
    <rect x="20" y="20" width="360" height="220" fill="#fff" rx="8" stroke="#e9d5ff" stroke-width="2"/>
    {/* Desks with laptops */}
    <g fill="#1e293b" rx="4">
      <rect x="40" y="50" width="50" height="32"/>
      <rect x="110" y="50" width="50" height="32"/>
      <rect x="180" y="50" width="50" height="32"/>
      <rect x="250" y="50" width="50" height="32"/>
      <rect x="320" y="50" width="50" height="32"/>

      <rect x="40" y="130" width="50" height="32"/>
      <rect x="110" y="130" width="50" height="32"/>
      <rect x="180" y="130" width="50" height="32"/>
      <rect x="250" y="130" width="50" height="32"/>
      <rect x="320" y="130" width="50" height="32"/>
    </g>
    <g fill="#8b5cf6" opacity="0.9">
      <rect x="48" y="54" width="34" height="24" rx="2"/>
      <rect x="118" y="54" width="34" height="24" rx="2"/>
      <rect x="188" y="54" width="34" height="24" rx="2"/>
      <rect x="258" y="54" width="34" height="24" rx="2"/>
      <rect x="328" y="54" width="34" height="24" rx="2"/>

      <rect x="48" y="134" width="34" height="24" rx="2"/>
      <rect x="118" y="134" width="34" height="24" rx="2"/>
      <rect x="188" y="134" width="34" height="24" rx="2"/>
      <rect x="258" y="134" width="34" height="24" rx="2"/>
      <rect x="328" y="134" width="34" height="24" rx="2"/>
    </g>
    {/* Code on screens */}
    <g fill="#a78bfa" font-size="5" font-family="monospace">
      <text x="52" y="66">const</text>
      <text x="122" y="66">func</text>
      <text x="192" y="66">import</text>
      <text x="262" y="66">export</text>
      <text x="332" y="66">return</text>
      <text x="52" y="146">async</text>
      <text x="122" y="146">await</text>
       <text x="192" y="146">try &#123;</text>
      <text x="262" y="146">catch</text>
      <text x="332" y="146">deploy</text>
    </g>
    {/* People working */}
    <g>
      <circle cx="65" cy="95" r="10" fill="#8b5cf6" opacity="0.9"/>
      <ellipse cx="65" cy="115" rx="14" ry="10" fill="#7c3aed"/>
      <circle cx="135" cy="97" r="9" fill="#a78bfa" opacity="0.9"/>
      <ellipse cx="135" cy="115" rx="12" ry="10" fill="#8b5cf6"/>
      <circle cx="205" cy="95" r="10" fill="#8b5cf6" opacity="0.9"/>
      <ellipse cx="205" cy="115" rx="14" ry="10" fill="#7c3aed"/>
      <circle cx="275" cy="97" r="9" fill="#a78bfa" opacity="0.9"/>
      <ellipse cx="275" cy="115" rx="12" ry="10" fill="#8b5cf6"/>
      <circle cx="345" cy="95" r="10" fill="#8b5cf6" opacity="0.9"/>
      <ellipse cx="345" cy="115" rx="14" ry="10" fill="#7c3aed"/>

      <circle cx="65" cy="175" r="10" fill="#a78bfa" opacity="0.9"/>
      <ellipse cx="65" cy="195" rx="14" ry="10" fill="#8b5cf6"/>
      <circle cx="135" cy="177" r="9" fill="#8b5cf6" opacity="0.9"/>
      <ellipse cx="135" cy="195" rx="12" ry="10" fill="#7c3aed"/>
      <circle cx="205" cy="175" r="10" fill="#a78bfa" opacity="0.9"/>
      <ellipse cx="205" cy="195" rx="14" ry="10" fill="#8b5cf6"/>
      <circle cx="275" cy="177" r="9" fill="#8b5cf6" opacity="0.9"/>
      <ellipse cx="275" cy="195" rx="12" ry="10" fill="#7c3aed"/>
      <circle cx="345" cy="175" r="10" fill="#a78bfa" opacity="0.9"/>
      <ellipse cx="345" cy="195" rx="14" ry="10" fill="#8b5cf6"/>
    </g>
    {/* Whiteboard */}
    <rect x="20" y="220" width="360" height="12" fill="#8b5cf6" rx="4" opacity="0.3"/>
    <g fill="#8b5cf6" font-size="8" font-family="system-ui" font-weight="600">
      <text x="40" y="228">MVP →</text>
      <text x="140" y="228">Product Market Fit →</text>
      <text x="300" y="228">Scale 🚀</text>
    </g>
    {/* Rocket */}
    <g transform="translate(350, 160) rotate(-30)">
      <path d="M0 0 L-6 25 L6 25 Z" fill="url(#stbuild)"/>
      <path d="M-6 25 L-12 35 L12 35 L6 25" fill="#e9d5ff"/>
      <rect x="-8" y="35" width="16" height="10" fill="#7c3aed" rx="2"/>
      <ellipse cx="0" cy="30" rx="8" ry="4" fill="#fff" opacity="0.3"/>
    </g>
    {/* Lightbulb ideas */}
    <g fill="#f59e0b" opacity="0.9">
      <path d="M50 40 Q50 30 44 30 Q38 30 38 36 Q38 42 44 42 Q50 42 50 30" transform="translate(20, 20)"/>
      <path d="M50 40 Q50 30 44 30 Q38 30 38 36 Q38 42 44 42 Q50 42 50 30" transform="translate(330, 20)"/>
    </g>
  </svg>
);

// Professional Services Industry
export const ProfessionalServicesIndustry: FC<IndustryImageProps> = ({ className }) => (
  <svg viewBox="0 0 400 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Professional services industry - modern office">
    <defs>
      <linearGradient id="pssk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#f1f5f9"/>
      </linearGradient>
      <linearGradient id="psbuild" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#pssk)" rx="12"/>
    {/* Office building */}
    <rect x="30" y="30" width="340" height="200" fill="#fff" rx="8" stroke="#e2e8f0" stroke-width="2"/>
    {/* Glass curtain wall effect */}
    <g fill="#f1f5f9" stroke="#e2e8f0" stroke-width="1">
      <rect x="40" y="40" width="45" height="180" rx="4"/>
      <rect x="95" y="40" width="45" height="180" rx="4"/>
      <rect x="150" y="40" width="45" height="180" rx="4"/>
      <rect x="205" y="40" width="45" height="180" rx="4"/>
      <rect x="260" y="40" width="45" height="180" rx="4"/>
      <rect x="315" y="40" width="45" height="180" rx="4"/>
    </g>
    {/* Reflections */}
    <g fill="#fff" opacity="0.6">
      <rect x="44" y="44" width="37" height="172" rx="3"/>
      <rect x="99" y="44" width="37" height="172" rx="3"/>
      <rect x="154" y="44" width="37" height="172" rx="3"/>
      <rect x="209" y="44" width="37" height="172" rx="3"/>
      <rect x="264" y="44" width="37" height="172" rx="3"/>
      <rect x="319" y="44" width="37" height="172" rx="3"/>
    </g>
    {/* Meeting rooms visible through glass */}
    <g fill="#334155" opacity="0.15">
      <rect x="55" y="60" width="25" height="50" rx="2"/>
      <rect x="110" y="80" width="25" height="70" rx="2"/>
      <rect x="165" y="50" width="25" height="90" rx="2"/>
      <rect x="220" y="100" width="25" height="40" rx="2"/>
      <rect x="275" y="70" width="25" height="80" rx="2"/>
      <rect x="330" y="60" width="25" height="50" rx="2"/>
    </g>
    {/* People in meetings */}
    <g fill="#334155" opacity="0.6">
      <circle cx="67" cy="85" r="5"/>
      <circle cx="75" cy="85" r="5"/>
      <circle cx="83" cy="85" r="5"/>
      <circle cx="122" cy="115" r="5"/>
      <circle cx="130" cy="115" r="5"/>
      <circle cx="177" cy="95" r="5"/>
      <circle cx="185" cy="95" r="5"/>
      <circle cx="193" cy="95" r="5"/>
      <circle cx="232" cy="120" r="5"/>
      <circle cx="240" cy="120" r="5"/>
      <circle cx="287" cy="110" r="5"/>
      <circle cx="295" cy="110" r="5"/>
      <circle cx="342" cy="85" r="5"/>
      <circle cx="350" cy="85" r="5"/>
    </g>
    {/* Reception area */}
    <rect x="150" y="200" width="100" height="40" fill="#334155" rx="6"/>
    <rect x="155" y="205" width="90" height="30" fill="#f8fafc" rx="4"/>
    <text x="200" y="223" fill="#334155" font-size="9" font-family="system-ui" font-weight="600" text-anchor="middle">RECEPTION</text>
    {/* Professionals at reception */}
    <circle cx="130" cy="220" r="10" fill="#334155" opacity="0.9"/>
    <ellipse cx="130" cy="240" rx="14" ry="8" fill="#1e293b"/>
    <circle cx="270" cy="220" r="10" fill="#64748b" opacity="0.9"/>
    <ellipse cx="270" cy="240" rx="14" ry="8" fill="#334155"/>
    {/* Document stack */}
    <rect x="50" y="210" width="30" height="40" fill="#fff" rx="2" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="52" y="212" width="26" height="36" fill="#f8fafc" rx="1"/>
    <rect x="54" y="214" width="22" height="32" fill="#fff" rx="1"/>
    <rect x="56" y="216" width="18" height="28" fill="#f8fafc" rx="1"/>
    <path d="M60 218 L70 218" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    <path d="M60 226 L68 226" stroke="#64748b" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M60 234 L65 234" stroke="#64748b" stroke-width="1" stroke-linecap="round"/>
    {/* Laptop */}
    <rect x="320" y="210" width="40" height="28" fill="#1e293b" rx="4"/>
    <rect x="324" y="214" width="32" height="20" fill="#f8fafc" rx="2"/>
    <rect x="328" y="218" width="24" height="4" fill="#334155" rx="1"/>
    <rect x="328" y="224" width="18" height="3" fill="#64748b" rx="1"/>
    <rect x="328" y="229" width="20" height="3" fill="#64748b" rx="1"/>
    {/* Pen holder */}
    <rect x="80" y="210" width="14" height="28" fill="#334155" rx="2"/>
    <g fill="#f59e0b">
      <rect x="82" y="212" width="4" height="10" rx="1"/>
      <rect x="88" y="212" width="4" height="14" rx="1"/>
      <rect x="82" y="228" width="4" height="8" rx="1"/>
    </g>
  </svg>
);

// Export all as a map for easy lookup
export const industryImages: Record<string, FC<IndustryImageProps>> = {
  Education: EducationIndustry,
  Healthcare: HealthcareIndustry,
  Retail: RetailIndustry,
  'E-commerce': EcommerceIndustry,
  Manufacturing: ManufacturingIndustry,
  'Real Estate': RealEstateIndustry,
  Hospitality: HospitalityIndustry,
  Startups: StartupsIndustry,
  'Professional Services': ProfessionalServicesIndustry,
  'Corporate Businesses': ProfessionalServicesIndustry, // fallback
};