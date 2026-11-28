export default function products() {
  const techStackItems = [
    { slug: "pms", icon: "crm", labelKey: "products.techstack.items.pms", fallback: "PMS" },
    { slug: "crm", icon: "crm", labelKey: "products.techstack.items.crm", fallback: "CRM" },
    { slug: "erp", icon: "erp", labelKey: "products.techstack.items.erp", fallback: "ERP" },
    { slug: "messaging", icon: "chat", labelKey: "products.techstack.items.messaging", fallback: "Messaging Channels" },
    { slug: "documents", icon: "docs", labelKey: "products.techstack.items.documents", fallback: "Documents" },
    { slug: "spreadsheets", icon: "sheet", labelKey: "products.techstack.items.spreadsheets", fallback: "Spreadsheets" },
    { slug: "apis", icon: "api", labelKey: "products.techstack.items.apis", fallback: "APIs" }
  ];

  const renderTechIcon = (icon) => {
    const common = `class="products-techstack__img" viewBox="0 0 24 24" aria-hidden="true" role="img"`;
    if (icon === "crm") return `<svg ${common}><rect x="3.5" y="4" width="17" height="16" rx="4" fill="#E8F2FF"/><rect x="6.5" y="7.5" width="11" height="9" rx="2" fill="none" stroke="#2D6CDF" stroke-width="1.6"/><path d="M8.5 10.5h7M8.5 13.5h4.5" fill="none" stroke="#2D6CDF" stroke-width="1.6" stroke-linecap="round"/></svg>`;
    if (icon === "erp") return `<svg ${common}><rect x="3.5" y="4" width="17" height="16" rx="4" fill="#E8F8F4"/><rect x="6.5" y="7" width="11" height="10" rx="2" fill="none" stroke="#1F8F74" stroke-width="1.6"/><path d="M6.5 11h11M10.2 7v10M13.8 7v10" fill="none" stroke="#1F8F74" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    if (icon === "ticket") return `<svg ${common}><rect x="3.5" y="4" width="17" height="16" rx="4" fill="#FFF3E9"/><path d="M6.5 9a2 2 0 0 0 0 4v1.8a1.7 1.7 0 0 0 1.7 1.7h7.6a1.7 1.7 0 0 0 1.7-1.7V13a2 2 0 0 0 0-4V7.2a1.7 1.7 0 0 0-1.7-1.7H8.2a1.7 1.7 0 0 0-1.7 1.7V9Z" fill="none" stroke="#C96B2C" stroke-width="1.4"/><path d="M12 7v9" fill="none" stroke="#C96B2C" stroke-width="1.4" stroke-dasharray="2 2"/></svg>`;
    if (icon === "chat") return `<svg ${common}><rect x="3.5" y="4" width="17" height="16" rx="4" fill="#F1EEFF"/><path d="M7.2 8h9.6a1.8 1.8 0 0 1 1.8 1.8v3.7a1.8 1.8 0 0 1-1.8 1.8h-4.7l-2.5 2.2v-2.2H7.2a1.8 1.8 0 0 1-1.8-1.8V9.8A1.8 1.8 0 0 1 7.2 8Z" fill="none" stroke="#6B4FD6" stroke-width="1.5"/><path d="M8.8 10.8h6.4M8.8 13h4.2" fill="none" stroke="#6B4FD6" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    if (icon === "docs") return `<svg ${common}><rect x="3.5" y="4" width="17" height="16" rx="4" fill="#EAF4FF"/><path d="M8 6.5h6l2.5 2.5V17a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 17V8A1.5 1.5 0 0 1 8 6.5Z" fill="#FFFFFF" stroke="#2A78B8" stroke-width="1.3"/><path d="M14 6.5V9h2.5M9 11.2h5.8M9 13.6h5.8" fill="none" stroke="#2A78B8" stroke-width="1.3" stroke-linecap="round"/></svg>`;
    if (icon === "sheet") return `<svg ${common}><rect x="3.5" y="4" width="17" height="16" rx="4" fill="#ECF9EE"/><rect x="6.5" y="6.8" width="11" height="10.4" rx="1.6" fill="#FFFFFF" stroke="#2F9A52" stroke-width="1.3"/><path d="M6.5 10.3h11M6.5 13.6h11M10.2 6.8v10.4M13.8 6.8v10.4" fill="none" stroke="#2F9A52" stroke-width="1.2"/></svg>`;
    return `<svg ${common}><rect x="3.5" y="4" width="17" height="16" rx="4" fill="#EAF7F8"/><rect x="6.2" y="8" width="11.6" height="7.8" rx="2" fill="none" stroke="#2B9A95" stroke-width="1.4"/><path d="M8.6 10.6h2.8M12.8 10.6h2.8M8.6 13.3h7" fill="none" stroke="#2B9A95" stroke-width="1.3" stroke-linecap="round"/></svg>`;
  };

  return `
    <section id="shared-memory" class="products" aria-labelledby="products-hero-title">
      <div class="products-hero" aria-labelledby="products-hero-title">
        <div class="products-hero__bg" data-ecom-hero>
          <img src="/media/products/hero-use-cases.png" alt="" aria-hidden="true" loading="lazy" decoding="async" data-ecom-hero-img />
        </div>
        <div class="products-hero__overlay"></div>
        <div class="products-hero__inner">
          <div class="content">
            <div class="products-hero__content">
              <h2 id="products-hero-title" class="products-hero__title" data-i18n="products.title">Shifts change. People change. But your hotel remembers what it has learned.</h2>
              <p class="products-hero__subline" data-i18n="products.subline">Your team’s experience and daily decisions become part of your hotel’s shared memory.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="products" aria-labelledby="getting-started-title">
      <div class="products-techstack">
        <div class="content">
          <div class="products-techstack__header">
            <span id="products-title" aria-hidden="true"></span>
            <h2 id="getting-started-title" class="products-techstack__headline" data-i18n="products.techstack.headline">You can start using Glamy without integrating it with your existing systems.</h2>
          </div>
          <div class="products-techstack__scroller" hidden inert>
            <div class="products-techstack__row" aria-label="Tech stack" tabindex="0">
              ${techStackItems.map((item) => `
                <div class="products-techstack__item" data-techstack="${item.slug}">
                  ${renderTechIcon(item.icon)}
                  <div class="products-techstack__label" data-i18n="${item.labelKey}">${item.fallback}</div>
                </div>
              `).join("")}
            </div>
            <div class="products-techstack__controls" aria-hidden="true">
              <button class="products-techstack__control products-techstack__control--prev" type="button" data-techstack-scroll="prev" aria-label="Scroll tech stack left">
                <span aria-hidden="true">←</span>
              </button>
              <button class="products-techstack__control products-techstack__control--next" type="button" data-techstack-scroll="next" aria-label="Scroll tech stack right">
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
          <p hidden class="products-trademark" data-i18n="products.trademark"></p>
        </div>
      </div>
      <div class="products-domains">
        <div class="content">
          <div class="products-domains__list">
            <article class="products-domain">
              <h3 class="products-domain__title" data-i18n="products.domains.platform.title">Your existing systems</h3>
              <p class="products-domain__desc" data-i18n="products.domains.platform.desc">You don’t need to replace your software. We plan any necessary integrations around your needs.</p>
              <div class="products-domain__logos">
                <span class="products-domain__logo" data-i18n="products.domains.platform.tags.one">existing infrastructure</span>
                <span class="products-domain__logo" data-i18n="products.domains.platform.tags.two">optional integrations</span>
                <span class="products-domain__logo" data-i18n="products.domains.platform.tags.three">flexible start</span>
              </div>
            </article>
            <article class="products-domain">
              <h3 class="products-domain__title" data-i18n="products.domains.client.title">Your existing teams</h3>
              <p class="products-domain__desc" data-i18n="products.domains.client.desc">Your team doesn’t need to learn a new app. Glamy works within your existing communication channels.</p>
              <div class="products-domain__logos">
                <span class="products-domain__logo" data-i18n="products.domains.client.tags.one">familiar channels</span>
                <span class="products-domain__logo" data-i18n="products.domains.client.tags.two">existing teams</span>
                <span class="products-domain__logo" data-i18n="products.domains.client.tags.three">easy adoption</span>
              </div>
            </article>
            <article class="products-domain">
              <h3 class="products-domain__title" data-i18n="products.domains.infrastructure.title">Tailored to your hotel</h3>
              <p class="products-domain__desc" data-i18n="products.domains.infrastructure.desc">Based on your hotel’s size, we define which teams to involve and where to start.</p>
              <div class="products-domain__logos">
                <span class="products-domain__logo" data-i18n="products.domains.infrastructure.tags.one">hotel-specific</span>
                <span class="products-domain__logo" data-i18n="products.domains.infrastructure.tags.two">authorized teams</span>
                <span class="products-domain__logo" data-i18n="products.domains.infrastructure.tags.three">phased rollout</span>
              </div>
            </article>
            <article class="products-domain">
              <h3 class="products-domain__title" data-i18n="products.domains.observability.title">Flexible pricing</h3>
              <p class="products-domain__desc" data-i18n="products.domains.observability.desc">A one-time setup fee and a monthly subscription based on your hotel's capacity. AI usage is billed separately.</p>
              <div class="products-domain__logos">
                <span class="products-domain__logo" data-i18n="products.domains.observability.tags.one">one-time setup</span>
                <span class="products-domain__logo" data-i18n="products.domains.observability.tags.two">monthly subscription</span>
                <span class="products-domain__logo" data-i18n="products.domains.observability.tags.three">usage-based fees</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
}
