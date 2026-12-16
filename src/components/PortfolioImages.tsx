import { type FC } from 'react';

interface MockupProps { className?: string; }

// Corporate Website Mockup
export const CorporateWebsiteMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Corporate website mockup">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#f1f5f9"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#sky)" rx="8"/>
    {/* Browser chrome */}
    <rect x="12" y="12" width="376" height="36" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <circle cx="28" cy="30" r="6" fill="#ef4444" opacity="0.8"/>
    <circle cx="48" cy="30" r="6" fill="#f59e0b" opacity="0.8"/>
    <circle cx="68" cy="30" r="6" fill="#22c55e" opacity="0.8"/>
    <rect x="120" y="22" width="160" height="12" fill="#f1f5f9" rx="4"/>
    {/* Hero */}
    <rect x="32" y="64" width="336" height="100" fill="#fff" rx="8" stroke="#e2e8f0"/>
    <rect x="48" y="80" width="120" height="8" fill="#102A43" rx="4"/>
    <rect x="48" y="96" width="200" height="4" fill="#94a3b8" rx="2"/>
    <rect x="48" y="104" width="160" height="4" fill="#94a3b8" rx="2"/>
    <rect x="240" y="80" width="100" height="36" fill="#2563EB" rx="6"/>
    {/* Services grid */}
    <g fill="#fff" stroke="#e2e8f0">
      <rect x="32" y="180" width="104" height="80" rx="8"/>
      <rect x="148" y="180" width="104" height="80" rx="8"/>
      <rect x="264" y="180" width="104" height="80" rx="8"/>
    </g>
    <g fill="#102A43">
      <rect x="48" y="196" width="24" height="24" rx="4"/>
      <rect x="164" y="196" width="24" height="24" rx="4"/>
      <rect x="280" y="196" width="24" height="24" rx="4"/>
    </g>
    <g fill="#64748b" font-size="8" font-family="system-ui">
      <text x="50" y="238" text-anchor="middle">Education</text>
      <text x="166" y="238" text-anchor="middle">Digital</text>
      <text x="282" y="238" text-anchor="middle">BPO</text>
    </g>
  </svg>
);

// E-commerce Storefront Mockup
export const EcommerceMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="E-commerce storefront mockup">
    <defs>
      <linearGradient id="ecbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fefce8"/>
        <stop offset="100%" stop-color="#fef3c7"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#ecbg)" rx="8"/>
    <rect x="12" y="12" width="376" height="36" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <circle cx="28" cy="30" r="6" fill="#ef4444" opacity="0.8"/>
    <circle cx="48" cy="30" r="6" fill="#f59e0b" opacity="0.8"/>
    <circle cx="68" cy="30" r="6" fill="#22c55e" opacity="0.8"/>
    {/* Header bar */}
    <rect x="12" y="56" width="376" height="48" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <rect x="24" y="64" width="80" height="24" fill="#102A43" rx="4"/>
    <rect x="280" y="64" width="80" height="16" fill="#f1f5f9" rx="4"/>
    {/* Product grid */}
    <g fill="#fff" stroke="#e2e8f0">
      <rect x="24" y="116" width="112" height="140" rx="8"/>
      <rect x="144" y="116" width="112" height="140" rx="8"/>
      <rect x="264" y="116" width="112" height="140" rx="8"/>
    </g>
    <g fill="#0891B2">
      <circle cx="80" cy="150" r="24"/>
      <circle cx="200" cy="150" r="24"/>
      <circle cx="320" cy="150" r="24"/>
    </g>
    <g fill="#102A43" font-size="8" font-family="system-ui">
      <text x="80" y="230" text-anchor="middle">Product 1</text>
      <text x="200" y="230" text-anchor="middle">Product 2</text>
      <text x="320" y="230" text-anchor="middle">Product 3</text>
    </g>
    <g fill="#22c55e" font-size="9" font-family="system-ui" font-weight="bold">
      <text x="80" y="242" text-anchor="middle">₹2,499</text>
      <text x="200" y="242" text-anchor="middle">₹1,899</text>
      <text x="320" y="242" text-anchor="middle">₹3,299</text>
    </g>
  </svg>
);

