import CategoryHeroShell from './CategoryHeroShell';
import styles from './HologramHero.module.css';

export default function HologramHero({ category }) {
  return (
    <CategoryHeroShell
      breadcrumbLabel={category.name}
      tag={category.name}
      headline={(category.headline ?? 'Bow down.\nThen play loud.').split('\n')}
      promoText={category.promoText}
      smallText={category.tagline}
      ctaText="Shop strings"
      ctaHref={`/category/${category.slug}`}
      background="radial-gradient(ellipse at 62% 35%, #12303d 0%, #0c1c22 38%, #0b1214 70%, #0b0b0b 100%)"
      overlay="linear-gradient(90deg, rgba(11,9,9,.85) 0%, rgba(11,9,9,.55) 30%, rgba(11,9,9,.1) 50%, transparent 60%)"
      overlayMobile="linear-gradient(0deg, rgba(11,9,9,.95) 10%, transparent 70%)"
      promoColor="#C8342F"
    >
      <div className={`${styles.stage} ${styles.flicker}`}>
        <img className={`${styles.echo} ${styles.e3}`} src="/images/categories/hero-strings-echo.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img className={`${styles.echo} ${styles.e2}`} src="/images/categories/hero-strings-echo.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img className={`${styles.echo} ${styles.e1}`} src="/images/categories/hero-strings-echo.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img className={styles.base} src="/images/categories/hero-strings-base.webp" alt="Violinist playing with motion trails of light" />
        <div
          className={styles.scan}
          aria-hidden="true"
          style={{ '--scan-mask': "url('/images/categories/hero-strings-base.webp')" }}
        />
      </div>
    </CategoryHeroShell>
  );
}
