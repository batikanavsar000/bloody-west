/**
 * One ambient "TV backlight" theme per category. `heroImage` is reused (blurred)
 * as the glow's base texture. `colors` seed the 3 radial-gradient blobs before
 * any product-reactive blending happens. `motion` picks which CSS keyframe
 * (see AmbientBackground.module.css) animates the blobs for that category's look.
 */
export const AMBIENT_THEMES = {
  guitars: {
    heroImage: '/images/categories/hero-guitars-guitarist.webp',
    colors: ['#C8342F', '#D98A2B', '#1F8A82'],
    intensity: 0.85,
    motion: 'drift',
  },
  strings: {
    heroImage: '/images/categories/hero-strings-base.webp',
    colors: ['#2FB7C9', '#5B4FD9', '#12303D'],
    intensity: 0.75,
    motion: 'scan',
  },
  winds: {
    heroImage: '/images/categories/hero-winds-bg.webp',
    colors: ['#E8A23A', '#C8342F', '#7A2E12'],
    intensity: 0.85,
    motion: 'breathe',
  },
  'pianos-keys': {
    heroImage: '/images/categories/hero-pianos-base.webp',
    colors: ['#C8342F', '#E8622F', '#5A1210'],
    intensity: 0.9,
    motion: 'flicker',
    embers: true,
  },
  'amps-audio': {
    heroImage: '/images/categories/hero-amps-base.webp',
    colors: ['#C8342F', '#E8622F', '#3A0F0E'],
    intensity: 0.8,
    motion: 'thump',
  },
  'vinyl-tapes-cds': {
    heroImage: '/images/categories/hero-vinyl-disc.webp',
    colors: ['#C9C9D1', '#B8923A', '#6B6B74'],
    intensity: 0.7,
    motion: 'conic',
  },
  apparel: {
    heroImage: '/images/categories/hero-apparel-gb.webp',
    colors: ['#9B201E', '#1A1716', '#3A2721'],
    intensity: 0.65,
    motion: 'glitch',
  },
  'collectibles-gifts': {
    heroImage: '/images/categories/collectibles/hero-collectibles-plate.webp',
    colors: ['#9B201E', '#B8923A', '#EDE3D1'],
    intensity: 0.6,
    motion: 'calm',
  },
};