// Mobile App Mockup
export const MobileAppMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mobile app mockup">
    <defs>
      <linearGradient id="mobbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f0fdf4"/>
        <stop offset="100%" stop-color="#dcfce7"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#mobbg)" rx="8"/>
    {/* Phone frame */}
    <rect x="130" y="16" width="140" height="248" rx="24" fill="#1e293b" stroke="#334155" stroke-width="2"/>
    <rect x="186" y="24" width="28" height="4" fill="#334155" rx="2"/>
    {/* Screen */}
    <rect x="138" y="40" width="124" height="216" rx="12" fill="#fff"/>
    {/* App header */}
    <rect x="146" y="52" width="108" height="36" fill="#102A43" rx="6"/>
    <circle cx="156" cy="70" r="10" fill="#06B6D4" opacity="0.2"/>
    <text x="200" y="74" fill="#fff" font-size="11" font-family="system-ui" font-weight="600" text-anchor="middle">Field Service</text>
    {/* List items */}
    <g fill="#f8fafc" stroke="#e2e8f0">
      <rect x="146" y="104" width="108" height="32" rx="6"/>
      <rect x="146" y="144" width="108" height="32" rx="6"/>
      <rect x="146" y="184" width="108" height="32" rx="6"/>
      <rect x="146" y="224" width="108" height="32" rx="6"/>
    </g>
    <g fill="#102A43" font-size="8" font-family="system-ui">
      <text x="152" y="122">📋  Site Inspection</text>
      <text x="152" y="162">✅  Checklist Done</text>
      <text x="152" y="202">📸  Photo Upload</text>
      <text x="152" y="242">📊  Sync Status</text>
    </g>
    {/* Bottom nav */}
    <rect x="146" y="240" width="108" height="12" fill="#f1f5f9" rx="4"/>
    <g fill="#2563EB">
      <circle cx="162" cy="246" r="3"/>
      <circle cx="200" cy="246" r="3"/>
      <circle cx="238" cy="246" r="3"/>
    </g>
  </svg>
);

// School Management System Mockup
export const SchoolManagementMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="School management system mockup">
    <defs>
      <linearGradient id="schbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#faf5ff"/>
        <stop offset="100%" stop-color="#f3e8ff"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#schbg)" rx="8"/>
    <rect x="12" y="12" width="376" height="36" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <circle cx="28" cy="30" r="6" fill="#ef4444" opacity="0.8"/>
    <circle cx="48" cy="30" r="6" fill="#f59e0b" opacity="0.8"/>
    <circle cx="68" cy="30" r="6" fill="#22c55e" opacity="0.8"/>
    {/* Sidebar */}
    <rect x="12" y="56" width="64" height="212" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <g fill="#102A43">
      <circle cx="44" cy="80" r="10" opacity="0.15"/>
      <circle cx="44" cy="130" r="10" opacity="0.15"/>
      <circle cx="44" cy="180" r="10" opacity="0.15"/>
      <circle cx="44" cy="230" r="10" opacity="0.15"/>
    </g>
    {/* Main content */}
    <rect x="84" y="56" width="304" height="212" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <rect x="100" y="72" width="120" height="16" fill="#102A43" rx="4"/>
    <rect x="100" y="96" width="272" height="4" fill="#e2e8f0" rx="2"/>
    {/* Stats cards */}
    <g fill="#f8fafc" stroke="#e2e8f0">
      <rect x="100" y="112" width="96" height="68" rx="6"/>
      <rect x="204" y="112" width="96" height="68" rx="6"/>
      <rect x="308" y="112" width="72" height="68" rx="6"/>
    </g>
    <g fill="#102A43" font-size="10" font-family="system-ui" font-weight="600">
      <text x="148" y="140" text-anchor="middle">1,234</text>
      <text x="252" y="140" text-anchor="middle">89%</text>
      <text x="344" y="140" text-anchor="middle">56</text>
    </g>
    <g fill="#64748b" font-size="7" font-family="system-ui">
      <text x="148" y="154" text-anchor="middle">Students</text>
      <text x="252" y="154" text-anchor="middle">Attendance</text>
      <text x="344" y="154" text-anchor="middle">Teachers</text>
    </g>
    {/* Table header */}
    <rect x="100" y="192" width="272" height="28" fill="#102A43" rx="4"/>
    <g fill="#fff" font-size="7" font-family="system-ui">
      <text x="112" y="210">Name</text>
      <text x="180" y="210">Class</text>
      <text x="240" y="210">Fees</text>
      <text x="300" y="210">Status</text>
    </g>
    {/* Table rows */}
    <g fill="#f8fafc" stroke="#e2e8f0" stroke-width="0.5">
      <rect x="100" y="220" width="272" height="20"/>
      <rect x="100" y="242" width="272" height="20"/>
    </g>
  </svg>
);

