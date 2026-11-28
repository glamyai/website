import { dictionaries } from "./i18n.js";
import { filmURL } from "./filmSources.js";

// Shared /watch controller. Homepage mode defers the source until a trusted Play click.
export function initFilmPlayer({ video, status, playButton, frame, deferUntilPlay = false, autoFullscreen = true }) {
  const narrowPortrait = window.matchMedia("(max-width: 767px) and (orientation: portrait)");
  let activeLanguage;
  let resumeAt = 0;
  let readyToLoad = !deferUntilPlay;

  function selectFilm(restoreTime = 0) {
    const format = narrowPortrait.matches ? "9x16" : "16x9";
    const source = filmURL(activeLanguage, format);
    const previousSource = video.getAttribute("src");
    const labels = dictionaries[activeLanguage].watch;
    frame.dataset.format = format;
    video.dataset.language = activeLanguage;
    video.hidden = !source;

    if (!source) {
      playButton.hidden = true;
      status.textContent = labels.unavailable;
      resumeAt = 0;
      if (previousSource) {
        video.removeAttribute("src");
        video.load();
      }
      return;
    }

    video.poster = `/media/film/spa-${format}.webp`;
    if (deferUntilPlay && !readyToLoad) {
      if (previousSource) {
        video.removeAttribute("src");
        video.load();
      }
      video.playsInline = true;
      video.preload = "none";
      video.controls = false;
      playButton.hidden = false;
      status.textContent = "";
      return;
    }

    if (previousSource === source) return;
    video.playsInline = true;
    playButton.hidden = deferUntilPlay || format !== "9x16" || restoreTime > 0;
    video.controls = playButton.hidden;
    status.textContent = "";
    resumeAt = restoreTime;
    // A swap with a playhead needs metadata to restore position while paused.
    video.preload = restoreTime > 0 ? "metadata" : "none";
    video.src = source;
  }

  playButton.addEventListener("click", () => {
    if (deferUntilPlay) {
      readyToLoad = true;
      selectFilm();
    }
    const canFullscreen = document.fullscreenEnabled && typeof video.requestFullscreen === "function";
    if (autoFullscreen && !canFullscreen && typeof video.webkitEnterFullscreen === "function") {
      // On iPhone, playback without playsinline opens the native fullscreen player.
      video.playsInline = false;
    }
    playButton.hidden = true;
    video.controls = true;
    video.focus({ preventScroll: true });
    video.play().catch(() => { video.playsInline = true; });
    if (autoFullscreen && canFullscreen) video.requestFullscreen().catch(() => {});
  });

  video.addEventListener("loadedmetadata", () => {
    if (resumeAt > 0) video.currentTime = Math.min(resumeAt, video.duration);
    resumeAt = 0;
  });
  video.addEventListener("error", () => {
    if (video.hasAttribute("src")) status.textContent = dictionaries[activeLanguage].watch.error;
  });

  function applyFormatWhenPaused() {
    if (activeLanguage && video.paused && !video.seeking
      && !document.fullscreenElement && !video.webkitDisplayingFullscreen) {
      selectFilm(video.currentTime || resumeAt);
    }
  }
  narrowPortrait.addEventListener("change", applyFormatWhenPaused);
  video.addEventListener("pause", applyFormatWhenPaused);
  video.addEventListener("seeked", applyFormatWhenPaused);
  document.addEventListener("fullscreenchange", applyFormatWhenPaused);
  video.addEventListener("webkitendfullscreen", () => {
    video.playsInline = true;
    applyFormatWhenPaused();
  });

  return (lang) => {
    const labels = dictionaries[lang].watch;
    video.setAttribute("aria-label", labels.title);
    playButton.setAttribute("aria-label", labels.play);
    if (lang === activeLanguage) return;
    activeLanguage = lang;
    readyToLoad = !deferUntilPlay;
    video.pause();
    selectFilm();
  };
}
