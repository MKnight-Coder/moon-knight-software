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

  // Physically glide the frosted pill + crimson bar to the active nav item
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

  const handleNav = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || currentPage !== 'home'
          ? 'bg-[#08080e]/45 backdrop-blur-2xl border-b border-white/[0.11] shadow-[inset_0_-1px_0_rgba(255,255,255,0.03),0_12px_32px_-16px_rgba(0,0,0,0.65)]'
          : 'bg-[#08080e]/12 backdrop-blur-md border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Brand */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-md"
        >
          <MoonLogo size={26} withCrimsonGlow />
          <span className="font-display text-[15px] font-bold tracking-[0.04em] text-[#F5F5F7]">
            MOON <span className="text-[#E11D48]">KNIGHT</span>
          </span>
        </button>

        {/* Nav Links with Gliding Shared Indicator */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden md:flex relative items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07]"
        >
          {/* Gliding frosted active pill + crisp crimson bottom accent */}
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 rounded-lg bg-white/[0.1] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] pointer-events-none"
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.ready ? 1 : 0,
              transition:
                'left 380ms cubic-bezier(0.22, 1, 0.36, 1), width 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease',
            }}
          >
            <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-[#E11D48]" />
          </span>

          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  btnRefs.current[item.id] = el;
                }}
                onClick={() => handleNav(item.id)}
                className={`relative z-10 px-4 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors duration-200 cursor-pointer ${
                  active ? 'text-[#F5F5F7]' : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Single Global Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSearch}
            className="mk-glass-subtle inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-xs text-[#E4E4E7] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Search applications"
          >
            <Search size={14} className="text-[#D4D4D8]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden lg:inline font-mono text-[10px] text-[#A1A1AA] pl-1">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            className="md:hidden mk-glass-subtle w-9 h-9 rounded-lg flex items-center justify-center text-zinc-200"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Crisp Crimson Route Progress Sweep */}
      {isTransitioning && (
        <div
          key={transitionKey}
          className="h-[2px] w-full bg-gradient-to-r from-[#E11D48] via-[#FB7185] to-[#E11D48] route-progress absolute bottom-0 left-0 right-0"
        />
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.1] bg-[#08080e]/78 backdrop-blur-2xl px-6 py-3 flex flex-col gap-1 animate-fade-up">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`text-left px-3 py-2.5 text-sm font-medium transition-colors rounded-lg ${
                  active
                    ? 'text-white bg-white/[0.08] border border-white/[0.12]'
                    : 'text-zinc-400 hover:text-white'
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
