// Reuse decoded hero frames for the portrait extension; no extra video streams.
export function initHeroAtmosphere(hero, first, second) {
  const scene = hero?.querySelector('[data-hero-atmosphere-scene]');
  if (!scene || !first || !second) return () => {};
  const portrait = window.matchMedia('(max-width: 900px) and (orientation: portrait)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const foregrounds = [first, second];
  const backdrops = new Map();
  const lastFrames = new WeakMap();
  let frameRequest;
  let lastPaint = 0;

  function sync() {
    backdrops.forEach((canvas, foreground) => {
      canvas.classList.toggle('is-active', foreground.classList.contains('is-active'));
      if (foreground.readyState < 2 || lastFrames.get(canvas) === foreground.currentTime) return;
      canvas.getContext('2d', { desynchronized: true }).drawImage(foreground, 0, 0, canvas.width, canvas.height);
      lastFrames.set(canvas, foreground.currentTime);
    });
  }

  function paint(now) {
    // The deliberately soft backdrop needs only ten frames per second.
    if (now - lastPaint >= 100) {
      sync();
      lastPaint = now;
    }
    frameRequest = requestAnimationFrame(paint);
  }

  function update() {
    if (!portrait.matches || reducedMotion.matches) {
      cancelAnimationFrame(frameRequest);
      frameRequest = undefined;
      backdrops.forEach((canvas) => canvas.remove());
      backdrops.clear();
      return;
    }
    foregrounds.forEach((foreground, index) => {
      if (backdrops.has(foreground)) return;
      const canvas = document.createElement('canvas');
      canvas.className = 'hero-video hero-atmosphere__video';
      canvas.dataset.heroBackdrop = index === 0 ? 'a' : 'b';
      canvas.width = 480;
      canvas.height = 270;
      scene.append(canvas);
      backdrops.set(foreground, canvas);
    });
    sync();
    if (frameRequest === undefined) frameRequest = requestAnimationFrame(paint);
  }

  foregrounds.forEach((video) => {
    for (const event of ['pause', 'loadeddata']) video.addEventListener(event, sync);
    video.addEventListener('seeked', () => {
      const canvas = backdrops.get(video);
      if (canvas) lastFrames.delete(canvas);
      sync();
    });
  });
  portrait.addEventListener('change', update);
  reducedMotion.addEventListener('change', update);
  update();
  return sync;
}