// Brand Identity Mockup
export const BrandIdentityMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Brand identity kit mockup">
    <defs>
      <linearGradient id="brbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff7ed"/>
        <stop offset="100%" stop-color="#ffedd5"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#brbg)" rx="8"/>
    {/* Logo variations */}
    <rect x="32" y="32" width="100" height="100" fill="#fff" rx="12" stroke="#e2e8f0"/>
    <circle cx="82" cy="82" r="28" fill="#2563EB"/>
    <path d="M62 82 L74 94 L98 66" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="82" y="150" fill="#102A43" font-size="9" font-family="system-ui" text-anchor="middle" font-weight="600">Primary</text>

    <rect x="152" y="32" width="100" height="100" fill="#fff" rx="12" stroke="#e2e8f0"/>
    <circle cx="202" cy="82" r="28" fill="#fff"/>
    <circle cx="202" cy="82" r="28" stroke="#2563EB" stroke-width="2"/>
    <path d="M182 82 L194 94 L218 66" stroke="#2563EB" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="202" y="150" fill="#102A43" font-size="9" font-family="system-ui" text-anchor="middle" font-weight="600">Secondary</text>

    <rect x="272" y="32" width="100" height="100" fill="#fff" rx="12" stroke="#e2e8f0"/>
    <circle cx="322" cy="82" r="28" fill="#102A43"/>
    <path d="M302 82 L314 94 L338 66" stroke="#06B6D4" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="322" y="150" fill="#102A43" font-size="9" font-family="system-ui" text-anchor="middle" font-weight="600">Monochrome</text>

    {/* Color palette */}
    <g font-size="7" font-family="system-ui" fill="#102A43">
      <text x="32" y="180" font-weight="600">Color Palette</text>
    </g>
    <g>
      <rect x="32" y="190" width="36" height="36" rx="6" fill="#102A43"/>
      <rect x="76" y="190" width="36" height="36" rx="6" fill="#2563EB"/>
      <rect x="120" y="190" width="36" height="36" rx="6" fill="#06B6D4"/>
      <rect x="164" y="190" width="36" height="36" rx="6" fill="#F4F7FB"/>
      <rect x="208" y="190" width="36" height="36" rx="6" fill="#243B53"/>
    </g>
    <g font-size="6" font-family="system-ui" fill="#64748b">
      <text x="50" y="234" text-anchor="middle">Navy</text>
      <text x="94" y="234" text-anchor="middle">Royal</text>
      <text x="138" y="234" text-anchor="middle">Cyan</text>
      <text x="182" y="234" text-anchor="middle">Mist</text>
      <text x="226" y="234" text-anchor="middle">Slate</text>
    </g>

    {/* Typography */}
    <g font-size="7" font-family="system-ui" fill="#102A43">
      <text x="272" y="180" font-weight="600">Typography</text>
    </g>
    <text x="272" y="200" font-family="'Gambetta', serif" font-size="16" font-weight="600" fill="#102A43">Gambetta — Headings</text>
    <text x="272" y="220" font-family="'Sentient', serif" font-size="12" fill="#334155">Sentient — Body text</text>
    <text x="272" y="236" font-family="'Inter', sans-serif" font-size="11" fill="#64748b">Inter — UI elements</text>

    {/* Stationery mockup */}
    <rect x="24" y="248" width="80" height="56" fill="#fff" rx="4" stroke="#e2e8f0" transform="rotate(-8 64 276)"/>
    <rect x="140" y="250" width="100" height="50" fill="#fff" rx="4" stroke="#e2e8f0"/>
    <circle cx="190" cy="275" r="18" fill="#2563EB" opacity="0.15"/>
    <rect x="280" y="254" width="70" height="44" fill="#fff" rx="4" stroke="#e2e8f0" transform="rotate(6 315 276)"/>
  </svg>
);

