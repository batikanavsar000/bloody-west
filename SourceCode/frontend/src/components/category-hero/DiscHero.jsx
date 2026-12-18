import CategoryHeroShell from './CategoryHeroShell';
import styles from './DiscHero.module.css';

export default function DiscHero({ category }) {
  return (
    <CategoryHeroShell
      breadcrumbLabel={category.name}
      tag={category.name}
      headline={(category.headline ?? 'Spin it.\nScratch it.\nLove it.').split('\n')}
      promoText={category.promoText}
      smallText={category.tagline}
      ctaText="Dig the crates"
      ctaHref={`/category/${category.slug}`}
      background="radial-gradient(circle at 64% 50%, #3a0f0e 0%, #170908 30%, #0a0808 60%)"
      overlay="linear-gradient(90deg, rgba(10,8,8,.95) 0%, rgba(10,8,8,.7) 30%, rgba(10,8,8,.1) 48%, transparent 56%)"
      overlayMobile="linear-gradient(0deg, rgba(10,8,8,.96) 15%, transparent 70%)"
    >
      <div className={styles.disc}>
        <img src="/images/categories/hero-vinyl-disc.webp" alt="Bloody West chrome disc spinning" />
        <div className={styles.glint} aria-hidden="true" />
      </div>
    </CategoryHeroShell>
  );
}
