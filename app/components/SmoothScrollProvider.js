'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext({
  prefersReducedMotion: false,
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', syncPreference);
    } else {
      mediaQuery.addListener(syncPreference);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', syncPreference);
      } else {
        mediaQuery.removeListener(syncPreference);
      }
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleScroll);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const refreshTriggers = () => {
      ScrollTrigger.refresh();
    };

    let fontsCancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!fontsCancelled) refreshTriggers();
      });
    }

    window.addEventListener('load', refreshTriggers);

    return () => {
      fontsCancelled = true;
      window.removeEventListener('load', refreshTriggers);
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      if (typeof window === 'undefined') return;

      const offset = typeof options.offset === 'number' ? options.offset : -88;
      const resolvedTarget =
        typeof target === 'string' && target.startsWith('#')
          ? document.querySelector(target)
          : target;

      if (prefersReducedMotion || !lenisRef.current) {
        if (resolvedTarget && typeof resolvedTarget.scrollIntoView === 'function') {
          resolvedTarget.scrollIntoView({ behavior: 'auto', block: 'start' });
        } else if (target === 0 || target === '#top') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      if (target === 0 || target === '#top') {
        lenisRef.current.scrollTo(0, { duration: 0.9 });
      } else if (resolvedTarget) {
        lenisRef.current.scrollTo(resolvedTarget, { offset, duration: 1.05 });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <SmoothScrollContext.Provider value={{ prefersReducedMotion, scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
