const cache = new Map();
const SAMPLE_SIZE = 32;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Draws the image onto a tiny offscreen canvas and averages the opaque,
 * mid-brightness pixels (skipping transparent / near-black / near-white),
 * so a product cutout's own dominant hue can tint the ambient glow.
 * Results are cached per URL since a product's image never changes.
 */
export async function getDominantColor(imageUrl) {
  if (!imageUrl) return null;
  if (cache.has(imageUrl)) return cache.get(imageUrl);

  const promise = (async () => {
    try {
      const img = await loadImage(imageUrl);
      const canvas = document.createElement('canvas');
      canvas.width = SAMPLE_SIZE;
      canvas.height = SAMPLE_SIZE;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);

      const { data } = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      let r = 0;
      let g = 0;
      let b = 0;
      let count = 0;

      for (let i = 0; i < data.length; i += 4) {
        const alpha = data[i + 3];
        if (alpha < 128) continue;
        const pr = data[i];
        const pg = data[i + 1];
        const pb = data[i + 2];
        const brightness = (pr + pg + pb) / 3;
        if (brightness < 24 || brightness > 232) continue;
        r += pr;
        g += pg;
        b += pb;
        count += 1;
      }

      if (count === 0) return null;
      return { r: Math.round(r / count), g: Math.round(g / count), b: Math.round(b / count) };
    } catch {
      return null;
    }
  })();

  cache.set(imageUrl, promise);
  return promise;
}

export function blendColors(a, b, mix = 0.5) {
  if (!a) return b;
  if (!b) return a;
  return {
    r: Math.round(a.r + (b.r - a.r) * mix),
    g: Math.round(a.g + (b.g - a.g) * mix),
    b: Math.round(a.b + (b.b - a.b) * mix),
  };
}

export function hexToRgb(hex) {
  const value = hex.replace('#', '');
  const int = parseInt(value, 16);
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
}

export function rgbToCss({ r, g, b }) {
  return `rgb(${r}, ${g}, ${b})`;
}