// Digital Marketing Mockup
export const DigitalMarketingMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Digital marketing campaign mockup">
    <defs>
      <linearGradient id="dmbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fdf4ff"/>
        <stop offset="100%" stop-color="#fae8ff"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#dmbg)" rx="8"/>
    <rect x="12" y="12" width="376" height="36" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <circle cx="28" cy="30" r="6" fill="#ef4444" opacity="0.8"/>
    <circle cx="48" cy="30" r="6" fill="#f59e0b" opacity="0.8"/>
    <circle cx="68" cy="30" r="6" fill="#22c55e" opacity="0.8"/>
    {/* Dashboard header */}
    <rect x="12" y="56" width="376" height="40" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <text x="24" y="78" fill="#102A43" font-size="12" font-family="system-ui" font-weight="600">Local Growth Campaign</text>
    <text x="340" y="78" fill="#22c55e" font-size="10" font-family="system-ui" font-weight="600" text-anchor="end">Active</text>
    {/* Metrics */}
    <g fill="#fff" stroke="#e2e8f0">
      <rect x="12" y="108" width="90" height="64" rx="8"/>
      <rect x="110" y="108" width="90" height="64" rx="8"/>
      <rect x="208" y="108" width="90" height="64" rx="8"/>
      <rect x="306" y="108" width="82" height="64" rx="8"/>
    </g>
    <g fill="#102A43" font-size="14" font-family="system-ui" font-weight="700">
      <text x="57" y="140" text-anchor="middle">12.4k</text>
      <text x="155" y="140" text-anchor="middle">3.2%</text>
      <text x="253" y="140" text-anchor="middle">847</text>
      <text x="347" y="140" text-anchor="middle">₹1.2L</text>
    </g>
    <g fill="#64748b" font-size="7" font-family="system-ui">
      <text x="57" y="154" text-anchor="middle">Impressions</text>
      <text x="155" y="154" text-anchor="middle">CTR</text>
      <text x="253" y="154" text-anchor="middle">Leads</text>
      <text x="347" y="154" text-anchor="middle">Spent</text>
    </g>
    {/* Charts */}
    <rect x="12" y="184" width="186" height="88" fill="#fff" rx="8" stroke="#e2e8f0"/>
    <polyline points="24,252 50,230 76,210 102,240 128,190 154,170 180,200" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="24" y="196" fill="#102A43" font-size="9" font-family="system-ui" font-weight="600">Weekly Trends</text>

    <rect x="202" y="184" width="186" height="88" fill="#fff" rx="8" stroke="#e2e8f0"/>
    <g fill="#06B6D4">
      <rect x="216" y="248" width="20" height="12" rx="2"/>
      <rect x="242" y="230" width="20" height="30" rx="2"/>
      <rect x="268" y="242" width="20" height="18" rx="2"/>
      <rect x="294" y="224" width="20" height="36" rx="2"/>
      <rect x="320" y="236" width="20" height="24" rx="2"/>
      <rect x="346" y="218" width="20" height="42" rx="2"/>
    </g>
    <text x="214" y="196" fill="#102A43" font-size="9" font-family="system-ui" font-weight="600">Channel Mix</text>

    {/* Ad preview */}
    <rect x="12" y="254" width="186" height="20" fill="#fff" rx="8" stroke="#e2e8f0"/>
    <rect x="202" y="254" width="186" height="20" fill="#fff" rx="8" stroke="#e2e8f0"/>
    <g fill="#102A43" font-size="7" font-family="system-ui">
      <text x="20" y="266">Sponsored · Local Business</text>
      <text x="210" y="266">Learn More →</text>
    </g>
  </svg>
);

