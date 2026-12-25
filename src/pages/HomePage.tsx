import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Cloud,
  Download,
  Headphones,
  Monitor,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { SOFTWARE_CATALOG, type PageId, type SoftwareApp } from '../data/software';
import { AppIcon } from '../components/AppIcon';
import { fetchDownloadCount } from '../utils/github';
import { HeroAtmosphere } from '../components/HeroAtmosphere';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectApp: (app: SoftwareApp) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectApp }) => {
  const hasApps = SOFTWARE_CATALOG.length > 0;
  const featuredApp = hasApps
    ? SOFTWARE_CATALOG.find((a) => a.featured) || SOFTWARE_CATALOG[0]
    : null;
  const latestReleases = hasApps
    ? SOFTWARE_CATALOG.filter((a) => a.id !== featuredApp?.id).slice(0, 3)
    : [];

  const [featuredDownloads, setFeaturedDownloads] = useState<number | null>(null);

  useEffect(() => {
    if (!featuredApp?.downloadUrl) { setFeaturedDownloads(null); return; }
    const controller = new AbortController();
    fetchDownloadCount(featuredApp.downloadUrl, controller.signal)
      .then((count) => { if (count !== null) setFeaturedDownloads(count); })
      .catch(() => {});
    return () => controller.abort();
  }, [featuredApp?.id, featuredApp?.downloadUrl]);

  return (
    <div className="relative min-h-[calc(100svh-4rem)] overflow-x-clip">
      {/* Live animated moonlit warrior atmosphere (parallax, breathing moon, mist, petals) */}
      <HeroAtmosphere />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 sm:px-8 pt-28 sm:pt-36 pb-16 flex flex-col gap-16 sm:gap-20">
        {/* Focused Hero */}
        <section className="max-w-xl">
          <p
            className="text-xs font-medium tracking-[0.14em] text-[#D4D4D8] mb-5 animate-fade-up"
            style={{ animationDelay: '30ms' }}
          >
            Independent Windows Software
          </p>

          <h1
            className="font-display font-semibold tracking-[-0.03em] text-[#F5F5F7] leading-[1.06] animate-fade-up"
            style={{
              fontSize: 'clamp(2.65rem, 5vw, 4.35rem)',
              textWrap: 'balance',
              animationDelay: '80ms',
            }}
          >
            Software made simple.
            <br />
            Tools made <span className="text-[#E11D48]">powerful.</span>
          </h1>

          <p
            className="mt-6 text-[15px] sm:text-[17px] text-[#D4D4D8]/90 max-w-md leading-relaxed animate-fade-up"
            style={{ animationDelay: '130ms' }}
          >
            Native desktop applications and portable utilities engineered for speed, clarity, and
            zero background bloat.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: '180ms' }}
          >
            <button
              onClick={() => onNavigate('software')}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#E11D48] hover:bg-[#F43F5E] active:scale-[0.98] text-white text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Browse Software</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </button>

            <button
              onClick={() => onNavigate('changelog')}
              className="mk-glass-subtle group inline-flex items-center gap-2 px-5 py-3 rounded-lg active:scale-[0.98] text-[#F5F5F7] text-sm font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Release Notes</span>
            </button>
          </div>
        </section>

        {/* Two-Column Showcase (Real apps when available, honest clean empty states otherwise) */}
        <section
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch animate-fade-up"
          style={{ animationDelay: '240ms' }}
        >
          {/* Featured Release */}
          <article className="lg:col-span-6 mk-panel mk-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[210px]">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-xs font-medium tracking-wide text-[#A1A1AA]">
                Featured Release
              </h2>
              {featuredApp && (
                <button
                  onClick={() => onSelectApp(featuredApp)}
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </button>
              )}
            </div>

            {featuredApp ? (
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-20 h-20 rounded-2xl mk-glass-subtle flex items-center justify-center shrink-0">
                  <AppIcon iconKey={featuredApp.iconKey} color={featuredApp.iconColor} size={44} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 className="font-display text-2xl font-semibold text-[#F5F5F7] tracking-tight">
                      {featuredApp.name}
                    </h3>
                    <span className="text-xs font-mono text-[#A1A1AA]">{featuredApp.version}</span>
                  </div>

                  <p className="mt-1.5 text-sm text-[#B4B4BC] leading-relaxed">
                    {featuredApp.summary}
                  </p>

                                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA] tabular-nums">
                    <span className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
                      <Monitor size={13} className="text-[#A1A1AA]" />
                      {featuredApp.platform}
                    </span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span>{featuredApp.size}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span>{featuredApp.packaging}</span>
                  </div>
                  {featuredDownloads !== null && (
                    <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white/[0.05] border border-white/[0.08] px-3 py-1.5 text-[#D4D4D8] w-fit">
                      <Download size={15} className="text-[#E11D48]" />
                      <span className="text-lg font-semibold text-[#F5F5F7] tabular-nums leading-none">{featuredDownloads.toLocaleString()}</span>
                      <span className="text-xs text-[#A1A1AA]">downloads</span>
                    </div>
                  )}

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                    <ul className="space-y-1.5 text-xs text-[#D4D4D8]">
                      {featuredApp.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check size={13} className="text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => onSelectApp(featuredApp)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#E11D48] hover:bg-[#F43F5E] active:scale-[0.98] text-white text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Download size={14} />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-5 py-2">
                <div className="w-20 h-20 rounded-2xl mk-glass-subtle flex items-center justify-center shrink-0">
                  <AppIcon iconKey="moon" color="#E11D48" size={44} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-semibold text-[#F5F5F7]">
                    First release coming soon
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    No applications are published yet. New tools will appear here as soon as they
                    are released.
                  </p>
                </div>
              </div>
            )}
          </article>

          {/* Latest Updates */}
          <article className="lg:col-span-6 mk-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between min-h-[210px]">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="text-xs font-medium tracking-wide text-[#A1A1AA]">
                Recent Updates
              </h2>
              <button
                onClick={() => onNavigate(hasApps ? 'software' : 'contact')}
                className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] hover:text-white transition-colors cursor-pointer"
              >
                <span>{hasApps ? 'All software' : 'Contact team'}</span>
                <ArrowRight
                  size={13}
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </button>
            </div>

            {latestReleases.length > 0 ? (
              <div className="divide-y divide-white/[0.08] flex-1 flex flex-col justify-between">
                {latestReleases.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => onSelectApp(app)}
                    className="group w-full py-3.5 first:pt-2 last:pb-1 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.045] border border-white/[0.11] group-hover:border-white/[0.25] flex items-center justify-center transition-colors shrink-0">
                        <AppIcon iconKey={app.iconKey} color={app.iconColor} size={20} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-[15px] font-semibold text-[#F5F5F7] group-hover:text-[#F43F5E] transition-colors truncate">
                            {app.name}
                          </span>
                          <span className="text-xs font-mono text-[#A1A1AA] shrink-0">
                            {app.version}
                          </span>
                        </div>
                        <p className="text-xs text-[#B4B4BC] mt-0.5 truncate">
                          {app.categoryLabel} · {app.packaging}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-xs text-[#A1A1AA] tabular-nums">
                        {app.releaseDate}
                      </span>
                      <ArrowRight
                        size={14}
                        className="text-[#A1A1AA] group-hover:text-white group-hover:translate-x-1 transition-all duration-150"
                      />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-5 py-2">
                <div className="w-14 h-14 rounded-2xl mk-glass-subtle flex items-center justify-center shrink-0">
                  <Clock size={22} className="text-[#A1A1AA]" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                    No releases yet
                  </h3>
                  <p className="text-sm text-[#B4B4BC] leading-relaxed">
                    Version notes and updates will be listed here after each public release.
                  </p>
                </div>
              </div>
            )}
          </article>
        </section>

        {/* Honest Platform Principles Row */}
        <section
          className="border-t border-white/[0.1] pt-8 grid grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-up"
          style={{ animationDelay: '300ms' }}
        >
          {[
            {
              icon: <ShieldCheck size={17} className="text-[#E4E4E7]" />,
              title: 'Privacy First',
              sub: 'No trackers or hidden telemetry',
            },
            {
              icon: <Zap size={17} className="text-[#E4E4E7]" />,
              title: 'Lightweight Focus',
              sub: 'Minimal footprint by design',
            },
            {
              icon: <Cloud size={17} className="text-[#E4E4E7]" />,
              title: 'Transparent Releases',
              sub: 'Real versions and checksums only',
            },
            {
              icon: <Headphones size={17} className="text-[#E4E4E7]" />,
              title: 'Direct Support',
              sub: 'Reach the maintainer directly',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0">{item.icon}</span>
              <div>
                <p className="text-sm font-medium text-[#F5F5F7] leading-snug">{item.title}</p>
                <p className="text-xs text-[#A1A1AA] mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
