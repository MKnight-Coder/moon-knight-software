import React from 'react';
import type { PageId } from '../data/software';
import { MoonLogo } from './MoonLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegal }) => {
  return (
    <footer className="relative z-10 mt-auto bg-[#060608]/40 backdrop-blur-xl">
      <div className="h-px w-full crimson-hairline" />
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer"
        >
          <MoonLogo size={20} withCrimsonGlow />
          <span className="font-display text-sm font-bold tracking-[0.04em] text-[#F5F5F7]">
            MOON <span className="text-[#E11D48]">KNIGHT</span>
          </span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#A1A1AA]">
          <button
            onClick={() => onNavigate('software')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Software
          </button>
          <button
            onClick={() => onNavigate('changelog')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Changelog
          </button>
          <button
            onClick={() => onOpenLegal('privacy')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Privacy
          </button>
          <button
            onClick={() => onOpenLegal('terms')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Terms
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Support
          </button>
        </div>

        <div className="flex flex-col items-center sm:items-end gap-1 text-xs text-[#71717A] whitespace-nowrap">
          <a href="mailto:mustobamim2@gmail.com" className="hover:text-[#F5F5F7] transition-colors">
            mustobamim2@gmail.com
          </a>
          <span>© 2026 MOON KNIGHT</span>
        </div>
      </div>
    </footer>
  );
};