// WhatsApp Automation Mockup
export const WhatsAppAutomationMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="WhatsApp automation mockup">
    <defs>
      <linearGradient id="wabg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f0fdf4"/>
        <stop offset="100%" stop-color="#dcfce7"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#wabg)" rx="8"/>
    {/* Left panel - Flow builder */}
    <rect x="12" y="12" width="188" height="256" fill="#fff" rx="8" stroke="#e2e8f0"/>
    <text x="24" y="32" fill="#102A43" font-size="10" font-family="system-ui" font-weight="600">Flow Builder</text>
    {/* Nodes */}
    <g fill="#2563EB" stroke="#fff" stroke-width="2">
      <circle cx="36" cy="64" r="22" rx="6"/>
      <circle cx="114" cy="64" r="22" rx="6"/>
      <circle cx="192" cy="64" r="22" rx="6"/>
    </g>
    <g fill="#fff" font-size="7" font-family="system-ui" font-weight="600">
      <text x="36" y="62" text-anchor="middle">Trigger</text>
      <text x="36" y="70" text-anchor="middle">New Msg</text>
      <text x="114" y="62" text-anchor="middle">AI Reply</text>
      <text x="192" y="62" text-anchor="middle">CRM Sync</text>
    </g>
    <g stroke="#2563EB" stroke-width="2" stroke-dasharray="4 4">
      <line x1="58" y1="64" x2="92" y2="64"/>
      <line x1="136" y1="64" x2="170" y2="64"/>
    </g>
    <g fill="#f8fafc" stroke="#e2e8f0">
      <rect x="24" y="104" width="156" height="136" rx="6"/>
    </g>
    <text x="36" y="120" fill="#102A43" font-size="9" font-family="system-ui" font-weight="600">Conditions</text>
    <g fill="#64748b" font-size="7" font-family="system-ui">
      <text x="36" y="138">✓ Keyword match</text>
      <text x="36" y="150">✓ Business hours</text>
      <text x="36" y="162">✓ Language detect</text>
      <text x="36" y="174">✓ Fallback handler</text>
    </g>
    <rect x="36" y="196" width="132" height="28" fill="#2563EB" rx="6"/>
    <text x="102" y="212" fill="#fff" font-size="8" font-family="system-ui" font-weight="600" text-anchor="middle">Save & Publish</text>

    {/* Right panel - Chat preview */}
    <rect x="212" y="12" width="176" height="256" fill="#fff" rx="8" stroke="#e2e8f0"/>
    <rect x="212" y="12" width="176" height="40" fill="#102A43" rx="8"/>
    <rect x="212" y="12" width="8" height="40" fill="#06B6D4" rx="8"/>
    <circle cx="228" cy="32" r="12" fill="#06B6D4" opacity="0.2"/>
    <text x="250" y="38" fill="#fff" font-size="10" font-family="system-ui" font-weight="600">VidyaHelp Bot</text>
    {/* Messages */}
    <g fill="#f0fdf4">
      <rect x="224" y="60" width="144" height="36" rx="12"/>
      <rect x="224" y="104" width="120" height="36" rx="12"/>
    </g>
    <g fill="#dcfce7" stroke="#22c55e">
      <rect x="256" y="148" width="112" height="36" rx="12"/>
    </g>
    <g fill="#f1f5f9">
      <rect x="224" y="192" width="100" height="36" rx="12"/>
    </g>
    <g fill="#64748b" font-size="7" font-family="system-ui">
      <text x="230" y="78">Hello! How can I help?</text>
      <text x="230" y="122">I need admission info</text>
      <text x="260" y="166">Here are the details...</text>
      <text x="230" y="210">Thank you!</text>
    </g>
    <rect x="224" y="236" width="144" height="24" fill="#f1f5f9" rx="12"/>
    <text x="296" y="250" fill="#94a3b8" font-size="7" font-family="system-ui" text-anchor="middle">Type a message...</text>
  </svg>
);

