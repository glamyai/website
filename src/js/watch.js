import { dictionaries } from "./i18n.js";
import { initFilmPlayer } from "./filmPlayer.js";

export function initWatch(root) {
  const updateFilm = initFilmPlayer({
    video: root.querySelector("#film"),
    status: root.querySelector("#film-status"),
    playButton: root.querySelector(".watch-play"),
    frame: root.querySelector(".watch-frame")
  });
  return (lang) => {
    document.title = `${dictionaries[lang].watch.title} | Glamy`;
    document.querySelectorAll("header button[data-lang]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
    updateFilm(lang);
  };
}
