import CategoryHeroShell from './CategoryHeroShell';
import styles from './GlitchHero.module.css';

export default function GlitchHero({ category }) {
  return (
    <CategoryHeroShell
      breadcrumbLabel={category.name}
      tag={category.name}
      headline={(category.headline ?? 'Dress loud.\nLive louder.').split('\n')}
      promoText={category.promoText}
      smallText={category.tagline}
      ctaText="Shop apparel"
      ctaHref={`/category/${category.slug}`}
      background="radial-gradient(ellipse at 66% 40%, #5a3d33 0%, #3a2721 40%, #1a1210 80%)"
      overlay="linear-gradient(90deg, rgba(20,13,11,.94) 0%, rgba(20,13,11,.7) 32%, rgba(20,13,11,.12) 52%, transparent 60%)"
      overlayMobile="linear-gradient(0deg, rgba(20,13,11,.96) 15%, transparent 70%)"
    >
      <div className={styles.stage}>
        <div className={styles.breath}>
          <img className={`${styles.ch} ${styles.r}`} src="/images/categories/hero-apparel-r.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <img
            className={`${styles.ch} ${styles.gb}`}
            src="/images/categories/hero-apparel-gb.webp"
            alt="Model in a black tank top and embroidered wide jeans, crouching"
          />
          <img className={styles.slice} src="/images/categories/hero-apparel-base.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div className={styles.scan} aria-hidden="true" />
        </div>
      </div>
    </CategoryHeroShell>
  );
}
