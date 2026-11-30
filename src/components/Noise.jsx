import { useMemo } from 'react';

const TILE_SIZE = 128;

// One small tile of random grey pixels, drawn once and repeated over the screen
const noiseTile = () => {
  const canvas = document.createElement('canvas');
  canvas.width = TILE_SIZE;
  canvas.height = TILE_SIZE;
  const ctx = canvas.getContext('2d');
  const imageData = ctx.createImageData(TILE_SIZE, TILE_SIZE);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL();
};

// Film grain over the whole page. The tile jumps to a new offset a few times per second (CSS steps),
// which reads as moving grain without redrawing a full-screen canvas on every frame
const Noise = ({ opacity = 0.025, blendMode = 'overlay' }) => {
  const tile = useMemo(noiseTile, []);

  return (
    <div
      aria-hidden="true"
      className="noise pointer-events-none fixed -inset-[128px] z-[1000]"
      style={{ opacity, mixBlendMode: blendMode, backgroundImage: `url(${tile})` }}
    />
  );
};

export default Noise;
