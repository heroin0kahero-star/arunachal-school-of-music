import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VERIFIED_SCHOOL } from '../data/school';
import { BrandNoteMark } from './ArunachalLogo';
import { MagneticButton } from './MagneticButton';

export interface NavItem {
  label: string;
  route: string;
  matchPrefixes: string[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Programs', route: '#/programs', matchPrefixes: ['/programs'] },
  { label: 'Sound Studio', route: '#/studio', matchPrefixes: ['/studio'] },
  { label: 'Workshops', route: '#/workshops', matchPrefixes: ['/workshops'] },
  { label: 'Campus', route: '#/campus', matchPrefixes: ['/campus'] },
];

interface HeaderProps {
  currentPath: string;
  onNavigate: (route: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[rgba(242,236,225,0.12)] bg-[#111110]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-3 sm:gap-4 md:gap-8 px-4 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line brand mark + wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '#/')}
          className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-[17px] sm:text-2xl font-medium tracking-[0.01em] text-[#F2ECE1] hover:text-[#C8A25A] transition-colors duration-200 whitespace-nowrap shrink-0"
        >
          <BrandNoteMark className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
          <span>{VERIFIED_SCHOOL.name}</span>
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.matchPrefixes.some((p) => currentPath.startsWith(p));
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active ? 'text-[#F2ECE1]' : 'text-[#B0A899] hover:text-[#F2ECE1]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#C8A25A] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <MagneticButton
              href="#/enquire"
              variant="primary"
              strength={0.2}
              maxOffset={6}
              onClick={(e) => handleLinkClick(e, '#/enquire')}
              className="px-5 py-2 text-xs font-semibold tracking-[0.02em]"
            >
              Enquire
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-sm border border-[rgba(242,236,225,0.16)] text-[#F2ECE1] hover:border-[#C8A25A] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-30 bg-black/65 md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <nav
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-16 z-40 border-b border-[rgba(242,236,225,0.14)] bg-[#141412] px-5 py-6 md:hidden animate-page-enter"
          >
            <div className="flex flex-col divide-y divide-[rgba(242,236,225,0.08)]">
              <a
                href="#/"
                onClick={(e) => handleLinkClick(e, '#/')}
                className={`flex min-h-[48px] items-center justify-between text-base font-medium ${
                  currentPath === '/' ? 'text-[#C8A25A]' : 'text-[#F2ECE1]'
                }`}
              >
                Overview
              </a>
              {NAV_ITEMS.map((item) => {
                const active = item.matchPrefixes.some((p) => currentPath.startsWith(p));
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className={`flex min-h-[48px] items-center justify-between text-base font-medium ${
                      active ? 'text-[#C8A25A]' : 'text-[#F2ECE1]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
            <div className="mt-6">
              <MagneticButton
                href="#/enquire"
                variant="primary"
                fullWidth
                onClick={(e) => handleLinkClick(e, '#/enquire')}
                className="min-h-[46px] px-5 py-2.5 text-sm font-semibold"
              >
                Enquire via Instagram DM
              </MagneticButton>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
