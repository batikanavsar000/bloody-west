import { useEffect, useRef } from 'react';

/**
 * Returns a ref to attach to the animated hero section. While the section is
 * scrolled off-screen or the browser tab is hidden, a `heroPaused` class is
 * added, which every hero's CSS module uses to force
 * `animation-play-state: paused` on its decorative layers.
 */
export function usePausableAnimation() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    let offScreen = false;
    let tabHidden = document.hidden;

    const applyState = () => {
      node.classList.toggle('heroPaused', offScreen || tabHidden);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        offScreen = !entry.isIntersecting;
        applyState();
      },
      { threshold: 0 }
    );
    observer.observe(node);

    const handleVisibilityChange = () => {
      tabHidden = document.hidden;
      applyState();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return ref;
}
