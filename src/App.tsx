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
  const [navPage, setNavPage] = useState<PageId>(getInitialPage);
  const [renderedPage, setRenderedPage] = useState<PageId>(getInitialPage);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [phase, setPhase] = useState<'idle' | 'exit' | 'enter'>('idle');
  const [transitionKey, setTransitionKey] = useState(0);
  const [activeApp, setActiveApp] = useState<SoftwareApp | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const navPageRef = useRef<PageId>(navPage);
  const swapTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
    if (doneTimerRef.current !== null) {
      window.clearTimeout(doneTimerRef.current);
      doneTimerRef.current = null;
    }
  };

  useEffect(() => {
    return clearTimers;
  }, []);

  const transitionTo = useCallback((target: PageId, pushHistory: boolean) => {
    const prev = navPageRef.current;
    if (target === prev) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    clearTimers();

    const fromIdx = PAGE_ORDER.indexOf(prev);
    const toIdx = PAGE_ORDER.indexOf(target);
    const nextDirection = toIdx >= fromIdx ? 'forward' : 'backward';

    navPageRef.current = target;
    setDirection(nextDirection);
    setNavPage(target);
    setTransitionKey((k) => k + 1);
    setPhase('exit');

    if (pushHistory) {
      try {
        if (window.location.hash !== `#${target}`) {
          window.history.pushState(null, '', `#${target}`);
        }
      } catch {
        // Ignore history restrictions in sandboxed iframes
      }
    }

    // Sequential zero-overlap swap: exit completely -> swap -> enter smoothly
    swapTimerRef.current = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setRenderedPage(target);
      setPhase('enter');
      swapTimerRef.current = null;

      doneTimerRef.current = window.setTimeout(() => {
        setPhase('idle');
        doneTimerRef.current = null;
      }, 520);
    }, 210);
  }, []);

  const navigate = useCallback(
    (target: PageId) => transitionTo(target, true),
    [transitionTo]
  );

  // Sync browser back/forward buttons cleanly
  useEffect(() => {
    const onPopState = () => {
      transitionTo(getInitialPage(), false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [transitionTo]);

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
    phase === 'exit'
      ? direction === 'forward'
        ? 'page-exit-forward'
        : 'page-exit-backward'
      : phase === 'enter'
      ? direction === 'forward'
        ? 'page-enter-forward'
        : 'page-enter-backward'
      : '';

  return (
    <div className="relative min-h-screen bg-[#060608] text-[#F5F5F7] flex flex-col overflow-x-clip">
      {/* Ambient refracting artwork for interior pages */}
      <div
        className={`fixed inset-0 pointer-events-none select-none z-0 overflow-hidden transition-opacity duration-500 ${
          renderedPage === 'home' ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/Moon_knight_red_color_daw_a8bd5782_2K_63120012.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[56%_22%] scale-110 blur-2xl opacity-[0.3]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/55 via-[#060608]/68 to-[#060608]/92" />
      </div>

      <Navbar
        currentPage={navPage}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        isTransitioning={phase !== 'idle'}
        transitionKey={transitionKey}
      />

      {/* Single page mounted at a time: zero text overlap ever */}
      <main className="relative z-10 flex-1 overflow-x-clip">
        <div key={renderedPage} className={`w-full ${pageAnimClass}`}>
          {renderedPage === 'home' && (
            <HomePage onNavigate={navigate} onSelectApp={setActiveApp} />
          )}
          {renderedPage === 'software' && <SoftwarePage onSelectApp={setActiveApp} />}
          {renderedPage === 'changelog' && <ChangelogPage onSelectApp={setActiveApp} />}
          {renderedPage === 'about' && <AboutPage onNavigate={navigate} />}
          {renderedPage === 'contact' && <ContactPage />}
        </div>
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
