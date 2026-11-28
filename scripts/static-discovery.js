import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import homepage from "../src/js/sections/homepage.js";
import footer from "../src/js/sections/footer.js";
import { homeMetadata, homeGraph, homepagePath } from "../src/js/homeMetadata.js";
import { getResourceDocuments, researchAccessHTML, resourceDocumentHTML } from "./research-resources.js";

const languages = ["en", "tr", "it"];
const dictionaries = Object.fromEntries(languages.map((lang) => [lang, JSON.parse(readFileSync(new URL(`../src/i18n/${lang}.json`, import.meta.url), "utf8"))]));
const escape = (text) => String(text).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const valueAt = (dictionary, key) => key.split(".").reduce((value, part) => value?.[part], dictionary);

function translate(html, lang) {
  const dictionary = dictionaries[lang];
  html = html.replace(/(<([\w-]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)[\s\S]*?(<\/\2>)/g, (all, opening, tag, key, closing) => {
    const value = valueAt(dictionary, key);
    if (value === undefined) throw new Error(`Missing ${lang} translation: ${key}`);
    return opening + escape(value) + closing;
  });
  for (const attr of ["alt", "aria-label"]) {
    html = html.replace(new RegExp(`<[^>]+data-i18n-${attr}="([^"]+)"[^>]*>`, "g"), (tag, key) => {
      const value = valueAt(dictionary, key);
      if (value === undefined) throw new Error(`Missing ${lang} attribute: ${key}`);
      return tag.replace(new RegExp(` ${attr}="[^"]*"`), ` ${attr}="${escape(value)}"`);
    });
  }
  return html;
}

function homeHTML(template, lang) {
  let html = template.replace(/<html lang="[^"]+"/, `<html lang="${lang}"`)
    .replace(/<main id="main"><\/main>/, `<main id="main" data-prerendered>${homepage()}</main>`)
    .replace('</body>', `${footer()}</body>`);
  html = translate(html, lang).replace('href="/en/privacy" data-privacy-link', `href="/${lang}/privacy" data-privacy-link`);
  const { title, description } = homeMetadata[lang];
  html = html.replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`);
  const url = `https://glamyai.com${homepagePath(lang)}`;
  const image = 'https://glamyai.com/media/film/spa-16x9.webp';
  const metadata = `<meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${url}" />
    ${languages.map((alternate) => `<link rel="alternate" hreflang="${alternate}" href="https://glamyai.com${homepagePath(alternate)}" />`).join('\n')}
    <link rel="alternate" hreflang="x-default" href="https://glamyai.com/" />
    ${Object.entries({title,description,type:'website',url,image,locale:{en:'en_US',tr:'tr_TR',it:'it_IT'}[lang]}).map(([key,value]) => `<meta property="og:${key}" content="${escape(value)}" />`).join('\n')}
    ${Object.entries({card:'summary_large_image',title,description,image}).map(([key,value]) => `<meta name="twitter:${key}" content="${escape(value)}" />`).join('\n')}
    <script id="home-schema" type="application/ld+json">${JSON.stringify(homeGraph(lang, dictionaries[lang])).replaceAll('<', '\\u003c')}</script>`;
  return html.replace('</head>', `${metadata}\n</head>`);
}

export default function staticDiscovery() {
  let command;
  const resourceTemplates = new Map();
  return {
    name: 'glamy-static-discovery',
    enforce: 'post',
    configResolved(config) { command = config.command; },
    configurePreviewServer(server) {
      // Match GitHub Pages' existing directory redirects rather than Vite's SPA fallback.
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url, 'http://localhost');
        if (/^\/(?:(?:en|tr|it)(?:\/privacy)?|watch|(?:(?:en|tr|it)\/)?research\/(financial-model|market-opportunity|living-organization-thesis))$/.test(url.pathname) || /^\/resources\/[a-f0-9]{64}(?:\/(?:en|tr|it))?$/.test(url.pathname)) {
          res.writeHead(301, { Location: url.pathname + '/' + url.search });
          res.end();
          return;
        }
        next();
      });
    },
    transformIndexHtml(html, context) {
      const match = context.filename.replaceAll('\\', '/').match(/\/(en|tr|it)?\/?research\/(financial-model|market-opportunity)\/index\.html$/);
      if (match) {
        const [, language = 'en', slug] = match;
        resourceTemplates.set(`${slug}:${language}`, html);
        return researchAccessHTML(html, slug, language);
      }
      if (command === 'serve' && context.filename === resolve('src/index.html')) return homeHTML(html, 'en');
      return html;
    },
    generateBundle(options, bundle) {
      const template = bundle['index.html'].source;
      bundle['index.html'].source = homeHTML(template, 'en');
      for (const lang of languages) this.emitFile({type:'asset', fileName:`${lang}/index.html`, source:homeHTML(template, lang)});
      // Resource identifiers are build-only: no route map, manifest, or shared module is published.
      for (const [slug, id] of Object.entries(getResourceDocuments())) {
        const resourceBase = `/resources/${id}/`;
        for (const lang of languages) {
          const resource = resourceDocumentHTML(resourceTemplates.get(`${slug}:${lang}`), slug, lang, resourceBase);
          this.emitFile({ type: 'asset', fileName: `resources/${id}/${lang}/index.html`, source: resource });
          if (lang === 'en') this.emitFile({ type: 'asset', fileName: `resources/${id}/index.html`, source: resource });
        }
      }
      const thesis = languages.map((lang) => `/${lang}/research/living-organization-thesis/`);
      const home = languages.map(homepagePath);
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[home,thesis].flatMap((group) => group.map((path) => `<url><loc>https://glamyai.com${path}</loc>${group.map((alternate,index) => `<xhtml:link rel="alternate" hreflang="${languages[index]}" href="https://glamyai.com${alternate}"/>`).join('')}${group === home ? '<xhtml:link rel="alternate" hreflang="x-default" href="https://glamyai.com/"/>' : ''}</url>`)).join('\n')}\n</urlset>\n`;
      this.emitFile({type:'asset',fileName:'sitemap.xml',source:sitemap});
    }
  };
}