// LMS Portal Mockup
export const LMSPortalMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Training LMS portal mockup">
    <defs>
      <linearGradient id="lmsbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#eff6ff"/>
        <stop offset="100%" stop-color="#dbeafe"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#lmsbg)" rx="8"/>
    <rect x="12" y="12" width="376" height="36" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <circle cx="28" cy="30" r="6" fill="#ef4444" opacity="0.8"/>
    <circle cx="48" cy="30" r="6" fill="#f59e0b" opacity="0.8"/>
    <circle cx="68" cy="30" r="6" fill="#22c55e" opacity="0.8"/>
    {/* Header */}
    <rect x="12" y="56" width="376" height="48" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <text x="24" y="78" fill="#102A43" font-size="14" font-family="system-ui" font-weight="600">VidyaLearn Academy</text>
    <text x="340" y="78" fill="#2563EB" font-size="9" font-family="system-ui" font-weight="500" text-anchor="end">Welcome, Student</text>
    {/* Sidebar */}
    <rect x="12" y="116" width="64" height="152" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <g fill="#2563EB">
      <circle cx="44" cy="140" r="10" opacity="0.15"/>
      <circle cx="44" cy="180" r="10" opacity="0.15"/>
      <circle cx="44" cy="220" r="10" opacity="0.15"/>
    </g>
    {/* Course grid */}
    <g fill="#fff" stroke="#e2e8f0">
      <rect x="84" y="116" width="96" height="152" rx="8"/>
      <rect x="188" y="116" width="96" height="152" rx="8"/>
      <rect x="292" y="116" width="96" height="152" rx="8"/>
    </g>
    <g fill="#1e3a5f">
      <rect x="92" y="124" width="80" height="60" rx="6"/>
      <rect x="196" y="124" width="80" height="60" rx="6"/>
      <rect x="300" y="124" width="80" height="60" rx="6"/>
    </g>
    <g fill="#fff" font-size="9" font-family="system-ui" font-weight="600">
      <text x="132" y="196" text-anchor="middle">Full Stack</text>
      <text x="236" y="196" text-anchor="middle">Data Science</text>
      <text x="340" y="196" text-anchor="middle">Cloud DevOps</text>
    </g>
    <g fill="#64748b" font-size="7" font-family="system-ui">
      <text x="132" y="208" text-anchor="middle">24 weeks</text>
      <text x="236" y="208" text-anchor="middle">16 weeks</text>
      <text x="340" y="208" text-anchor="middle">12 weeks</text>
    </g>
    <g fill="#2563EB">
      <rect x="92" y="216" width="80" height="24" rx="4"/>
      <rect x="196" y="216" width="80" height="24" rx="4"/>
      <rect x="300" y="216" width="80" height="24" rx="4"/>
    </g>
    <g fill="#fff" font-size="7" font-family="system-ui" font-weight="600">
      <text x="132" y="232" text-anchor="middle">Enroll Now</text>
      <text x="236" y="232" text-anchor="middle">View Syllabus</text>
      <text x="340" y="232" text-anchor="middle">Free Preview</text>
    </g>
    {/* Progress bar */}
    <rect x="84" y="250" width="288" height="16" fill="#e2e8f0" rx="8"/>
    <rect x="84" y="250" width="172" height="16" fill="#22c55e" rx="8"/>
    <text x="228" y="260" fill="#fff" font-size="7" font-family="system-ui" font-weight="600" text-anchor="middle">65% Complete</text>
  </svg>
);

