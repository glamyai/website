export const supportedLanguages = ["en", "tr", "it"];
export const supportedResearchSlugs = [
  "market-opportunity",
  "financial-model",
  "living-organization-thesis"
];

export function normalizeLanguage(lang) {
  return supportedLanguages.includes(lang) ? lang : "en";
}

export function getLanguageFromPath(pathname = window.location.pathname) {
  const [, prefix, , resourceLang] = pathname.split("/");
  const lang = prefix === "resources" ? resourceLang : prefix;
  return supportedLanguages.includes(lang) ? lang : null;
}

export function isPrivacyPath(pathname = window.location.pathname) {
  const [, lang, route, extra] = pathname.split("/");
  return supportedLanguages.includes(lang) && route === "privacy" && !extra;
}

export function getPrivacyPath(lang) {
  return `/${normalizeLanguage(lang)}/privacy`;
}

export function getResearchSlugFromPath(pathname = window.location.pathname) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.at(-1) === "index.html" && ["financial-model", "market-opportunity"].includes(parts.at(-2))) parts.pop();
  if (parts.length === 2) {
    return parts[0] === "research" && supportedResearchSlugs.includes(parts[1])
      ? parts[1]
      : null;
  }
  return (
    parts.length === 3 &&
    supportedLanguages.includes(parts[0]) &&
    parts[1] === "research" &&
    supportedResearchSlugs.includes(parts[2])
  ) ? parts[2] : null;
}

export function getResearchPath(lang, slug = "market-opportunity", resourceBase = "") {
  if (resourceBase) return `${resourceBase}${normalizeLanguage(lang)}/`;
  const researchSlug = supportedResearchSlugs.includes(slug) ? slug : "market-opportunity";
  return `/${normalizeLanguage(lang)}/research/${researchSlug}/`;
}
