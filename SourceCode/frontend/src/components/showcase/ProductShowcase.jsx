import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Button, Chip, IconButton, Stack, Typography } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import ShowcaseItem from './ShowcaseItem';
import { useCart } from '../../context/CartContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { formatPrice } from '../../utils/format';
import styles from './ProductShowcase.module.css';

export const SHOWCASE_LOOK_BY_CATEGORY = {
  apparel: 'rail',
  guitars: 'wall',
  strings: 'wall',
  winds: 'wall',
  'amps-audio': 'shelf',
  'pianos-keys': 'shelf',
  'collectibles-gifts': 'shelf',
  'vinyl-tapes-cds': 'crate',
};

function pad(n) {
  return String(n).padStart(2, '0');
}

// The "stage" carousel on category pages: products laid out on a wall/shelf/rail/crate
// depending on category, one active at a time. onActiveProductChange reports the current
// product up to CategoryPage, which feeds it to AmbientBackground so the ambient glow's
// color follows whatever's on stage; .stageHalo below reads the same CSS variables that
// AmbientBackground writes onto <html>, so the two stay in sync without any prop-drilling.
export default function ProductShowcase({ products, categorySlug, categoryName, onActiveProductChange }) {
  const look = SHOWCASE_LOOK_BY_CATEGORY[categorySlug] ?? 'shelf';
  const reducedMotion = usePrefersReducedMotion();
  const { addItem } = useCart();
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(0);
  const [stageHeight, setStageHeight] = useState(0);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    setActiveIndex(0);
  }, [products]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const observer = new ResizeObserver((entries) => {
      setStageWidth(entries[0].contentRect.width);
      setStageHeight(entries[0].contentRect.height);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [products]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !products?.length) return undefined;

    let lastScrollLeft = track.scrollLeft;
    let lastTime = performance.now();
    let idleTimer = null;
    const tiltEnabled = look === 'rail' && !reducedMotion;

    function updateActiveFromScroll() {
      const trackRect = track.getBoundingClientRect();
      const centerX = trackRect.left + trackRect.width / 2;
      let bestIndex = 0;
      let bestDistance = Infinity;
      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const distance = Math.abs(r.left + r.width / 2 - centerX);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });
      setActiveIndex(bestIndex);
    }

    function handleScroll() {
      updateActiveFromScroll();

      if (!tiltEnabled) return;
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const dx = track.scrollLeft - lastScrollLeft;
      const velocity = dx / dt;
      const tilt = Math.max(-10, Math.min(10, velocity * 6));
      track.style.setProperty('--scroll-tilt', `${tilt}deg`);
      lastScrollLeft = track.scrollLeft;
      lastTime = now;

      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        track.style.setProperty('--scroll-tilt', '0deg');
      }, 120);
    }

    updateActiveFromScroll();
    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', handleScroll);
      clearTimeout(idleTimer);
    };
  }, [products, look, reducedMotion]);

  function scrollToIndex(index) {
    if (!products?.length) return;
    const clamped = Math.max(0, Math.min(products.length - 1, index));
    const el = itemRefs.current[clamped];
    el?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToIndex(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToIndex(activeIndex + 1);
    }
  }

  function handleItemClick(event, product, index) {
    if (index !== activeIndex) {
      event.preventDefault();
      scrollToIndex(index);
    }
  }

  const activeProduct = products?.[activeIndex];
  const outOfStock = activeProduct && activeProduct.stock <= 0;

  useEffect(() => {
    onActiveProductChange?.(activeProduct ?? null);
  }, [activeProduct, onActiveProductChange]);

  const conditionLabel = useMemo(() => {
    if (!activeProduct) return '';
    return activeProduct.secondHand
      ? `Second-hand · ${activeProduct.condition.toLowerCase()}`
      : 'New';
  }, [activeProduct]);

  if (!products) {
    return (
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Typography color="text.secondary">Loading showcase…</Typography>
      </Box>
    );
  }

  if (products.length === 0) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          No products found.
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try a different category, condition or search term.
        </Typography>
      </Box>
    );
  }

  return (
    <div
      className={`${styles.showcase} ${styles[`look_${look}`]}`}
      style={{ '--stage-w': `${stageWidth}px`, '--stage-h': `${stageHeight}px` }}
    >
      <div className={styles.stage}>
        <div className={styles.stageHalo} aria-hidden="true" />
        {look === 'rail' && <div className={styles.rail} aria-hidden="true" />}
        {look === 'wall' && <div className={styles.wallPanel} aria-hidden="true" />}
        {look === 'shelf' && <div className={styles.shelfPlank} aria-hidden="true" />}
        {look === 'crate' && <div className={styles.crateBox} aria-hidden="true" />}

        <div
          ref={trackRef}
          className={styles.track}
          role="region"
          aria-label={`${categoryName} showcase, item ${activeIndex + 1} of ${products.length}`}
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <div className={styles.trackPad} aria-hidden="true" />
          {products.map((product, index) => (
            <ShowcaseItem
              key={product.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              product={product}
              look={look}
              isActive={index === activeIndex}
              side={index === activeIndex ? 0 : index < activeIndex ? -1 : 1}
              entranceDelay={Math.min(index * 45, 450)}
              reducedMotion={reducedMotion}
              onClick={(event) => handleItemClick(event, product, index)}
            />
          ))}
          <div className={styles.trackPad} aria-hidden="true" />
        </div>
      </div>

      <div className={styles.controls}>
        <IconButton
          aria-label="Previous item"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          size="small"
        >
          <ArrowBackIosNewIcon fontSize="small" />
        </IconButton>
        <Typography component="span" className={styles.counter}>
          {pad(activeIndex + 1)} / {pad(products.length)}
        </Typography>
        <IconButton
          aria-label="Next item"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex === products.length - 1}
          size="small"
        >
          <ArrowForwardIosIcon fontSize="small" />
        </IconButton>
      </div>

      {activeProduct && (
        <Box className={styles.infoPanel}>
        <Box key={activeProduct.id} className={styles.infoContent}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', flexWrap: 'wrap', mb: 1 }}>
            <Typography variant="h6" component={RouterLink} to={`/product/${activeProduct.id}`} sx={{ color: 'inherit' }}>
              {activeProduct.name}
            </Typography>
            <Chip
              label={conditionLabel}
              size="small"
              color={activeProduct.secondHand ? 'secondary' : 'primary'}
              sx={{ textTransform: 'capitalize' }}
            />
          </Stack>

          <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', mb: 1 }}>
            <Typography variant="h6" component="span" sx={{ fontFamily: '"Anton", sans-serif' }}>
              {formatPrice(activeProduct.price)}
            </Typography>
            {activeProduct.oldPrice && (
              <Typography
                variant="body2"
                component="span"
                color="text.secondary"
                sx={{ textDecoration: 'line-through' }}
              >
                {formatPrice(activeProduct.oldPrice)}
              </Typography>
            )}
            {activeProduct.stock > 0 && activeProduct.stock <= 2 && (
              <Typography variant="caption" color="primary.light">
                Only {activeProduct.stock} left!
              </Typography>
            )}
            {outOfStock && (
              <Typography variant="caption" color="text.secondary">
                Out of stock
              </Typography>
            )}
          </Stack>

          <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              startIcon={<AddShoppingCartIcon />}
              disabled={outOfStock}
              onClick={() =>
                addItem({
                  id: activeProduct.id,
                  name: activeProduct.name,
                  price: activeProduct.price,
                  imageUrl: activeProduct.imageUrl,
                })
              }
            >
              Add to cart
            </Button>
            <Button variant="outlined" onClick={() => navigate(`/product/${activeProduct.id}`)}>
              View details
            </Button>
          </Stack>
        </Box>
        </Box>
      )}
    </div>
  );
}
