import { initFilmPlayer } from "./filmPlayer.js";

export function initInlineFilm() {
  const video = document.querySelector('[data-product-film]');
  if (!video) return () => {};
  return initFilmPlayer({
    video,
    status: document.querySelector('[data-product-film-status]'),
    playButton: document.querySelector('[data-product-film-play]'),
    frame: document.querySelector('#product-film'),
    deferUntilPlay: true,
    autoFullscreen: navigator.userAgentData?.mobile === true
      || /iPhone|iPod|Android.*Mobile/i.test(navigator.userAgent)
  });
}
