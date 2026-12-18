import CategoryHeroShell from './CategoryHeroShell';
import styles from './VortexHero.module.css';

export default function VortexHero({ category }) {
  return (
    <CategoryHeroShell
      breadcrumbLabel={category.name}
      tag={category.name}
      headline={(category.headline ?? 'Six strings.\nZero rules.').split('\n')}
      promoText={category.promoText}
      smallText={category.tagline}
      ctaText="Shop electric guitars"
      ctaHref={`/category/${category.slug}?subtype=Electric`}
      background="radial-gradient(circle at 72% 50%, #1d1420 0%, #0b0909 62%)"
      overlay="linear-gradient(90deg, rgba(11,9,9,.88) 0%, rgba(11,9,9,.6) 30%, rgba(11,9,9,.15) 50%, transparent 60%)"
      overlayMobile="linear-gradient(0deg, rgba(11,9,9,.95) 10%, transparent 70%)"
      promoColor="#C8342F"
    >
      <div className={styles.vortex}>
        <img
          className={styles.ring}
          src="/images/categories/hero-guitars-ring.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        <img
          src="/images/categories/hero-guitars-guitarist.webp"
          alt="Guitarist playing a cream electric guitar"
        />
      </div>
    </CategoryHeroShell>
  );
}
