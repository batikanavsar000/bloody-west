// Decides WHEN to play the cinematic intro (once per browser session, or always with
// ?intro=1 for demos/testing); the actual animation lives entirely in introEngine.js.
import { useEffect } from 'react';
import './intro.css';
import { playIntro } from './introEngine';

const SESSION_KEY = 'bwi-intro-played';

export default function IntroOverlay() {
  useEffect(() => {
    // ?intro=1 bypasses the once-per-session check below, for showing it off on demand.
    const forceReplay = new URLSearchParams(window.location.search).get('intro') === '1';
    if (!forceReplay && sessionStorage.getItem(SESSION_KEY)) return undefined;

    let stop;
    let cancelled = false;
    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      if (cancelled) return;
      stop = playIntro({
        logoSrc: '/images/brand/bloody-west-logo.png',
        targetSelector: '[data-header-logo]',
        // Only mark the session as "seen" once the intro actually finishes
        // (naturally or via skip) — never at start, so a cancelled attempt
        // (e.g. React StrictMode's dev-only throwaway mount) never consumes
        // the one play a real session gets.
        onFinish: () => {
          sessionStorage.setItem(SESSION_KEY, '1');
        },
      });
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return null;
}
