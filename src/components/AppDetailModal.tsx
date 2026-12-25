import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCheck2,
  Monitor,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { SoftwareApp } from '../data/software';
import { AppIcon } from './AppIcon';

interface AppDetailModalProps {
  app: SoftwareApp | null;
  onClose: () => void;
}

type DownloadInfo = { count: number | null; url: string | null };

function getGithubReleaseApi(downloadUrl?: string): { api: string; assetName: string } | null {
  if (!downloadUrl) return null;
  try {
    const u = new URL(downloadUrl);
    // https://github.com/{owner}/{repo}/releases/download/{tag}/{asset}
    const m = u.pathname.match(/^\/([^/]+)\/([^/]+)\/releases\/download\/([^/]+)\/(.+)$/);
    if (!m) return null;
    const [, owner, repo, tag, assetName] = m;
    return {
      api: `https://api.github.com/repos/${owner}/${repo}/releases/tags/${tag}`,
      assetName: decodeURIComponent(assetName),
    };
  } catch {
    return null;
  }
}

export const AppDetailModal: React.FC<AppDetailModalProps> = ({ app, onClose }) => {
  const [buildType, setBuildType] = useState<'Portable' | 'Installer'>('Portable');
  const [copiedHash, setCopiedHash] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'ready'>('idle');
  const [progress, setProgress] = useState(0);
  const [downloadInfo, setDownloadInfo] = useState<DownloadInfo>({ count: null, url: null });

  const downloadTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (downloadTimerRef.current !== null) {
      window.clearInterval(downloadTimerRef.current);
      downloadTimerRef.current = null;
    }
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearTimers();
    if (!app) return;
    setBuildType(app.packaging === 'Installer' ? 'Installer' : 'Portable');
    setCopiedHash(false);
    setDownloadState('idle');
    setProgress(0);
    return clearTimers;
  }, [app]);

  useEffect(() => {
    if (!app) {
      setDownloadInfo({ count: null, url: null });
      return;
    }
    const gh = getGithubReleaseApi(app.downloadUrl);
    if (!gh) {
      setDownloadInfo({ count: null, url: app.downloadUrl ?? null });
      return;
    }
    const controller = new AbortController();
    setDownloadInfo({ count: null, url: app.downloadUrl ?? null });
    fetch(gh.api, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.assets)) return;
        const asset = data.assets.find((a: any) => a.name === gh.assetName) || data.assets[0];
        if (asset && typeof asset.download_count === 'number') {
          setDownloadInfo({ count: asset.download_count, url: app.downloadUrl ?? null });
        }
      })
      .catch(() => {
        /* ignore - count just won't show */
      });
    return () => controller.abort();
  }, [app?.id, app?.downloadUrl]);

  useEffect(() => {
    if (!app) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [app, onClose]);

  if (!app) return null;

  const canChooseBoth = app.packaging === 'Portable & Installer';

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(app.sha256);
      setCopiedHash(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      setCopiedHash(false);
    }
  };

  const triggerReleaseManifestDownload = (targetApp: SoftwareApp, targetBuild: 'Portable' | 'Installer') => {
    const releaseInfo = [
      `${targetApp.name} ${targetApp.version} (${targetBuild})`,
      `Release Date: ${targetApp.releaseDate}`,
      `Platform: ${targetApp.platform}`,
      `Package Size: ${targetApp.size}`,
      `SHA-256: ${targetApp.sha256}`,
      '',
      'Release Notes:',
      ...(targetApp.changelog[0]?.notes.map((n) => `- ${n}`) || []),
      '',
      'Thank you for downloading from MOON KNIGHT Software Platform.',
    ].join('\n');

    const blob = new Blob([releaseInfo], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${targetApp.id}-${targetApp.version}-${targetBuild.toLowerCase()}-release-notes.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownload = () => {
    if (downloadState === 'downloading') return;

    // Real release asset: open the hosted ZIP directly.
    if (app.downloadUrl) {
      window.open(app.downloadUrl, '_blank', 'noopener');
      return;
    }

    clearTimers();

    const targetApp = app;
    const targetBuild = buildType;
    let currentProgress = 12;

    setDownloadState('downloading');
    setProgress(currentProgress);

    downloadTimerRef.current = window.setInterval(() => {
      currentProgress = Math.min(currentProgress + 22, 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        if (downloadTimerRef.current !== null) {
          window.clearInterval(downloadTimerRef.current);
          downloadTimerRef.current = null;
        }
        setDownloadState('ready');
        triggerReleaseManifestDownload(targetApp, targetBuild);
      }
    }, 110);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/78 backdrop-blur-md animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl mk-glass-modal animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-white/[0.1]">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 rounded-2xl mk-glass-subtle flex items-center justify-center shrink-0">
              <AppIcon
                iconKey={app.iconKey}
                color={app.iconColor}
                size={app.iconKey === 'moon' ? 40 : 30}
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <h2
                  id="app-modal-title"
                  className="text-xl sm:text-2xl font-semibold text-[#F5F5F7] tracking-tight"
                >
                  {app.name}
                </h2>
                {app.featured && (
                  <span className="text-xs font-medium text-emerald-400">
                    Featured
                  </span>
                )}
              </div>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA] tabular-nums">
                <span>{app.platform}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[#E4E4E7]">{app.version}</span>
                <span aria-hidden="true">·</span>
                <span>{app.size}</span>
                <span aria-hidden="true">·</span>
                <span>{app.releaseDate}</span>
                {downloadInfo.count !== null && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#D4D4D8]">
                      <Download size={12} className="text-[#A1A1AA]" />
                      <span>{downloadInfo.count.toLocaleString()} downloads</span>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="mk-glass-subtle w-9 h-9 rounded-lg text-[#A1A1AA] hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm sm:text-[15px] text-[#D4D4D8] leading-relaxed">
            {app.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {app.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.035] border border-white/[0.09] text-xs sm:text-[13px] text-[#E4E4E7]"
              >
                <Check size={14} className="text-emerald-400 shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/[0.09] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#D4D4D8]">Package format</p>
                <p className="text-xs text-[#A1A1AA] mt-0.5 flex items-center gap-1.5">
                  <Monitor size={13} className="shrink-0" />
                  <span>{app.requirements}</span>
                </p>
              </div>
              {canChooseBoth ? (
                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-black/40 border border-white/[0.1] self-start">
                  {(['Portable', 'Installer'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        clearTimers();
                        setBuildType(mode);
                        setDownloadState('idle');
                        setProgress(0);
                      }}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        buildType === mode
                          ? 'bg-[#E11D48] text-white'
                          : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              ) : (
                <span className="text-xs font-medium text-[#E4E4E7]">{app.packaging}</span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#E11D48] hover:bg-[#F43F5E] active:scale-[0.98] text-white text-sm font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {downloadState === 'ready' ? (
                  <>
                    <FileCheck2 size={16} />
                    <span>Manifest Downloaded ({buildType})</span>
                  </>
                ) : downloadState === 'downloading' ? (
                  <>
                    <Download size={16} className="animate-bounce" />
                    <span>Preparing {buildType} ({progress}%)</span>
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    <span>Download {buildType} — {app.size}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyHash}
                className="mk-glass-subtle inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-[#E4E4E7] text-xs font-mono whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedHash ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copiedHash ? 'SHA-256 Copied' : 'Copy SHA-256'}</span>
              </button>
            </div>

            {downloadState !== 'idle' && (
              <div className="w-full h-1.5 rounded-full bg-white/[0.1] overflow-hidden">
                <div
                  className="h-full bg-[#E11D48] transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}

            <div className="flex items-start gap-2 pt-2.5 border-t border-white/[0.08] text-xs text-[#A1A1AA]">
              <ShieldCheck size={14} className="text-emerald-400 shrink-0 mt-0.5" />
              <span className="font-mono break-all">SHA-256: {app.sha256}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#F5F5F7]">Recent Changelog</h3>
            <div className="space-y-3">
              {app.changelog.map((rel) => (
                <div
                  key={rel.version}
                  className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.08] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-medium text-[#F5F5F7]">{rel.version}</span>
                    <span className="text-[#A1A1AA] tabular-nums">{rel.date}</span>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[#B4B4BC] list-disc list-inside marker:text-[#E11D48]/80">
                    {rel.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
