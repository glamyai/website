import { dictionaries } from "./i18n.js";
import { filmURL } from "./filmSources.js";

export function initWatch(root) {
  const video = root.querySelector("#film");
  const status = root.querySelector("#film-status");
  const playButton = root.querySelector(".watch-play");
  const frame = root.querySelector(".watch-frame");
  const narrowPortrait = window.matchMedia("(max-width: 767px) and (orientation: portrait)");
  let activeLanguage;
  let resumeAt = 0;

  function selectFilm(restoreTime = 0) {
    const format = narrowPortrait.matches ? "9x16" : "16x9";
    const source = filmURL(activeLanguage, format);
    const previousSource = video.getAttribute("src");
    const labels = dictionaries[activeLanguage].watch;
    frame.dataset.format = format;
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

    if (previousSource === source) return;
    video.poster = `/media/film/spa-${format}.webp`;
    video.playsInline = true;
    playButton.hidden = format !== "9x16" || restoreTime > 0;
    video.controls = playButton.hidden;
    status.textContent = "";
    resumeAt = restoreTime;
    // A swap with a playhead needs metadata to restore position while paused.
    video.preload = restoreTime > 0 ? "metadata" : "none";
    video.src = source;
  }

  playButton.addEventListener("click", () => {
    const canFullscreen = document.fullscreenEnabled && typeof video.requestFullscreen === "function";
    if (!canFullscreen && typeof video.webkitEnterFullscreen === "function") {
      // On iPhone, playback without playsinline opens the native fullscreen player.
      video.playsInline = false;
    }
    playButton.hidden = true;
    video.controls = true;
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      video.playsInline = true;
    });
    if (canFullscreen) video.requestFullscreen().catch(() => {});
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
  document.addEventListener("fullscreenchange", applyFormatWhenPaused);
  video.addEventListener("webkitendfullscreen", () => {
    video.playsInline = true;
    applyFormatWhenPaused();
  });

  return (lang) => {
    const labels = dictionaries[lang].watch;
    document.title = `${labels.title} | Glamy`;
    video.setAttribute("aria-label", labels.title);
    playButton.setAttribute("aria-label", labels.play);
    document.querySelectorAll("header button[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    if (lang === activeLanguage) return;

    activeLanguage = lang;
    video.pause();
    selectFilm();
  };
}
