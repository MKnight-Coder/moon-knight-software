import { useCallback, useEffect, useRef, useState } from 'react';
import { SOFTWARE_CATALOG, type PageId, type SoftwareApp } from './data/software';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SoftwarePage } from './pages/SoftwarePage';
import { ChangelogPage } from './pages/ChangelogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AppDetailModal } from './components/AppDetailModal';
import { SearchModal } from './components/SearchModal';
import { InfoModal, type LegalModalType } from './components/InfoModal';

const PAGE_ORDER: PageId[] = ['home', 'software', 'changelog', 'about', 'contact'];

function getInitialPage(): PageId {
  try {
    const hash = window.location.hash.replace('#', '') as PageId;
    return PAGE_ORDER.includes(hash) ? hash : 'home';
  } catch {
    return 'home';
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [displayedPage, setDisplayedPage] = useState<PageId>(getInitialPage);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [transitionPhase, setTransitionPhase] = useState<'idle' | 'exit' | 'enter'>('idle');
  const [transitionKey, setTransitionKey] = useState(0);
  const [activeApp, setActiveApp] = useState<SoftwareApp | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const currentPageRef = useRef<PageId>(currentPage);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  // Clean up any pending transition timer ONLY when App unmounts
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const navigate = useCallback((target: PageId) => {
    const active = currentPageRef.current;
    if (target === active) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const fromIdx = PAGE_ORDER.indexOf(active);
    const toIdx = PAGE_ORDER.indexOf(target);
    const nextDirection = toIdx >= fromIdx ? 'forward' : 'backward';

    currentPageRef.current = target;
    setDirection(nextDirection);
    setCurrentPage(target);
    setTransitionKey((k) => k + 1);

    try {
      if (window.location.hash !== `#${target}`) {
        window.history.pushState(null, '', `#${target}`);
      }
    } catch {
      // Ignore history restrictions in sandboxed preview environments
    }

    // Smooth directional exit -> swap -> enter transition
    setTransitionPhase('exit');
    timerRef.current = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setDisplayedPage(target);
      setTransitionPhase('enter');
      timerRef.current = window.setTimeout(() => {
        setTransitionPhase('idle');
        timerRef.current = null;
      }, 480);
    }, 200);
  }, []);

  // Sync browser back/forward buttons once (never cancels active route timers!)
  useEffect(() => {
    const onPopState = () => {
      const next = getInitialPage();
      const prev = currentPageRef.current;
      if (next === prev) return;

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      const fromIdx = PAGE_ORDER.indexOf(prev);
      const toIdx = PAGE_ORDER.indexOf(next);
      currentPageRef.current = next;
      setDirection(toIdx >= fromIdx ? 'forward' : 'backward');
      setCurrentPage(next);
      setDisplayedPage(next);
      setTransitionKey((k) => k + 1);
      setTransitionPhase('enter');
      window.scrollTo({ top: 0, behavior: 'auto' });

      timerRef.current = window.setTimeout(() => {
        setTransitionPhase('idle');
        timerRef.current = null;
      }, 480);
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const pageAnimClass =
    transitionPhase === 'exit'
      ? direction === 'forward'
        ? 'page-exit-forward'
        : 'page-exit-backward'
      : transitionPhase === 'enter'
      ? direction === 'forward'
        ? 'page-enter-forward'
        : 'page-enter-backward'
      : '';

  return (
    <div className="relative min-h-screen bg-[#060608] text-[#F5F5F7] flex flex-col overflow-x-clip">
      {/* Smooth ambient refracting artwork layer for interior pages */}
      <div
        className={`fixed inset-0 pointer-events-none select-none z-0 overflow-hidden transition-opacity duration-500 ${
          displayedPage === 'home' ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/shudhu_bg_ta_daw_ccb0167a_2K_ec8fdeff.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[66%_22%] scale-110 blur-2xl opacity-[0.28]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/55 via-[#060608]/68 to-[#060608]/92" />
      </div>

      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        isTransitioning={transitionPhase !== 'idle'}
        transitionKey={transitionKey}
      />

      <main className={`relative z-10 flex-1 ${pageAnimClass}`} key={displayedPage}>
        {displayedPage === 'home' && (
          <HomePage onNavigate={navigate} onSelectApp={setActiveApp} />
        )}
        {displayedPage === 'software' && <SoftwarePage onSelectApp={setActiveApp} />}
        {displayedPage === 'changelog' && <ChangelogPage onSelectApp={setActiveApp} />}
        {displayedPage === 'about' && <AboutPage onNavigate={navigate} />}
        {displayedPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} onOpenLegal={setLegalModal} />

      <AppDetailModal app={activeApp} onClose={() => setActiveApp(null)} />
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        apps={SOFTWARE_CATALOG}
        onSelectApp={setActiveApp}
      />
      <InfoModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
