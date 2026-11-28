export const homepagePath = (lang) => `/${lang}/`;
export const homeMetadata = {
  en: {
    title: "Glamy — Operational Memory for Hotels",
    description: "Glamy turns daily guest and staff conversations into your hotel's shared operational memory, helping managers stay in control without replacing existing systems."
  },
  tr: {
    title: "Glamy — Otelinizin Operasyonel Hafızası",
    description: "Glamy, misafir ve ekip konuşmalarını otelinizin ortak operasyonel hafızasına dönüştürür. Mevcut sistemlerinizi değiştirmeden operasyonunuzun kontrolü sizde kalır."
  },
  it: {
    title: "Glamy — La memoria operativa del tuo hotel",
    description: "Glamy trasforma le conversazioni con ospiti e personale nella memoria operativa condivisa del tuo hotel. Mantieni il controllo senza sostituire i tuoi sistemi."
  }
};

export function homeGraph(lang, dictionary) {
  const domain = "https://glamyai.com";
  const url = `${domain}${homepagePath(lang)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${domain}/#organization`, name: "Glamy", url: domain, email: "contact@glamyai.com", logo: `${domain}/media/brand/glamy-logo-default.png`, sameAs: ["https://www.linkedin.com/company/glamyai/", "https://www.instagram.com/glamy_ai/"] },
      { "@type": "WebSite", "@id": `${domain}/#website`, url: domain, name: "Glamy", publisher: { "@id": `${domain}/#organization` }, inLanguage: ["en", "tr", "it"] },
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: homeMetadata[lang].title, description: homeMetadata[lang].description, inLanguage: lang, isPartOf: { "@id": `${domain}/#website` }, about: { "@id": `${domain}/#software` } },
      { "@type": "SoftwareApplication", "@id": `${domain}/#software`, name: "Glamy", applicationCategory: "BusinessApplication", description: dictionary.what.definition + " " + dictionary.what.explanation, url, provider: { "@id": `${domain}/#organization` } }
    ]
  };
}

export function applyHomeMetadata(lang, dictionary) {
  const { title, description } = homeMetadata[lang];
  document.title = title;
  function meta(attribute, key, value) {
    let el = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!el) { el = document.createElement("meta"); el.setAttribute(attribute, key); document.head.append(el); }
    el.content = value;
  }
  meta("name", "description", description);
  for (const [key, value] of Object.entries({title, description, type: "website", url: `https://glamyai.com${homepagePath(lang)}`, image: "https://glamyai.com/media/film/spa-16x9.webp", locale: {en:"en_US",tr:"tr_TR",it:"it_IT"}[lang]})) meta("property", `og:${key}`, value);
  for (const [key, value] of Object.entries({card:"summary_large_image", title, description, image:"https://glamyai.com/media/film/spa-16x9.webp"})) meta("name", `twitter:${key}`, value);
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.append(canonical); }
  canonical.href = `https://glamyai.com${homepagePath(lang)}`;
  let graph = document.head.querySelector('#home-schema');
  if (!graph) { graph = document.createElement('script'); graph.type = 'application/ld+json'; graph.id = 'home-schema'; document.head.append(graph); }
  graph.textContent = JSON.stringify(homeGraph(lang, dictionary));
}
