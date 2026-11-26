import { dictionaries } from "./i18n.js";
import { filmURL } from "./filmSources.js";

export function initWatch(root) {
  const video = root.querySelector("#film");
  const status = root.querySelector("#film-status");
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
    status.textContent = "";
    resumeAt = restoreTime;
    // A swap with a playhead needs metadata to restore position while paused.
    video.preload = restoreTime > 0 ? "metadata" : "none";
    video.src = source;
  }

  video.addEventListener("loadedmetadata", () => {
    if (resumeAt > 0) video.currentTime = Math.min(resumeAt, video.duration);
    resumeAt = 0;
  });
  video.addEventListener("error", () => {
    if (video.hasAttribute("src")) status.textContent = dictionaries[activeLanguage].watch.error;
  });

  function applyFormatWhenPaused() {
    if (activeLanguage && video.paused && !video.seeking) {
      selectFilm(video.currentTime || resumeAt);
    }
  }
  narrowPortrait.addEventListener("change", applyFormatWhenPaused);
  video.addEventListener("pause", applyFormatWhenPaused);

  return (lang) => {
    const labels = dictionaries[lang].watch;
    document.title = `${labels.title} | Glamy`;
    video.setAttribute("aria-label", labels.title);
    document.querySelectorAll("header button[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    if (lang === activeLanguage) return;

    activeLanguage = lang;
    video.pause();
    selectFilm();
  };
}
