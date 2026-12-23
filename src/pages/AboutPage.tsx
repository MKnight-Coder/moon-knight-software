import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ENGINEERING_PRINCIPLES, SOFTWARE_CATALOG, type PageId } from '../data/software';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-[1240px] mx-auto px-6 sm:px-8 pt-28 pb-24">
      <div className="max-w-2xl mb-16 stagger-in" style={{ animationDelay: '60ms' }}>
        <p className="text-xs font-medium tracking-[0.14em] text-[#E11D48] mb-3">
          Studio
        </p>
        <h1
          className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F7] leading-[1.08]"
          style={{ textWrap: 'balance' }}
        >
          Quiet software built to outlast trends.
        </h1>
        <p className="mt-5 text-base text-[#A1A1AA] leading-relaxed">
          MOON KNIGHT is an independent engineering studio focused on lightweight Windows
          applications. Every tool exists to solve one everyday problem clearly—without accounts,
          subscription prompts, or background noise.
        </p>
      </div>

      {/* Show real catalog count only when published software exists */}
      {SOFTWARE_CATALOG.length > 0 && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-20 stagger-in"
          style={{ animationDelay: '130ms' }}
        >
          <div className="mk-glass rounded-2xl px-7 py-8">
            <p className="font-display text-3xl font-semibold text-[#F5F5F7] tabular-nums">
              {SOFTWARE_CATALOG.length}
            </p>
            <p className="text-xs text-[#A1A1AA] mt-1.5">
              Published {SOFTWARE_CATALOG.length === 1 ? 'application' : 'applications'}
            </p>
          </div>
          <div className="mk-glass rounded-2xl px-7 py-8">
            <p className="font-display text-3xl font-semibold text-[#F5F5F7]">Local-first</p>
            <p className="text-xs text-[#A1A1AA] mt-1.5">Zero trackers or mandatory accounts</p>
          </div>
        </div>
      )}

      {/* Principles */}
      <div className="mb-16">
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F5F7] mb-8">
          Engineering Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENGINEERING_PRINCIPLES.map((item, idx) => (
            <div
              key={item.index}
              style={{ animationDelay: `${180 + idx * 60}ms` }}
              className="stagger-in mk-card rounded-2xl p-8 space-y-3"
            >
              <span className="font-mono text-xs text-[#E11D48]">{item.index}.</span>
              <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">{item.title}</h3>
              <p className="text-sm text-[#B4B4BC] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Next Step */}
      <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-base font-medium text-[#F5F5F7]">Have a utility idea or question?</p>
          <p className="text-sm text-[#71717A] mt-0.5">
            Reach our maintainers directly for bug reports or release requests.
          </p>
        </div>
        <button
          onClick={() => onNavigate('contact')}
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E11D48] hover:bg-[#F43F5E] text-white text-sm font-medium transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Contact Team</span>
          <ArrowRight
            size={15}
            className="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
};