// CRM & Ticketing Mockup
export const CRMTicketingMockup: FC<MockupProps> = ({ className }) => (
  <svg viewBox="0 0 400 280" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CRM ticketing system mockup">
    <defs>
      <linearGradient id="crmbg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#f1f5f9"/>
      </linearGradient>
    </defs>
    <rect width="400" height="280" fill="url(#crmbg)" rx="8"/>
    <rect x="12" y="12" width="376" height="36" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <circle cx="28" cy="30" r="6" fill="#ef4444" opacity="0.8"/>
    <circle cx="48" cy="30" r="6" fill="#f59e0b" opacity="0.8"/>
    <circle cx="68" cy="30" r="6" fill="#22c55e" opacity="0.8"/>
    {/* Sidebar */}
    <rect x="12" y="56" width="56" height="212" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <g fill="#102A43">
      <circle cx="40" cy="80" r="8" opacity="0.15"/>
      <circle cx="40" cy="120" r="8" opacity="0.15"/>
      <circle cx="40" cy="160" r="8" opacity="0.15"/>
      <circle cx="40" cy="200" r="8" opacity="0.15"/>
    </g>
    {/* Kanban board */}
    <g font-size="7" font-family="system-ui" fill="#102A43" font-weight="600">
      <text x="80" y="72">New</text>
      <text x="180" y="72">In Progress</text>
      <text x="280" y="72">Waiting</text>
      <text x="360" y="72">Resolved</text>
    </g>
    {/* Columns */}
    <g fill="#f1f5f9" stroke="#e2e8f0" rx="6">
      <rect x="76" y="80" width="92" height="180"/>
      <rect x="176" y="80" width="92" height="180"/>
      <rect x="276" y="80" width="92" height="180"/>
      <rect x="376" y="80" width="12" height="180"/> {/* truncated */}
    </g>
    {/* Cards in New */}
    <g fill="#fff" stroke="#e2e8f0" rx="4">
      <rect x="80" y="88" width="84" height="48"/>
      <rect x="80" y="144" width="84" height="48"/>
    </g>
    <g fill="#102A43" font-size="6" font-family="system-ui">
      <text x="84" y="100">#T-1042</text>
      <text x="84" y="108">Login issue</text>
      <text x="84" y="116">High • 2h ago</text>
      <text x="84" y="156">#T-1041</text>
      <text x="84" y="164">Billing query</text>
      <text x="84" y="172">Medium • 5h ago</text>
    </g>
    {/* Cards in In Progress */}
    <g fill="#fff" stroke="#e2e8f0" rx="4">
      <rect x="180" y="88" width="84" height="48"/>
      <rect x="180" y="144" width="84" height="48"/>
      <rect x="180" y="200" width="84" height="48"/>
    </g>
    <g fill="#102A43" font-size="6" font-family="system-ui">
      <text x="184" y="100">#T-1039</text>
      <text x="184" y="108">API integration</text>
      <text x="184" y="116">High • Assigned</text>
      <text x="184" y="156">#T-1038</text>
      <text x="184" y="164">Feature request</text>
      <text x="184" y="172">Low • In review</text>
      <text x="184" y="212">#T-1037</text>
      <text x="184" y="220">UI bug</text>
      <text x="184" y="228">Medium • Testing</text>
    </g>
    {/* Cards in Waiting */}
    <g fill="#fff" stroke="#e2e8f0" rx="4">
      <rect x="280" y="88" width="84" height="48"/>
    </g>
    <g fill="#102A43" font-size="6" font-family="system-ui">
      <text x="284" y="100">#T-1035</text>
      <text x="284" y="108">Customer reply</text>
      <text x="284" y="116">Waiting • 1d</text>
    </g>
    {/* Cards in Resolved */}
    <g fill="#fff" stroke="#e2e8f0" rx="4">
      <rect x="380" y="88" width="8" height="48"/>
    </g>
    {/* Quick stats */}
    <rect x="80" y="224" width="300" height="40" fill="#fff" rx="6" stroke="#e2e8f0"/>
    <g fill="#102A43" font-size="9" font-family="system-ui" font-weight="600">
      <text x="120" y="246" text-anchor="middle">12</text>
      <text x="220" y="246" text-anchor="middle">8</text>
      <text x="320" y="246" text-anchor="middle">4.2h</text>
    </g>
    <g fill="#64748b" font-size="7" font-family="system-ui">
      <text x="120" y="256" text-anchor="middle">Open</text>
      <text x="220" y="256" text-anchor="middle">Today</text>
      <text x="320" y="256" text-anchor="middle">Avg Response</text>
    </g>
  </svg>
);

// Export all as a map for easy lookup
export const portfolioMockups: Record<string, FC<MockupProps>> = {
  'Corporate Website — Demo Concept': CorporateWebsiteMockup,
  'E-commerce Storefront — Demo Concept': EcommerceMockup,
  'Field Service App — Demo Concept': MobileAppMockup,
  'School Management System — Demo Concept': SchoolManagementMockup,
  'Brand Identity Kit — Demo Concept': BrandIdentityMockup,
  'Local Growth Campaign — Demo Concept': DigitalMarketingMockup,
  'WhatsApp Enquiry Automation — Demo Concept': WhatsAppAutomationMockup,
  'Training & LMS Portal — Demo Concept': LMSPortalMockup,
  'CRM & Ticketing — Demo Concept': CRMTicketingMockup,
};