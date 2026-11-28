export default function hero() {
  return `
    <section id="hero" class="hero" aria-labelledby="hero-title">
      <div class="hero-media" aria-hidden="true" data-hero-media>
        <video
          class="hero-video hero-video-1 is-active"
          autoplay
          muted
          playsinline
          poster="/media/hero-poster.webp"
          preload="auto"
          data-hero-video="middle"
        >
          <source src="/media/hero-1-web.mp4" type="video/mp4" />
        </video>
        <video
          class="hero-video hero-video-2"
          autoplay
          muted
          playsinline
          preload="metadata"
          data-hero-video="a"
        >
          <source src="/media/hero-2-web.mp4" type="video/mp4" />
        </video>
        <video
          class="hero-video hero-video-2"
          autoplay
          muted
          playsinline
          preload="metadata"
          data-hero-video="b"
        >
          <source src="/media/hero-3-web.mp4" type="video/mp4" />
        </video>
        <div class="hero-overlay"></div>
      </div>
      <div class="content hero-content">
        <h1 id="hero-title" class="reveal-title" data-reveal="lines" data-i18n="hero.title">Your hotel’s software doesn’t know how your hotel really works. Your people do.</h1>
        <p class="hero-subtitle" data-i18n="hero.subtitle">Much of this knowledge lives not in your PMS or CRM, but in your team's experience and conversations. Glamy turns it into your hotel's shared memory.</p>
        <div class="hero-ctas reveal-item" data-reveal="item" style="--delay: 660ms;">
          <a class="button" href="#product-film" data-i18n="hero.cta_film">Watch the video</a>
          <a class="button" href="#contact" data-i18n="hero.cta_contact">Request a demo</a>
        </div>
      </div>
    </section>
  `;
}
