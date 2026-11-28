export default function whatWeDo() {
  return `
    <section id="what-we-do" class="capabilities" aria-labelledby="what-title">
      <div class="content">
        <p class="section-eyebrow" data-i18n="what.time">It's 11:40 p.m.</p>
        <h2 class="capabilities-lead" id="what-title" data-i18n="what.title">The guest in Room 412 calls for the third time. The AC still isn't working.</h2>
        <div class="grid-3">
          <div class="cap-card">
            <div class="capability-media">
              <div class="capability-media__image">
                <img src="/media/capabilities/routing.png" alt="" aria-hidden="true" />
              </div>
            </div>
            <h3 class="cap-title" data-i18n="what.cap1.title">What does the system know?</h3>
            <p data-i18n="what.cap1.desc">There's an open maintenance ticket.</p>
          </div>
          <div class="cap-card">
            <div class="capability-media">
              <div class="capability-media__image">
                <img src="/media/capabilities/workflow.png" alt="" aria-hidden="true" />
              </div>
            </div>
            <h3 class="cap-title" data-i18n="what.cap2.title">What does the team know?</h3>
            <p data-i18n="what.cap2.desc">Two repair attempts have failed. The guest’s child is asleep. Only two higher-category rooms are still available.</p>
          </div>
          <div class="cap-card">
            <div class="capability-media">
              <div class="capability-media__image">
                <img src="/media/capabilities/observability.png" alt="" aria-hidden="true" />
              </div>
            </div>
            <h3 class="cap-title" data-i18n="what.cap3.title">How does a team member decide?</h3>
            <p data-i18n="what.cap3.desc">An experienced team member can put these details together and decide what to do.</p>
          </div>
        </div>
        <p class="product-question"><strong data-i18n="what.question">But who actually learns?</strong><span data-i18n="what.question_detail">The employee or the hotel?</span></p>
        <div id="product-film" class="product-film">
          <div class="product-film__player">
            <video id="inline-film-video" playsinline preload="none" poster="/media/film/spa-16x9.webp" data-product-film data-i18n-aria-label="watch.title" aria-label="Your hotel’s living memory."></video>
            <button class="product-film__play" type="button" data-product-film-play data-i18n-aria-label="watch.play" aria-label="Play film" aria-controls="inline-film-video"><span aria-hidden="true">▶</span></button>
          </div>
          <p data-product-film-status role="status"></p>
        </div>
        <div class="product-definition">
          <h3 data-i18n="what.definition">Glamy is your hotel’s operational memory.</h3>
          <p data-i18n="what.explanation">It learns from everyday conversations with guests and between team members. You can access this memory through the messaging apps you already use.</p>
          <p class="section-closing" data-i18n="what.closing">You stay in control of your operations.</p>
        </div>
      </div>
    </section>
  `;
}
