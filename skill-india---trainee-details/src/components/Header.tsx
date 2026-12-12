import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface DropdownLinkItem {
  label: string;
  href: string;
}

const OFFICIAL_BASE = 'https://dgt.skillindiadigital.gov.in';

const DROPDOWN_MENUS: Record<string, DropdownLinkItem[]> = {
  GRIEVANCE: [
    {
      label: 'Raise Grievance',
      href: `${OFFICIAL_BASE}/grievance-open-service-utility/raise-grievance`,
    },
    {
      label: 'Check Status',
      href: `${OFFICIAL_BASE}/grievance-open-service-utility/check-grievance-status`,
    },
  ],
  DOWNLOAD: [
    {
      label: 'Marksheet',
      href: `${OFFICIAL_BASE}/download-marksheet`,
    },
    {
      label: 'Certificate',
      href: `${OFFICIAL_BASE}/download-certificate`,
    },
  ],
  VERIFICATION: [
    {
      label: 'Marksheet',
      href: `${OFFICIAL_BASE}/marksheet-verification`,
    },
    {
      label: 'Certificate',
      href: `${OFFICIAL_BASE}/certificate-verification`,
    },
  ],
  'IMPORTANT LINKS': [
    {
      label: 'DGT',
      href: 'https://dgt.gov.in/',
    },
    {
      label: 'Apprenticeship',
      href: 'https://www.apprenticeshipindia.gov.in/',
    },
    {
      label: 'ITI Search',
      href: `${OFFICIAL_BASE}/open-service-utilities`,
    },
    {
      label: 'N.I.O.S.',
      href: 'https://nios.ac.in/',
    },
  ],
};

function ItiLogoSvg() {
  return (
    <svg
      viewBox="0 0 112 56"
      className="h-[34px] w-auto shrink-0"
      aria-label="ITI Industrial Training Institute Logo"
      role="img"
    >
      {/* Left orange 'i' */}
      <rect x="2" y="3" width="17" height="14" fill="#EB7A1C" />
      <rect x="2" y="21" width="17" height="32" fill="#EB7A1C" />
      {/* Center green 'T' with angled twin roof */}
      <polygon
        points="24,14 50,3 50,15 53,15 84,3 84,34 65,34 65,53 43,53 43,34 24,34"
        fill="#008B3C"
      />
      {/* Right dark navy 'i' */}
      <rect x="91" y="3" width="17" height="14" fill="#1E2656" />
      <rect x="91" y="21" width="17" height="32" fill="#1E2656" />
    </svg>
  );
}

