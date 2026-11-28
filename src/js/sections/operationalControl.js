export default function operationalControl() {
  return `
      <section class="product-suite" id="way-of-working" aria-labelledby="manager-title">
        <div class="content">
          <div class="product-suite__header">
            <h2 id="manager-title" class="product-suite__title" data-i18n="products.suite.title">Operational Control</h2>
          </div>
          <div class="product-suite__layout">
            <div class="product-suite__media">
              <p class="product-suite__lead" data-i18n="products.suite.lead">As a manager, you can ask your hotel directly.</p>
              <img
                class="product-suite__image"
                src="/media/managers/general-portrait.webp" width="675" height="900" loading="lazy" data-i18n-alt="products.suite.alt"
                alt="A hotel general manager using his phone."
              />
            </div>
            <div class="product-suite__cards">
              ${['general', 'division', 'tech'].map((manager, index) => `
                <article class="manager-message">
                  <div class="manager-message__person">
                    <img src="/media/managers/${manager}-avatar.webp" width="192" height="192" loading="lazy" alt="" />
                    <h3 data-i18n="products.suite.message${index + 1}.role"></h3>
                  </div>
                  <p class="manager-message__bubble" data-i18n="products.suite.message${index + 1}.question"></p>
                </article>
              `).join('')}
              <article class="product-suite__card manager-conclusion">
                <h3 class="product-suite__card-title" data-i18n="products.suite.conclusion_title">Shared knowledge, better decisions.</h3>
                <p class="product-suite__card-desc" data-i18n="products.suite.fourth">Glamy connects what guests have told you, what teams have reported and past decisions across departments and shifts.</p>
              </article>
            </div>
          </div>
        </div>
      </section>
  `;
}
