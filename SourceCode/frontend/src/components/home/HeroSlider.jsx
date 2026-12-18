import { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Button, IconButton, Typography } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useNavigate } from 'react-router-dom';

const SLIDES = [
  {
    key: 'guitars',
    image: '/images/hero/slide-guitar.jpg',
    eyebrow: 'Electric guitars',
    headline: 'Take the stage.',
    sub: '20% off all electric guitars',
    cta: 'Shop guitars',
    to: '/category/guitars',
  },
  {
    key: 'tapes',
    eyebrow: 'Tapes & CDs',
    headline: 'Rewind. Play it loud.',
    sub: 'Tapes & CDs from ₺350',
    cta: 'Dig the crates',
    to: '/category/vinyl-tapes-cds',
    spinner: true,
  },
  {
    key: 'merch',
    image: '/images/hero/slide-merch.jpg',
    eyebrow: 'Bloody West merch',
    headline: 'From the street to the stage.',
    sub: 'The new t-shirt drop is here',
    cta: 'See the collection',
    to: '/category/apparel',
  },
];

const AUTO_ADVANCE_MS = 6000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const goTo = useCallback((next) => {
    setIndex((current) => (next + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    timerRef.current = setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timerRef.current);
  }, [paused, index]);

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') goTo(index - 1);
    if (event.key === 'ArrowRight') goTo(index + 1);
  }

  return (
    <Box
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{
        position: 'relative',
        height: '100%',
        minHeight: { xs: 360, md: 0 },
        borderRadius: 2,
        overflow: 'hidden',
        bgcolor: '#000',
      }}
    >
      {SLIDES.map((slide, slideIndex) => (
        <Box
          key={slide.key}
          aria-hidden={slideIndex !== index}
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: slideIndex === index ? 1 : 0,
            transition: 'opacity 0.9s ease',
            pointerEvents: slideIndex === index ? 'auto' : 'none',
            background: slide.spinner
              ? 'radial-gradient(circle at 72% 50%, #2a1514 0%, #0d0a09 60%)'
              : 'none',
          }}
        >
          {slide.image && (
            <Box
              component="img"
              src={slide.image}
              alt=""
              sx={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'right center',
              }}
            />
          )}

          {slide.spinner && (
            <>
              <Box
                component="img"
                src="/images/hero/cassette.png"
                alt=""
                sx={{
                  position: 'absolute',
                  right: { xs: '8%', md: '31%' },
                  top: { xs: '12%', md: 'auto' },
                  bottom: { xs: 'auto', md: '9%' },
                  width: { xs: '42%', md: 'min(27%, 230px)' },
                  transform: 'rotate(-9deg)',
                  filter: 'drop-shadow(0 12px 22px rgba(0,0,0,.7))',
                  zIndex: 1,
                }}
              />
              <Box
                component="img"
                src="/images/hero/cd-disc.png"
                alt=""
                title="Hover to pause"
                sx={{
                  position: 'absolute',
                  right: { xs: '8%', md: '9%' },
                  top: { xs: '30%', md: '50%' },
                  width: { xs: '52%', md: 'min(40%, 330px)' },
                  aspectRatio: '1 / 1',
                  marginTop: { md: 'calc(min(40%, 330px) / -2)' },
                  filter: 'drop-shadow(0 10px 30px rgba(0,0,0,.6))',
                  animation: 'bw-spin 8s linear infinite',
                  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                  '&:hover': { animationPlayState: 'paused' },
                  '@keyframes bw-spin': { to: { transform: 'rotate(360deg)' } },
                }}
              />
            </>
          )}

          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(0,0,0,.75) 0%, rgba(0,0,0,.35) 38%, transparent 60%)',
            }}
          />

          <Box
            sx={{
              position: 'absolute',
              left: { xs: 20, md: '6%' },
              right: { xs: 20, md: 'auto' },
              top: { xs: 'auto', md: '50%' },
              bottom: { xs: 32, md: 'auto' },
              transform: { md: 'translateY(-50%)' },
              maxWidth: { xs: 'none', md: '46%' },
              zIndex: 2,
            }}
          >
            <Typography
              variant="overline"
              sx={{ color: 'secondary.main', letterSpacing: '0.25em' }}
            >
              {slide.eyebrow}
            </Typography>
            <Typography variant="h3" sx={{ my: 1.5, fontSize: { xs: '2.2rem', md: '3.2rem' } }}>
              {slide.headline}
            </Typography>
            <Typography variant="body1" sx={{ color: 'primary.light', fontWeight: 600 }}>
              {slide.sub}
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{ mt: 2.5 }}
              onClick={() => navigate(slide.to)}
            >
              {slide.cta} →
            </Button>
          </Box>
        </Box>
      ))}

      <IconButton
        aria-label="Previous slide"
        onClick={() => goTo(index - 1)}
        sx={{
          display: { xs: 'none', md: 'flex' },
          position: 'absolute',
          left: 14,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 3,
          bgcolor: 'rgba(0,0,0,.45)',
          color: 'text.primary',
          '&:hover': { bgcolor: 'primary.main' },
        }}
      >
        <ArrowBackIosNewIcon fontSize="small" />
      </IconButton>
      <IconButton
        aria-label="Next slide"
        onClick={() => goTo(index + 1)}
        sx={{
          display: { xs: 'none', md: 'flex' },
          position: 'absolute',
          right: 14,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 3,
          bgcolor: 'rgba(0,0,0,.45)',
          color: 'text.primary',
          '&:hover': { bgcolor: 'primary.main' },
        }}
      >
        <ArrowForwardIosIcon fontSize="small" />
      </IconButton>

      <Box
        sx={{
          position: 'absolute',
          bottom: 14,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 1,
          zIndex: 3,
        }}
      >
        {SLIDES.map((slide, slideIndex) => (
          <Box
            key={slide.key}
            component="button"
            type="button"
            aria-label={`Go to slide ${slideIndex + 1}`}
            onClick={() => goTo(slideIndex)}
            sx={{
              width: slideIndex === index ? 28 : 10,
              height: 4,
              borderRadius: 2,
              border: 0,
              cursor: 'pointer',
              bgcolor: slideIndex === index ? 'primary.light' : '#5d5550',
              transition: 'width 0.3s',
              p: 0,
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
