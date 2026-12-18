import CategoryHeroShell from './CategoryHeroShell';
import styles from './BrickHero.module.css';

const BRICKS = [
  { left: 80.37, top: 76.67, w: 2.08, h: 2.04, dx: '20px', rot: '110deg' },
  { left: 48.6, top: 31.67, w: 3.01, h: 2.04, dx: '-40px', rot: '200deg' },
  { left: 57.94, top: 20, w: 3.01, h: 2.04, dx: '-25px', rot: '-160deg' },
  { left: 67.29, top: 28.33, w: 3.01, h: 2.04, dx: '-25px', rot: '-160deg' },
  { left: 58.88, top: 61.67, w: 2.08, h: 2.04, dx: '20px', rot: '200deg' },
  { left: 71.03, top: 43.33, w: 2.08, h: 2.04, dx: '-25px', rot: '200deg' },
  { left: 48.6, top: 45, w: 3.95, h: 2.04, dx: '-40px', rot: '-90deg' },
  { left: 85.98, top: 18.33, w: 3.01, h: 2.04, dx: '-40px', rot: '-90deg' },
  { left: 80.37, top: 40, w: 3.95, h: 2.04, dx: '35px', rot: '110deg' },
  { left: 81.31, top: 61.67, w: 3.95, h: 2.04, dx: '-25px', rot: '200deg' },
  { left: 41.12, top: 68.33, w: 2.08, h: 2.04, dx: '-25px', rot: '-160deg' },
  { left: 78.5, top: 20, w: 3.95, h: 2.04, dx: '-25px', rot: '200deg' },
];

export default function BrickHero({ category }) {
  return (
    <CategoryHeroShell
      breadcrumbLabel={category.name}
      tag={category.name}
      headline={(category.headline ?? 'Built\nbrick by brick.').split('\n')}
      promoText={category.promoText}
      smallText={category.tagline}
      ctaText="Shop collectibles"
      ctaHref={`/category/${category.slug}`}
      background="#181413"
      overlay="linear-gradient(90deg, rgba(17,13,12,.9) 0%, rgba(17,13,12,.55) 30%, transparent 46%)"
      overlayMobile="linear-gradient(0deg, rgba(17,13,12,.96) 15%, transparent 70%)"
      copyMaxWidth="40%"
    >
      <div className={styles.stage}>
        <img className={styles.plate} src="/images/categories/collectibles/hero-collectibles-plate.webp" alt="The Bloody West logo built from red toy bricks" />
        {BRICKS.map((brick, index) => (
          <img
            key={index}
            className={styles.brick}
            src={`/images/categories/collectibles/brick${index}.png`}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            style={{
              left: `${brick.left}%`,
              top: `${brick.top}%`,
              width: `${brick.w}%`,
              height: `${brick.h}%`,
              '--dx': brick.dx,
              '--rot': brick.rot,
              animationDelay: `${(index * 0.58).toFixed(2)}s`,
            }}
          />
        ))}
        <div className={styles.light} aria-hidden="true" />
      </div>
    </CategoryHeroShell>
  );
}
