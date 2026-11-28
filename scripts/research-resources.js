import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { CONTACT_EMAIL } from "../src/js/config.js";

const copy = {
  en: {
    heading: "This document has moved.",
    description: "The latest version of this document is available upon request.",
    button: "Request access via email"
  },
  tr: {
    heading: "Bu belge taşındı.",
    description: "Belgenin güncel sürümünü talep üzerine paylaşıyoruz.",
    button: "E-posta ile erişim talep edin"
  },
  it: {
    heading: "Questo documento è stato spostato.",
    description: "La versione aggiornata del documento è disponibile su richiesta.",
    button: "Richiedi l’accesso via e-mail"
  }
};
const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const accessStyles = readFileSync(new URL("../src/styles/research-access.css", import.meta.url), "utf8");

// Build-only configuration. Never import this module into browser code.
// Local identifiers stay ignored; CI receives individually masked repository secrets.
export function getResourceDocuments() {
  const localPath = resolve(".resource-links.local.json");
  const local = existsSync(localPath) ? JSON.parse(readFileSync(localPath, "utf8")) : {};
  const documents = {
    "financial-model": process.env.GLAMY_FINANCIAL_RESOURCE_ID || local["financial-model"],
    "market-opportunity": process.env.GLAMY_MARKET_RESOURCE_ID || local["market-opportunity"]
  };
  if (Object.values(documents).some((id) => !/^[a-f0-9]{64}$/.test(id || "")) || new Set(Object.values(documents)).size !== 2) {
    throw new Error("Configure distinct 64-character resource IDs using GLAMY_FINANCIAL_RESOURCE_ID and GLAMY_MARKET_RESOURCE_ID, or .resource-links.local.json. Keep the existing IDs stable.");
  }
  return documents;
}

export function researchAccessHTML(template, slug, lang) {
  const text = copy[lang];
  const financial = slug === "financial-model";
  const subject = financial ? "Glamy — Financial Model Access Request" : "Glamy — Market Research Access Request";
  const body = `Hello,\n\nI would like to request access to Glamy's latest ${financial ? "financial model" : "market research"}.\n\nThank you.`;
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const header = `<header class="research-access-header">
    <div class="content header-inner">
      <a class="brand" href="/${lang}/" aria-label="glamyai"><img src="/media/brand/glamy-logo.svg" alt="glamyai" class="brand-logo" /></a>
      <div class="lang-switch" aria-label="Language switch">
        <button type="button" data-lang="it"${lang === "it" ? ' aria-current="page"' : ""}>IT</button><span aria-hidden="true">·</span>
        <button type="button" data-lang="tr"${lang === "tr" ? ' aria-current="page"' : ""}>TR</button><span aria-hidden="true">·</span>
        <button type="button" data-lang="en"${lang === "en" ? ' aria-current="page"' : ""}>EN</button>
      </div>
    </div>
  </header>`;
  const main = `<main id="main" data-research-access>
    <section class="privacy-page research-access" aria-labelledby="research-access-title">
      <div class="research-access__inner">
        <h1 id="research-access-title">${escape(text.heading)}</h1>
        <p class="research-access__description">${escape(text.description)}</p>
        <a class="button" href="${escape(mailto)}">${escape(text.button)}</a>
        <a class="research-access__email" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
      </div>
    </section>
  </main>`;
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(text.heading)} | Glamy</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(text.description)}" />`)
    .replace(/<header>[\s\S]*?<\/header>/, header)
    .replace('<main id="main"></main>', main)
    .replace("</head>", `<style>${accessStyles}</style>\n</head>`);
}

export function resourceDocumentHTML(template, slug, lang, resourceBase) {
  const content = readFileSync(resolve("src/content/research", `${slug}-${lang}.md`), "utf8");
  const payload = JSON.stringify({ [slug]: { [lang]: content } }).replaceAll("<", "\\u003c");
  return template
    .replace(/<html lang="[^"]+"/, `<html lang="${lang}"`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="https://glamyai.com${resourceBase}${lang}/" />`)
    .replace('<main id="main"></main>', `<main id="main" data-research-slug="${slug}" data-research-base="${resourceBase}"></main>`)
    .replace("</head>", '<meta name="referrer" content="no-referrer" />\n</head>')
    .replace("</body>", `<script type="application/json" data-research-content>${payload}</script>\n</body>`);
}
