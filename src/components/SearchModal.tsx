import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { SoftwareApp } from '../data/software';
import { AppIcon } from './AppIcon';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  apps: SoftwareApp[];
  onSelectApp: (app: SoftwareApp) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  apps,
  onSelectApp,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter(
      (app) =>
        app.name.toLowerCase().includes(q) ||
        app.summary.toLowerCase().includes(q) ||
        app.categoryLabel.toLowerCase().includes(q) ||
        app.packaging.toLowerCase().includes(q) ||
        app.features.some((f) => f.toLowerCase().includes(q))
    );
  }, [apps, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/78 backdrop-blur-md animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search applications"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl mk-glass-modal overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.1]">
          <Search size={18} className="text-[#A1A1AA] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filtered.length > 0) {
                onSelectApp(filtered[0]);
                onClose();
              }
            }}
            placeholder="Search applications, categories, or utilities..."
            className="w-full bg-transparent text-sm text-[#F5F5F7] placeholder:text-[#8E8E98] focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-md text-[#A1A1AA] hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/[0.06]">
          {filtered.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm text-zinc-200 font-medium">
                {apps.length === 0
                  ? 'No software published yet'
                  : 'No matching applications'}
              </p>
              <p className="text-xs text-zinc-400 mt-1.5">
                {apps.length === 0
                  ? 'Published applications will appear here as soon as they are released.'
                  : 'Try another keyword or clear your search query.'}
              </p>
            </div>
          ) : (
            filtered.map((app) => (
              <button
                key={app.id}
                onClick={() => {
                  onSelectApp(app);
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-black border border-white/10 flex items-center justify-center shrink-0">
                    <AppIcon
                      iconKey={app.iconKey}
                      color={app.iconColor}
                      size={app.iconKey === 'moon' ? 24 : 20}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white truncate">
                        {app.name}
                      </span>
                      <span className="text-xs font-mono text-zinc-400 shrink-0">
                        {app.version}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 truncate mt-0.5">
                      {app.categoryLabel} · {app.packaging} · {app.summary}
                    </p>
                  </div>
                </div>
                <ArrowRight size={15} className="text-zinc-500 shrink-0" />
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.02] border-t border-white/10 text-xs text-zinc-500">
          <span>
            {filtered.length} {filtered.length === 1 ? 'application' : 'applications'} available
          </span>
          <span className="font-mono">Esc to close</span>
        </div>
      </div>
    </div>
  );
};
