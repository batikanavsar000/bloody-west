import { useEffect, useRef } from 'react';
import { AMBIENT_THEMES } from './ambientThemes';
import { usePausableAnimation } from '../../hooks/usePausableAnimation';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { blendColors, getDominantColor, hexToRgb, rgbToCss } from '../../utils/dominantColor';
import styles from './AmbientBackground.module.css';

const EMBERS = [
  { left: '18%', delay: '-1.2s', duration: '4.2s' },
  { left: '34%', delay: '-3.1s', duration: '5.6s' },
  { left: '52%', delay: '-0.4s', duration: '4.8s' },
  { left: '67%', delay: '-2.4s', duration: '5.1s' },
  { left: '78%', delay: '-4.0s', duration: '4.5s' },
  { left: '88%', delay: '-1.8s', duration: '5.4s' },
];

// Colors are mirrored onto <html> (not just the ambient layer's own node) so
// sibling components outside AmbientBackground's subtree — like the showcase
// stage halo — can read the same --amb-* variables through CSS inheritance.
function writeColorVars(colors) {
  const root = document.documentElement;
  root.style.setProperty('--amb-1', rgbToCss(colors[0]));
  root.style.setProperty('--amb-2', rgbToCss(colors[1]));
  root.style.setProperty('--amb-3', rgbToCss(colors[2]));
}

function animateColors(fromColors, toColors, onFrame, duration) {
  const start = performance.now();
  let frame;

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - t) * (1 - t);
    const current = fromColors.map((from, index) => blendColors(from, toColors[index], eased));
    onFrame(current);
    if (t < 1) frame = requestAnimationFrame(tick);
  }

  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

// Full-page glow behind a category page: starts from that category's fixed theme palette
// (ambientThemes.js), then blends toward colors sampled from the active product's own image
// (getDominantColor, via a canvas) whenever the showcase carousel changes - so the room
// "feels like" whatever's currently on stage. See writeColorVars above for why the colors
// are written to <html> instead of a local ref.
export default function AmbientBackground({ categorySlug, activeProduct }) {
  const theme = AMBIENT_THEMES[categorySlug];
  const reducedMotion = usePrefersReducedMotion();
  const pausableRef = usePausableAnimation();
  const rootRef = useRef(null);
  const currentColorsRef = useRef(null);
  const cancelFadeRef = useRef(null);

  function setRef(node) {
    rootRef.current = node;
    pausableRef.current = node;
  }

  // Base theme colors, reapplied whenever the category changes.
  useEffect(() => {
    if (!theme) return;
    cancelFadeRef.current?.();
    const base = theme.colors.map(hexToRgb);
    currentColorsRef.current = base;
    const node = rootRef.current;
    if (!node) return;
    document.documentElement.style.setProperty('--amb-strength', '1');
    writeColorVars(base);
  }, [categorySlug, theme]);

  useEffect(() => {
    return () => {
      document.documentElement.style.removeProperty('--amb-strength');
      document.documentElement.style.removeProperty('--amb-1');
      document.documentElement.style.removeProperty('--amb-2');
      document.documentElement.style.removeProperty('--amb-3');
    };
  }, []);

  // Product-reactive tint: blend the active cutout's dominant color into the theme.
  useEffect(() => {
    if (!theme) return undefined;
    const imageUrl = activeProduct?.cutoutUrl || activeProduct?.imageUrl;
    let cancelled = false;

    if (!imageUrl) return undefined;

    getDominantColor(imageUrl).then((sampled) => {
      if (cancelled || !sampled) return;
      const node = rootRef.current;
      if (!node) return;

      const target = theme.colors.map((hex) => blendColors(hexToRgb(hex), sampled, 0.5));
      const from = currentColorsRef.current ?? theme.colors.map(hexToRgb);

      cancelFadeRef.current?.();

      if (reducedMotion) {
        writeColorVars(target);
        currentColorsRef.current = target;
        return;
      }

      cancelFadeRef.current = animateColors(
        from,
        target,
        (colors) => {
          writeColorVars(colors);
          currentColorsRef.current = colors;
        },
        750
      );
    });

    return () => {
      cancelled = true;
    };
  }, [activeProduct?.id, theme, reducedMotion]);

  // Scroll-linked parallax + intensity easing (hero strongest, softer mid-page,
  // brighter again near the footer). Skipped entirely under reduced motion.
  useEffect(() => {
    if (reducedMotion) return undefined;
    const node = rootRef.current;
    if (!node) return undefined;

    let ticking = false;

    function update() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const dip = Math.sin(progress * Math.PI);
      const intensity = 1 - dip * 0.4;
      const parallax = (progress - 0.5) * 70;
      node.style.setProperty('--amb-scroll-opacity', intensity.toFixed(3));
      node.style.setProperty('--amb-parallax', `${parallax.toFixed(1)}px`);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion, categorySlug]);

  if (!theme) return null;

  return (
    <div
      ref={setRef}
      className={`${styles.ambient} ${styles[`motion_${theme.motion}`]}`}
      style={{ '--amb-intensity': theme.intensity }}
      aria-hidden="true"
    >
      <div className={styles.heroImage} style={{ backgroundImage: `url(${theme.heroImage})` }} />
      <div className={styles.overlay} />
      <div className={`${styles.edgeGlow} ${styles.edgeGlowLeft}`} />
      <div className={`${styles.edgeGlow} ${styles.edgeGlowRight}`} />
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />
      {theme.motion === 'conic' && <div className={styles.blobConic} />}
      {theme.motion === 'scan' && <div className={styles.scanline} />}
      {theme.embers && (
        <div className={styles.embers}>
          {EMBERS.map((ember, index) => (
            <i
              key={index}
              className={styles.ember}
              style={{ left: ember.left, animationDelay: ember.delay, animationDuration: ember.duration }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
