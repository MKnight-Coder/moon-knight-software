import React, { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export type LegalModalType = 'privacy' | 'terms' | null;

interface InfoModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, onClose }) => {
  useEffect(() => {
    if (!type) return;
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
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl mk-glass-modal overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
          <h2 id="info-modal-title" className="text-base font-semibold text-[#F5F5F7]">
            {type === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg border border-white/[0.1] text-[#A1A1AA] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-[#D4D4D8] leading-relaxed">
          {type === 'privacy' ? (
            <>
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium">
                <ShieldCheck size={15} />
                <span>Zero telemetry by default</span>
              </div>
              <p>
                MOON KNIGHT desktop utilities execute locally on your workstation. Releases never
                bundle advertising trackers, silent telemetry daemons, or third-party download
                managers.
              </p>
              <p className="text-[#A1A1AA]">
                All preferences and logs created by portable editions stay inside your local user
                folder and can be erased completely at any time.
              </p>
            </>
          ) : (
            <>
              <p>
                Applications distributed by MOON KNIGHT are provided as-is for personal and
                workplace utility workflows. Please verify published SHA-256 checksums before
                deploying system utilities on managed hardware.
              </p>
              <p className="text-[#A1A1AA]">
                Portable editions may be stored on removable drives for direct troubleshooting
                without redistribution fees.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
