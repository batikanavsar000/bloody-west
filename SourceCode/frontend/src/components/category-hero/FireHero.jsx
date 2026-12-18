import CategoryHeroShell from './CategoryHeroShell';
import styles from './FireHero.module.css';

const EMBERS = [
  { left: '58%', top: '27%', delay: '-2.37s', duration: '3.64s', dx: '28px' },
  { left: '44%', top: '41%', delay: '-3.50s', duration: '6.23s', dx: '-13px' },
  { left: '40%', top: '23%', delay: '-2.60s', duration: '3.71s', dx: '-29px' },
  { left: '73%', top: '45%', delay: '-0.35s', duration: '5.20s', dx: '-12px' },
  { left: '78%', top: '58%', delay: '-3.50s', duration: '3.69s', dx: '34px' },
  { left: '63%', top: '21%', delay: '-5.86s', duration: '3.64s', dx: '-23px' },
  { left: '56%', top: '44%', delay: '-0.87s', duration: '3.85s', dx: '-1px' },
  { left: '73%', top: '61%', delay: '-1.08s', duration: '5.24s', dx: '-16px' },
  { left: '61%', top: '24%', delay: '-3.29s', duration: '3.69s', dx: '-33px' },
  { left: '77%', top: '31%', delay: '-2.98s', duration: '5.10s', dx: '0px' },
  { left: '67%', top: '55%', delay: '-5.54s', duration: '4.58s', dx: '-9px' },
  { left: '88%', top: '29%', delay: '-4.19s', duration: '4.23s', dx: '33px' },
  { left: '57%', top: '51%', delay: '-2.97s', duration: '4.53s', dx: '17px' },
  { left: '56%', top: '56%', delay: '-5.88s', duration: '3.85s', dx: '13px' },
  { left: '48%', top: '39%', delay: '-0.91s', duration: '4.97s', dx: '-35px' },
  { left: '80%', top: '22%', delay: '-4.59s', duration: '5.22s', dx: '0px' },
];

export default function FireHero({ category }) {
  return (
    <CategoryHeroShell
      breadcrumbLabel={category.name}
      tag={category.name}
      headline={(category.headline ?? 'Play it\ntill it burns.').split('\n')}
      promoText={category.promoText}
      smallText={category.tagline}
      ctaText="Shop pianos & keys"
      ctaHref={`/category/${category.slug}`}
      background="#0a0807"
      overlay="linear-gradient(90deg, rgba(10,8,7,.94) 0%, rgba(10,8,7,.7) 32%, rgba(10,8,7,.1) 52%, transparent 60%)"
      overlayMobile="linear-gradient(0deg, rgba(10,8,7,.96) 15%, transparent 70%)"
    >
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="pianosFire" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.015 0.06" numOctaves="2" seed="3" result="n">
            <animate
              attributeName="baseFrequency"
              dur="2.4s"
              values="0.015 0.06;0.018 0.085;0.013 0.07;0.015 0.06"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="10" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="pianosFire2" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.09" numOctaves="1" seed="9" result="n">
            <animate
              attributeName="baseFrequency"
              dur="1.6s"
              values="0.02 0.09;0.024 0.12;0.02 0.09"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className={styles.stage}>
        <img src="/images/categories/hero-pianos-base.webp" alt="Pianist playing a grand piano that is on fire" />
        <div className={styles.glow} aria-hidden="true" />
        <img className={styles.flame2} src="/images/categories/hero-pianos-flame.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img className={styles.flame} src="/images/categories/hero-pianos-flame.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className={styles.embers} aria-hidden="true">
          {EMBERS.map((ember, index) => (
            <i
              key={index}
              style={{
                left: ember.left,
                top: ember.top,
                animationDelay: ember.delay,
                animationDuration: ember.duration,
                '--dx': ember.dx,
              }}
            />
          ))}
        </div>
      </div>
    </CategoryHeroShell>
  );
}
