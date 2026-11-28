export default function howWeWork() {
  return `
    <section id="how-we-work" class="delivery-model" aria-labelledby="how-title">
      <div class="content">
        <h2 id="how-title" data-i18n="how.title">How It Works</h2>
        <h3 class="section-headline" data-i18n="how.headline">Glamy joins your hotel as part of your team, not as another screen to manage.</h3>
        <p class="section-support" data-i18n="how.lead">It works within your existing communication channels and workflows.</p>
        <div class="delivery-layout">
          <div class="delivery-visual">
            <img src="/media/how-it-works.webp" width="1092" height="1440" loading="lazy" data-i18n-alt="how.alt" alt="A housekeeping employee using her phone in a hotel room." />
          </div>
          <div class="delivery-items">
            <div class="delivery-item">
              <h3 data-i18n="how.model1.title">01 — Your guest reaches out</h3>
              <p data-i18n="how.model1.desc">Your guest contacts your hotel through a messaging app they already use.</p>
            </div>
            <div class="delivery-item">
              <h3 data-i18n="how.model2.title">02 — Your team takes action</h3>
              <p data-i18n="how.model2.desc">Glamy routes the request to the appropriate staff group. Your team handles it within its existing workflow.</p>
            </div>
            <div class="delivery-item">
              <h3 data-i18n="how.model3.title">03 — Your hotel learns</h3>
              <p data-i18n="how.model3.desc">As the team handles the request, those conversations become part of your hotel’s shared memory.</p>
            </div>
          </div>
        </div>
        <p class="section-closing" data-i18n="how.closing">Your team’s operational knowledge no longer gets lost in conversations.</p>
      </div>
    </section>
  `;
}
