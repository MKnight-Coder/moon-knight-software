import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Download, PackageOpen, Search, X } from 'lucide-react';
import { CATEGORIES, SOFTWARE_CATALOG, type CategoryId, type SoftwareApp } from '../data/software';
import { AppIcon } from '../components/AppIcon';
import { fetchDownloadCount } from '../utils/github';

interface SoftwarePageProps {
  onSelectApp: (app: SoftwareApp) => void;
}

export const SoftwarePage: React.FC<SoftwarePageProps> = ({ onSelectApp }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [query, setQuery] = useState('');
  const [downloadCounts, setDownloadCounts] = useState<Record<string, number>>({});

  const hasApps = SOFTWARE_CATALOG.length > 0;

  useEffect(() => {
    const controller = new AbortController();
    SOFTWARE_CATALOG.forEach((app) => {
      if (!app.downloadUrl) return;
      fetchDownloadCount(app.downloadUrl, controller.signal)
        .then((count) => { if (count !== null) setDownloadCounts((prev) => ({ ...prev, [app.id]: count })); })
        .catch(() => {});
    });
    return () => controller.abort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOFTWARE_CATALOG.filter((app) => {
      const matchesCat = selectedCategory === 'all' || app.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        app.name.toLowerCase().includes(q) ||
        app.summary.toLowerCase().includes(q) ||
        app.categoryLabel.toLowerCase().includes(q) ||
        app.packaging.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="max-w-[1240px] mx-auto px-6 sm:px-8 pt-28 pb-24">
      {/* Page Header */}
      <div className="max-w-2xl mb-12 stagger-in" style={{ animationDelay: '60ms' }}>
        <p className="text-xs font-medium tracking-[0.14em] text-[#E11D48] mb-3">
          Library
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
          Software Directory
        </h1>
        <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
          Published Windows desktop applications and portable utilities will be listed here with
          verified details, version notes, and downloads.
        </p>
      </div>

      {!hasApps ? (
        <div
          className="mk-glass rounded-2xl px-8 py-20 text-center flex flex-col items-center justify-center gap-4 stagger-in"
          style={{ animationDelay: '140ms' }}
        >
          <div className="w-14 h-14 rounded-2xl mk-glass-subtle flex items-center justify-center">
            <PackageOpen size={26} className="text-[#A1A1AA]" />
          </div>
          <div className="max-w-md space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
              No software published yet
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              This directory is currently empty. Only real, released applications will appear here
              once they are published.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Filter & Search Toolbar (only shown when real apps exist) */}
          <div
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/[0.08] stagger-in"
            style={{ animationDelay: '130ms' }}
          >
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`relative py-2 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active ? 'text-[#F5F5F7]' : 'text-[#71717A] hover:text-[#D4D4D8]'
                    }`}
                  >
                    {cat.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-px h-[1.5px] bg-[#E11D48] transition-all duration-200 origin-left ${
                        active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A] pointer-events-none"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name or type..."
                aria-label="Filter software directory"
                className="mk-glass-subtle w-full h-10 pl-9 pr-9 rounded-lg text-sm text-[#F5F5F7] placeholder:text-[#8E8E98] focus:outline-none focus:border-white/[0.3]"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between py-5 text-xs text-[#71717A] tabular-nums">
            <span>
              Showing {filtered.length} {filtered.length === 1 ? 'application' : 'applications'}
            </span>
            {(selectedCategory !== 'all' || query) && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setQuery('');
                }}
                className="text-[#D4D4D8] hover:text-white transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 text-center rounded-2xl mk-glass">
              <p className="text-base font-medium text-[#F5F5F7]">No matching tools found</p>
              <p className="text-sm text-[#A1A1AA] mt-1.5">
                Try clearing your search or selecting another category.
              </p>
            </div>
          ) : (
            <div
              key={`${selectedCategory}-${query}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-soft-swap"
            >
              {filtered.map((app, index) => (
                <button
                  key={app.id}
                  onClick={() => onSelectApp(app)}
                  style={{ animationDelay: `${140 + Math.min(index, 7) * 45}ms` }}
                  className="stagger-in group text-left p-6 rounded-2xl mk-card flex flex-col justify-between gap-7 cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.045] border border-white/[0.1] flex items-center justify-center shrink-0">
                        <AppIcon
                          iconKey={app.iconKey}
                          color={app.iconColor}
                          size={app.iconKey === 'moon' ? 24 : 20}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-[#A1A1AA]">{app.version}</span>
                    </div>

                    <div>
                      <h2 className="font-display text-base font-semibold text-[#F5F5F7] group-hover:text-[#F43F5E] transition-colors">
                        {app.name}
                      </h2>
                      <p className="text-xs text-[#A1A1AA] mt-1.5 leading-relaxed line-clamp-2">
                        {app.summary}
                      </p>
                    </div>
                  </div>

                                    <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                    <span className="text-xs text-[#71717A] tabular-nums">
                      {app.packaging} · {app.size}
                    </span>
                    {downloadCounts[app.id] !== undefined ? (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.05] border border-white/[0.08] px-2 py-1 text-[#D4D4D8]" title={`${downloadCounts[app.id].toLocaleString()} downloads`}>
                        <Download size={15} className="text-[#E11D48]" />
                        <span className="text-base font-semibold text-[#F5F5F7] tabular-nums leading-none">{downloadCounts[app.id].toLocaleString()}</span>
                      </span>
                    ) : (
                      <ArrowRight
                        size={13}
                        className="text-[#71717A] group-hover:text-white group-hover:translate-x-1 transition-all duration-150"
                      />
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};
