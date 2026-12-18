import CategoryHeroShell from './CategoryHeroShell';
import styles from './AmpHero.module.css';

export default function AmpHero({ category }) {
  return (
    <CategoryHeroShell
      breadcrumbLabel={category.name}
      tag={category.name}
      headline={(category.headline ?? 'Turn it\nup to 11.').split('\n')}
      promoText={category.promoText}
      smallText={category.tagline}
      ctaText="Shop amps & audio"
      ctaHref={`/category/${category.slug}`}
      background="#070606"
      overlay="linear-gradient(90deg, rgba(7,6,6,.95) 0%, rgba(7,6,6,.72) 32%, rgba(7,6,6,.12) 52%, transparent 62%)"
      overlayMobile="linear-gradient(0deg, rgba(7,6,6,.96) 15%, transparent 70%)"
    >
      <div className={styles.stage}>
        <img className={styles.amp} src="/images/categories/hero-amps-base.webp" alt="A hand turning the volume knob of a tube guitar amplifier" />
        <div className={styles.tube} aria-hidden="true" />
        <div className={styles.waves} aria-hidden="true">
          <span style={{ animationDelay: '0.0s' }} />
          <span style={{ animationDelay: '0.6s' }} />
          <span style={{ animationDelay: '1.2s' }} />
          <span style={{ animationDelay: '1.8s' }} />
        </div>
        <div className={styles.dust} aria-hidden="true" />
      </div>
    </CategoryHeroShell>
  );
}