export const Header: React.FC = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [msdeFailed, setMsdeFailed] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white select-none">
      {/* Top Announcement Bar (Right-to-Left Marquee) */}
      <div className="w-full bg-[#efefee] border-b border-[#e5e7eb] py-1.5 overflow-hidden no-print">
        <div className="animate-marquee-rtl px-4">
          <a
            href={`${OFFICIAL_BASE}/result`}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-orange-glow text-[15px] sm:text-[18px] text-[#ea651f] font-bold underline underline-offset-2 hover:text-[#c94e0c] transition-colors cursor-pointer leading-snug whitespace-nowrap"
          >
            Click here to view CTS AITT Mains Examination-2026 Result
          </a>
        </div>
      </div>

      {/* Main Logo & Utility Bar */}
      <div className="border-b border-[#e5e9f0]">
        <div className="max-w-[1060px] mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
          {/* Left Brand Lockup */}
          <a
            href={`${OFFICIAL_BASE}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-6 hover:opacity-90 transition-opacity"
          >
            {!msdeFailed ? (
              <img
                src="/images/msde_logo.png"
                alt="Ministry of Skill Development and Entrepreneurship"
                referrerPolicy="no-referrer"
                onError={() => setMsdeFailed(true)}
                className="h-[34px] sm:h-[38px] w-auto object-contain"
              />
            ) : (
              <div className="flex flex-col leading-tight text-[9px] text-[#333333] font-semibold">
                <span>MINISTRY OF</span>
                <span>SKILL DEVELOPMENT</span>
                <span>AND ENTREPRENEURSHIP</span>
              </div>
            )}

            {/* |o| Skill India */}
            <div className="flex items-center gap-1.5 text-[#5b6470] text-[13.5px] sm:text-[14px] font-normal tracking-tight whitespace-nowrap shrink-0">
              <span className="text-[#8a939e] font-light">|o|</span>
              <span>Skill India</span>
            </div>

            {/* ITI Logo */}
            <div className="ml-0 sm:ml-4 flex items-center">
              <ItiLogoSvg />
            </div>
          </a>

          {/* Right Utility Actions */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 sm:gap-3 no-print">
            <a
              href={`${OFFICIAL_BASE}/result`}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-result-breathing border border-[#df6e12] text-[#df6e12] text-[11.5px] font-semibold px-4 py-1.5 rounded-[8px] uppercase tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              RESULT
            </a>

            <a
              href={`${OFFICIAL_BASE}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-result-breathing border border-[#df6e12] text-[#df6e12] text-[11.5px] font-semibold px-4 py-1.5 rounded-[8px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Instructor self registration on NIMS
            </a>

            <a
              href={`${OFFICIAL_BASE}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#d8640f] hover:bg-[#be5408] text-white text-[11.5px] font-semibold px-5 py-1.5 uppercase tracking-wide rounded-[8px] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              LOGIN
            </a>
          </div>
        </div>
      </div>

      {/* Secondary Navigation Row */}
      <nav
        ref={navRef}
        aria-label="Primary Portal Navigation"
        className="max-w-[960px] mx-auto px-3 sm:px-4 pt-2.5 pb-3 sm:pb-4 no-print"
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1.5 sm:gap-y-2 text-[11px] font-medium text-[#222222] tracking-[0.015em]">
          {(['GRIEVANCE', 'DOWNLOAD', 'VERIFICATION', 'IMPORTANT LINKS'] as const).map(
            (menuKey) => {
              const isOpen = openDropdown === menuKey;
              return (
                <li key={menuKey} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : menuKey)}
                    className="inline-flex items-center gap-0.5 py-1.5 sm:py-1 hover:text-[#9b511e] transition-colors whitespace-nowrap shrink-0 cursor-pointer uppercase"
                  >
                    <span>{menuKey}</span>
                    <ChevronDown
                      className={`w-3 h-3 text-[#555555] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 top-full mt-1 z-30 min-w-[200px] max-w-[calc(100vw-2rem)] bg-white border border-[#e5e7eb] shadow-md rounded-[3px] py-1">
                      {DROPDOWN_MENUS[menuKey].map((item) => (
                        <a
                          key={`${menuKey}-${item.label}`}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenDropdown(null)}
                          className="block w-full text-left px-3.5 py-2 text-[12px] font-normal text-[#222222] hover:bg-[#f8f9fa] hover:text-[#9b511e] transition-colors cursor-pointer"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              );
            }
          )}

          <li>
            <a
              href={`${OFFICIAL_BASE}/registration`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 sm:py-1 hover:text-[#9b511e] transition-colors whitespace-nowrap shrink-0 cursor-pointer uppercase"
            >
              REGISTER AS EXAMINER
            </a>
          </li>

          <li>
            <a
              href="https://help-dgt.skillindiadigital.gov.in/portal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 sm:py-1 hover:text-[#9b511e] transition-colors whitespace-nowrap shrink-0 cursor-pointer uppercase"
            >
              HELP &amp; SUPPORT
            </a>
          </li>

          <li>
            <a
              href="https://pmsetu.nimi.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-1.5 sm:py-1 hover:text-[#9b511e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>PM-SETU ToT</span>
              <span
                aria-hidden="true"
                className="animate-blink-dot inline-block w-2 h-2 rounded-full bg-[#d86a11]"
              />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
