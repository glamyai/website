import { supportedLanguages } from "./routes.js";

const publishedRoot = import.meta.env.VITE_GLAMY_FILM_BASE_URL?.replace(/\/+$/, "");
const pilotRoot = import.meta.env.VITE_GLAMY_FILM_PILOT_URL?.replace(/\/+$/, "");

export function filmURL(lang, format) {
  if (!supportedLanguages.includes(lang)) return null;
  const root = publishedRoot || (lang === "tr" ? pilotRoot : null);
  const revision = publishedRoot && format === "9x16" ? "_v2" : "";
  return root ? `${root}/Glamy_${lang.toUpperCase()}_${format}${revision}.mp4` : null;
}

export function filmWatchPath(lang) {
  return `/watch/?lang=${encodeURIComponent(lang)}`;
}
