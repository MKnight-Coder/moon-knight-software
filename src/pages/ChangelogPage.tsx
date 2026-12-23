import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CHANGELOG_FEED, SOFTWARE_CATALOG, type SoftwareApp } from '../data/software';

interface ChangelogPageProps {
  onSelectApp: (app: SoftwareApp) => void;
}

export const ChangelogPage: React.FC<ChangelogPageProps> = ({ onSelectApp }) => {
  const [filterCat, setFilterCat] = useState<string>('All');

  const categories = ['All', 'Desktop', 'Utilities', 'Gaming', 'Portable', 'Developer'];

  const visibleEntries = useMemo(() => {
    if (filterCat === 'All') return CHANGELOG_FEED;
    return CHANGELOG_FEED.filter((item) => item.categoryLabel === filterCat);
  }, [filterCat]);

  return (
    <div className="max-w-[1240px] mx-auto px-6 sm:px-8 pt-28 pb-24">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-medium tracking-[0.14em] text-[#E11D48] mb-3">
          History
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
          Release Notes
        </h1>
        <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
          Chronological record of every update shipped across MOON KNIGHT desktop and portable
          releases.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-white/[0.08] mb-6">
        {categories.map((cat) => {
          const active = filterCat === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`relative py-3 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active ? 'text-[#F5F5F7]' : 'text-[#71717A] hover:text-[#D4D4D8]'
              }`}
            >
              {cat}
              <span
                className={`absolute left-0 right-0 -bottom-px h-[1.5px] bg-[#E11D48] transition-all duration-200 origin-left ${
                  active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Timeline */}
      <div key={filterCat} className="space-y-4 animate-soft-swap">
        {visibleEntries.map((entry) => {
          const matchedApp = SOFTWARE_CATALOG.find((a) => a.id === entry.appId);
          return (
            <article
              key={`${entry.appId}-${entry.version}`}
              className="mk-card rounded-2xl p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
            >
              <div className="md:col-span-3 space-y-1">
                <p className="text-xs font-mono text-[#A1A1AA] tabular-nums">{entry.date}</p>
                <h2 className="font-display text-lg font-semibold text-[#F5F5F7]">
                  {entry.appName}
                </h2>
                <p className="text-xs text-[#A1A1AA]">
                  <span className="font-mono text-[#F5F5F7]">{entry.version}</span>
                  <span aria-hidden="true" className="mx-2 text-zinc-600">·</span>
                  <span>{entry.categoryLabel}</span>
                </p>
              </div>

              <div className="md:col-span-7 space-y-2.5">
                <ul className="space-y-2 text-sm text-[#D4D4D8] leading-relaxed list-disc list-inside marker:text-[#E11D48]/80">
                  {entry.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2 md:flex md:justify-end">
                {matchedApp && (
                  <button
                    onClick={() => onSelectApp(matchedApp)}
                    className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Open release</span>
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </button>
                )}
              </div>
            </article>
          );
        })}

        {visibleEntries.length === 0 && (
          <div className="py-20 text-center rounded-2xl mk-glass">
            <p className="text-base font-medium text-[#F5F5F7]">No release notes yet</p>
            <p className="text-sm text-[#A1A1AA] mt-1.5">
              Updates will be recorded here as soon as the first tool ships.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
