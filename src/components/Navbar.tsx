import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import type { PageId } from '../data/software';
import { MoonLogo } from './MoonLogo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
  isTransitioning: boolean;
  transitionKey: number;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'software', label: 'Software' },
  { id: 'changelog', label: 'Changelog' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
  isTransitioning,
  transitionKey,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const btnRefs = useRef<Partial<Record<PageId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const measureActive = useCallback(() => {
    const navEl = navRef.current;
    const btnEl = btnRefs.current[currentPage];
    if (!navEl || !btnEl) return;
    const navRect = navEl.getBoundingClientRect();
    const btnRect = btnEl.getBoundingClientRect();
    setIndicator({
      left: btnRect.left - navRect.left,
      width: btnRect.width,
      ready: true,
    });
  }, [currentPage]);

  useLayoutEffect(() => {
    measureActive();
  }, [measureActive]);

  useEffect(() => {
    window.addEventListener('resize', measureActive);
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) measureActive();
    });
    return () => {
      active = false;
      window.removeEventListener('resize', measureActive);
    };
  }, [measureActive]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#060608]/82 backdrop-blur-xl border-b border-white/[0.08]'
          : 'bg-[#060608]/45 backdrop-blur-md border-b border-white/[0.05]'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-md"
        >
          <MoonLogo size={24} withCrimsonGlow />
          <span className="font-display text-[15px] font-bold tracking-[0.04em] text-[#F5F5F7]">
            MOON <span className="text-[#E11D48]">KNIGHT</span>
          </span>
        </button>

        {/* Center Navigation Pill Bar */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden md:flex relative items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08]"
        >
          {/* Sliding active indicator with subtle crimson bottom accent */}
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 rounded-lg bg-white/[0.08] border border-white/[0.12] border-b-[#E11D48] border-b-2 pointer-events-none"
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.ready ? 1 : 0,
              transition:
                'left 320ms cubic-bezier(0.22, 1, 0.36, 1), width 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
            }}
          />

          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  btnRefs.current[item.id] = el;
                }}
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative z-10 px-4 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors duration-150 cursor-pointer ${
                  active ? 'text-[#F5F5F7]' : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Search Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSearch}
            className="mk-glass-subtle inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-xs text-[#D4D4D8] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Search applications"
          >
            <Search size={14} className="text-[#A1A1AA]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden lg:inline font-mono text-[10px] text-[#71717A] pl-0.5">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden mk-glass-subtle w-9 h-9 rounded-lg flex items-center justify-center text-[#F5F5F7]"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Hairline route transition bar */}
      {isTransitioning && (
        <div className="absolute inset-x-0 bottom-0 h-[1.5px] overflow-hidden pointer-events-none">
          <div
            key={transitionKey}
            className="w-full h-full bg-gradient-to-r from-transparent via-[#E11D48] to-transparent route-progress"
          />
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0A0E]/95 backdrop-blur-xl border-t border-white/[0.08] px-6 py-4 flex flex-col gap-1 animate-fade-up">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`text-left px-3.5 py-2.5 text-sm font-medium transition-colors rounded-lg ${
                  active
                    ? 'bg-white/[0.08] text-white border-l-2 border-[#E11D48]'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
