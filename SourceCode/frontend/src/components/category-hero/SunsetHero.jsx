import CategoryHeroShell from './CategoryHeroShell';
import styles from './SunsetHero.module.css';

export default function SunsetHero({ category }) {
  return (
    <CategoryHeroShell
      breadcrumbLabel={category.name}
      tag={category.name}
      headline={(category.headline ?? 'Blow it\ntill sundown.').split('\n')}
      promoText={category.promoText}
      smallText={category.tagline}
      ctaText="Shop winds"
      ctaHref={`/category/${category.slug}`}
      background="#1c0a0a"
      overlay="linear-gradient(90deg, rgba(17,10,10,.96) 0%, rgba(17,10,10,.75) 32%, rgba(17,10,10,.15) 52%, transparent 62%)"
      overlayMobile="linear-gradient(0deg, rgba(17,10,10,.96) 15%, transparent 70%)"
    >
      <div className={styles.stage}>
        <img className={styles.bg} src="/images/categories/hero-winds-bg.webp" alt="" aria-hidden="true" />
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.rays} aria-hidden="true" />
        <div className={styles.haze} aria-hidden="true" />
        <img
          className={styles.fg}
          src="/images/categories/hero-winds-fg.webp"
          alt="Silhouette of a saxophone player in front of a setting sun"
        />
      </div>
    </CategoryHeroShell>
  );
}
