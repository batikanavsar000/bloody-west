import { usePausableAnimation } from '../../hooks/usePausableAnimation';
import styles from './CategoryHeroShell.module.css';

/**
 * Shared layout for all 8 category hero banners: breadcrumb, dark gradient
 * stage with a per-category decorative visual (passed as children), and the
 * copy block (eyebrow / headline / promo line / small print / CTA).
 */
export default function CategoryHeroShell({
  breadcrumbLabel,
  tag,
  headline,
  promoText,
  smallText,
  ctaText,
  ctaHref,
  background,
  overlay,
  overlayMobile,
  promoColor,
  copyMaxWidth,
  children,
}) {
  const heroRef = usePausableAnimation();

  return (
    <>
      <div className={styles.crumb}>Home / {breadcrumbLabel}</div>
      <section
        ref={heroRef}
        className={styles.hero}
        style={{
          '--hero-bg': background,
          '--hero-overlay': overlay,
          '--hero-overlay-mobile': overlayMobile,
          '--promo-color': promoColor,
          '--copy-max-width': copyMaxWidth,
        }}
      >
        {children}
        <div className={styles.copy}>
          <div className={styles.tag}>{tag}</div>
          <h1 className={styles.headline}>
            {headline.map((line, index) => (
              <span key={index}>
                {line}
                {index < headline.length - 1 && <br />}
              </span>
            ))}
          </h1>
          <p className={styles.promo}>{promoText}</p>
          {smallText && <small className={styles.small}>{smallText}</small>}
          <a className={styles.btn} href={ctaHref}>
            {ctaText}
          </a>
        </div>
      </section>
    </>
  );
}
