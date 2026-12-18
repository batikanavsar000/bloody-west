import { forwardRef, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductShowcase.module.css';

const SWINGABLE_LOOKS = new Set(['rail', 'wall']);

const ShowcaseItem = forwardRef(function ShowcaseItem(
  { product, look, isActive, side, entranceDelay, reducedMotion, onClick },
  ref
) {
  const [swinging, setSwinging] = useState(false);
  const canSwing = !reducedMotion && SWINGABLE_LOOKS.has(look);
  const [imageFailed, setImageFailed] = useState(false);
  const hasCutout = Boolean(product.cutoutUrl) && !imageFailed;

  function triggerSwing() {
    if (canSwing) setSwinging(true);
  }

  const wasActive = useRef(isActive);
  useEffect(() => {
    if (isActive && !wasActive.current) {
      triggerSwing();
    }
    wasActive.current = isActive;
  }, [isActive]);

  const mountStyle = reducedMotion ? undefined : { '--entrance-delay': `${entranceDelay}ms` };
  const figureStyle = reducedMotion ? undefined : { '--side': side };

  return (
    <div
      ref={ref}
      className={`${styles.itemMount} ${isActive ? styles.active : ''}`}
      style={mountStyle}
      onMouseEnter={triggerSwing}
    >
      <Link
        to={`/product/${product.id}`}
        className={`${styles.itemFigure} ${swinging ? styles.swinging : ''}`}
        style={figureStyle}
        onAnimationEnd={() => setSwinging(false)}
        onClick={(event) => onClick(event, product)}
        aria-label={`${product.name}${isActive ? ' — view details' : ' — bring to center'}`}
      >
        <span className={styles.mediaBox}>
          {hasCutout ? (
            <img
              className={styles.cutout}
              src={product.cutoutUrl}
              alt={product.name}
              loading={isActive ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className={styles.framedCard}>
              <img
                className={styles.framedPhoto}
                src={product.imageUrl}
                alt={product.name}
                loading={isActive ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          )}
        </span>
      </Link>
    </div>
  );
});

export default ShowcaseItem;
