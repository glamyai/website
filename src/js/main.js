import "../styles/hero.css";
import { applyTranslations, detectLanguage, dictionaries } from "./i18n.js";
import { filmWatchPath } from "./filmSources.js";
import { initWatch } from "./watch.js";
import { CONTACT_EMAIL, CAREERS_EMAIL } from "./config.js";
import { applyPrivacyMetadata, renderPrivacyPage } from "./privacy.js";
import homepage from "./sections/homepage.js";
import { applyHomeMetadata, homepagePath } from "./homeMetadata.js";
import { initInlineFilm } from "./inlineFilm.js";
import {
  getLanguageFromPath,
  getPrivacyPath,
  getResearchPath,
  getResearchSlugFromPath,
  isPrivacyPath,
  supportedLanguages
} from "./routes.js";

import footer from "./sections/footer.js";

const main = document.getElementById("main");
const navToggle = document.querySelector(".nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const isWatchPage = main.hasAttribute("data-watch-page");
const isPrivacyPage = isPrivacyPath();
const activeResearchSlug = main.dataset.researchSlug || getResearchSlugFromPath();
const isResearchPage = Boolean(activeResearchSlug);
const isDocumentPage = isPrivacyPage || isResearchPage;
const updateWatch = isWatchPage ? initWatch(main) : null;
let activeLang = isResearchPage && !getLanguageFromPath() ? "en" : detectLanguage();

if (isWatchPage) {
  const requestedLang = new URLSearchParams(window.location.search).get("lang");
  if (supportedLanguages.includes(requestedLang)) activeLang = requestedLang;
}

if (isPrivacyPage) {
  main.replaceChildren(renderPrivacyPage(activeLang));
  applyPrivacyMetadata(activeLang);
} else if (isResearchPage) {
  if (!main.hasAttribute("data-research-access")) {
    import("./research.js").then(({ renderResearchPage, applyResearchMetadata }) => {
      main.replaceChildren(renderResearchPage(activeResearchSlug, activeLang));
      applyResearchMetadata(activeResearchSlug, activeLang, main.dataset.researchBase);
    });
  }
} else if (!isWatchPage) {
  if (!main.hasAttribute("data-prerendered")) main.innerHTML = homepage();
}

if (!document.querySelector("footer")) document.body.insertAdjacentHTML("beforeend", footer());
const updateInlineFilm = initInlineFilm();
const isHomePage = !isDocumentPage && !isWatchPage;
if (isHomePage && mobileMenu) mobileMenu.inert = true;

function updatePrivacyLinks(lang) {
  document.querySelectorAll("[data-privacy-link]").forEach((link) => {
    link.setAttribute("href", getPrivacyPath(lang));
  });
}

function updateHeaderLinksForPage() {
  if (!isDocumentPage && !isWatchPage) return;
  document.querySelectorAll("header a[href^=\"#\"]").forEach((link) => {
    const hash = link.getAttribute("href");
    link.setAttribute("href", `/${hash}`);
  });
}

const emailEl = document.querySelector("[data-contact-email]");
if (emailEl) {
  emailEl.textContent = CONTACT_EMAIL;
  emailEl.setAttribute("href", `mailto:${CONTACT_EMAIL}`);
}

applyTranslations(activeLang);
updatePrivacyLinks(activeLang);
updateHeaderLinksForPage();
updateWatch?.(activeLang);
if (isHomePage) { applyHomeMetadata(activeLang, dictionaries[activeLang]); updateInlineFilm(activeLang); }

function updateTrustMarkets() {
  const listEl = document.querySelector("[data-trust-markets]");
  if (!listEl) return;
  const locale = document.documentElement.lang || navigator.language || "en";
  const names = new Intl.DisplayNames([locale], { type: "region" });
  const codes = ["TR", "IT", "DE", "US", "MT"];
  const isTr = locale.toLowerCase().startsWith("tr");
  const labels = codes.map((code) => {
    if (code === "TR") return isTr ? "Türkiye" : (names.of(code) || code);
    return names.of(code) || code;
  });
  listEl.innerHTML = labels.map((label) => `<span>${label}</span>`).join("");
}

updateTrustMarkets();

function closeMobileMenu() {
  if (!mobileMenu || !navToggle) return;
  mobileMenu.classList.remove("is-open");
  mobileMenu.setAttribute("aria-hidden", "true");
  if (isHomePage) mobileMenu.inert = true;
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}

function openMobileMenu() {
  if (!mobileMenu || !navToggle) return;
  mobileMenu.classList.add("is-open");
  mobileMenu.setAttribute("aria-hidden", "false");
  if (isHomePage) mobileMenu.inert = false;
  navToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("no-scroll");
}

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    if (mobileMenu.classList.contains("is-open")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileMenu.addEventListener("click", (event) => {
    const panel = mobileMenu.querySelector(".mobile-menu__panel");
    if (panel && !panel.contains(event.target)) {
      closeMobileMenu();
    }
  });

  const handleOutsideClick = (event) => {
    if (!mobileMenu.classList.contains("is-open")) return;
    const panel = mobileMenu.querySelector(".mobile-menu__panel");
    if (panel && !panel.contains(event.target) && !navToggle.contains(event.target)) {
      closeMobileMenu();
    }
  };
  document.addEventListener("click", handleOutsideClick, true);

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileMenu();
  });
}

function applyHeroTitleLines() {
  const titleEl = document.querySelector("[data-reveal=\"lines\"]");
  if (!titleEl) return;
  const text = titleEl.textContent.trim();
  if (!text) return;

  // A single reveal block lets the browser compose natural lines in every language.
  // The previous fixed word-count split created forced breaks (including an isolated “non”).
  const span = document.createElement("span");
  span.className = "reveal-line";
  span.setAttribute("data-reveal", "line");
  span.style.setProperty("--delay", "0ms");
  span.style.setProperty("--steps", Math.min(26, Math.max(12, Math.round(text.length / 2))));
  span.textContent = text;
  titleEl.replaceChildren(span);
}

applyHeroTitleLines();

document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.getAttribute("data-lang");
    if (isPrivacyPage) {
      window.location.href = getPrivacyPath(lang);
      return;
    }
    if (isResearchPage) {
      window.location.href = getResearchPath(lang, activeResearchSlug, main.dataset.researchBase);
      return;
    }
    activeLang = lang;
    applyTranslations(lang);
    updatePrivacyLinks(lang);
    if (isWatchPage) {
      updateWatch(lang);
      history.replaceState(null, "", filmWatchPath(lang));
      closeMobileMenu();
      return;
    }
    applyHomeMetadata(lang, dictionaries[lang]);
    updateInlineFilm(lang);
    history.replaceState(null, "", homepagePath(lang) + window.location.hash);
    closeMobileMenu();
    updateTrustMarkets();
    applyHeroTitleLines();
    replaySubtitleReveal();
    replayCtaReveal();
  });
});

function wireMailtoForm(form, recipient, label) {
  const statusEl = form.querySelector("[data-form-status]");
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.querySelector("[name=\"name\"]")?.value?.trim() || "";
    const email = form.querySelector("[name=\"email\"]")?.value?.trim() || "";
    const message = form.querySelector("[name=\"message\"]")?.value?.trim() || "";
    const cv = form.querySelector("[name=\"cv\"]")?.value?.trim() || "";

    const subject = `${label} — ${name || "No name"}`;
    const bodyLines = [
      `Name: ${name || "-"}`,
      `Email: ${email || "-"}`,
      `Message: ${message || "-"}`,
    ];
    if (cv) bodyLines.push(`CV: ${cv}`);

    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    window.location.href = mailto;

    form.reset();
    if (statusEl) {
      statusEl.textContent = "Thanks. Your email client should open shortly.";
    }
  });
}

const contactForm = document.querySelector("[data-form=\"contact\"]");
if (contactForm) wireMailtoForm(contactForm, CONTACT_EMAIL, "Contact");

const careersForm = document.querySelector("[data-form=\"careers\"]");
if (careersForm) wireMailtoForm(careersForm, CAREERS_EMAIL, "Careers");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroA = document.querySelector("[data-hero-video=\"a\"]");
const heroB = document.querySelector("[data-hero-video=\"b\"]");
const heroVideos = Array.from(document.querySelectorAll("[data-hero-video]"));
const heroSequence = [heroVideos[0], heroA, heroB];
const heroFadeDuration = 1500;
const heroSection = document.querySelector(".hero");
const header = document.querySelector("header");
const ecomHero = document.querySelector(".products-hero");
const ecomHeroImg = document.querySelector("[data-ecom-hero-img]");
const techStackRow = document.querySelector(".products-techstack__row");
const techStackControls = document.querySelectorAll("[data-techstack-scroll]");

function safePlay(video) {
  if (!video) return;
  const res = video.play();
  if (res && typeof res.catch === "function") {
    res.catch(() => {});
  }
}

function setActiveVideo(next, current) {
  if (current) current.classList.remove("is-active");
  if (next) next.classList.add("is-active");
}

let activeVideo = heroSequence[0];
let activeVideoIndex = 0;
let nextVideo = heroSequence[1];
let switchTimeout = null;
let switching = false;
let onTimeUpdate = null;

function prepareHeroVideo(video) {
  const source = video?.querySelector("source[data-src]");
  if (!source) return;
  source.src = source.dataset.src;
  source.removeAttribute("data-src");
  video.preload = "auto";
  video.load();
}

function scheduleSwitch(video) {
  if (!video) return;
  if (switchTimeout) clearTimeout(switchTimeout);
  if (onTimeUpdate) video.removeEventListener("timeupdate", onTimeUpdate);

  const fadeDuration = heroFadeDuration;
  const safetyMargin = 200;
  const preloadLead = 3000;
  onTimeUpdate = () => {
    if (!video.duration || switching) return;
    const remainingMs = (video.duration - video.currentTime) * 1000;
    if (remainingMs <= fadeDuration + safetyMargin + preloadLead) {
      prepareHeroVideo(nextVideo);
    }
    if (remainingMs <= fadeDuration + safetyMargin) {
      video.removeEventListener("timeupdate", onTimeUpdate);
      switchVideos();
    }
  };
  video.addEventListener("timeupdate", onTimeUpdate);
  onTimeUpdate();
}

function switchVideos() {
  if (!activeVideo || !nextVideo || switching || document.hidden) return;
  prepareHeroVideo(nextVideo);
  if (nextVideo.readyState < 3) {
    nextVideo.addEventListener("canplay", switchVideos, { once: true });
    return;
  }
  switching = true;

  nextVideo.currentTime = 0;
  safePlay(nextVideo);
  setActiveVideo(nextVideo, activeVideo);

  const previous = activeVideo;
  activeVideo = nextVideo;
  activeVideoIndex = (activeVideoIndex + 1) % heroSequence.length;
  nextVideo = heroSequence[(activeVideoIndex + 1) % heroSequence.length];

  window.setTimeout(() => {
    if (previous) previous.pause();
    switching = false;
    scheduleSwitch(activeVideo);
  }, heroFadeDuration);
}

function initHeroVideoLoop() {
  if (!heroA || !heroB || prefersReducedMotion) return;
  heroVideos.forEach((video) => {
    video.loop = false;
  });

  activeVideo = heroSequence[0];
  activeVideoIndex = 0;
  nextVideo = heroSequence[1];

  activeVideo.currentTime = 0;
  safePlay(activeVideo);

  const onLoaded = () => scheduleSwitch(activeVideo);
  if (activeVideo.readyState >= 1) {
    onLoaded();
  } else {
    activeVideo.addEventListener("loadedmetadata", onLoaded, { once: true });
  }
}

document.addEventListener("visibilitychange", () => {
  if (!heroA || !heroB || prefersReducedMotion) return;
  if (document.hidden) {
    heroVideos.forEach((video) => video.pause());
    if (switchTimeout) clearTimeout(switchTimeout);
  } else {
    safePlay(activeVideo);
    scheduleSwitch(activeVideo);
  }
});

initHeroVideoLoop();

if (heroSection && !prefersReducedMotion) {
  requestAnimationFrame(() => {
    heroSection.classList.add("hero--ready");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const subtitle = heroSection.querySelector(".hero-subtitle");
        if (subtitle) subtitle.classList.add("is-in");
        const ctas = heroSection.querySelector(".hero-ctas");
        if (ctas) ctas.classList.add("is-in");
      });
    });
  });
}

function initEcomHeroDrift() {
  if (!ecomHero || !ecomHeroImg || prefersReducedMotion) return;
  let ticking = false;

  const update = () => {
    const rect = ecomHero.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.bottom <= 0 || rect.top >= vh) return;
    const progress = (vh - rect.top) / (vh + rect.height);
    const clamped = Math.max(0, Math.min(1, progress));
    const drift = (clamped - 0.5) * 44;
    ecomHero.style.setProperty("--ecom-drift", `${drift.toFixed(2)}px`);
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

initEcomHeroDrift();

function updateTechStackControls() {
  if (!techStackRow || techStackControls.length === 0) return;
  const maxScroll = techStackRow.scrollWidth - techStackRow.clientWidth;
  if (maxScroll <= 0) {
    techStackControls.forEach((btn) => {
      btn.classList.remove("is-available");
    });
    return;
  }
  const scrollLeft = Math.min(maxScroll, Math.max(0, techStackRow.scrollLeft));
  const atStart = scrollLeft <= 2;
  const atEnd = scrollLeft >= maxScroll - 2;
  techStackControls.forEach((btn) => {
    const dir = btn.getAttribute("data-techstack-scroll");
    const shouldShow = dir === "prev" ? !atStart : !atEnd;
    btn.classList.toggle("is-available", shouldShow);
  });
}

function initTechStackControls() {
  if (!techStackRow || techStackControls.length === 0) return;

  const scrollByViewport = (direction) => {
    const maxScroll = techStackRow.scrollWidth - techStackRow.clientWidth;
    const delta = Math.max(0, techStackRow.clientWidth - 48);
    const target = direction === "next"
      ? Math.min(maxScroll, techStackRow.scrollLeft + delta)
      : Math.max(0, techStackRow.scrollLeft - delta);
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduce) {
      techStackRow.scrollLeft = target;
    } else {
      techStackRow.scrollTo({ left: target, behavior: "smooth" });
    }
    if (target === maxScroll) {
      window.setTimeout(() => {
        techStackRow.scrollLeft = maxScroll;
      }, prefersReduce ? 0 : 240);
    }
  };

  techStackControls.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!btn.classList.contains("is-available")) return;
      const dir = btn.getAttribute("data-techstack-scroll");
      scrollByViewport(dir);
    });
  });

  techStackRow.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByViewport("next");
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByViewport("prev");
    }
  });

  const scheduleUpdate = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(updateTechStackControls);
    });
  };

  scheduleUpdate();
  techStackRow.addEventListener("scroll", updateTechStackControls, { passive: true });
  window.addEventListener("resize", scheduleUpdate);

  techStackRow.querySelectorAll("img").forEach((img) => {
    img.addEventListener("load", scheduleUpdate, { once: true });
    img.addEventListener("error", scheduleUpdate, { once: true });
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleUpdate).catch(() => {});
  }
}

initTechStackControls();

function replaySubtitleReveal() {
  if (prefersReducedMotion || !heroSection) return;
  const subtitle = heroSection.querySelector(".hero-subtitle");
  if (!subtitle) return;
  subtitle.classList.remove("is-in");
  void subtitle.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      subtitle.classList.add("is-in");
    });
  });
}

function replayCtaReveal() {
  if (prefersReducedMotion || !heroSection) return;
  const ctas = heroSection.querySelector(".hero-ctas");
  if (!ctas) return;
  ctas.classList.remove("is-in");
  void ctas.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ctas.classList.add("is-in");
    });
  });
}

function updateHeaderState() {
  if (!header) return;
  if (window.scrollY > 4) {
    header.classList.add("header--scrolled");
  } else {
    header.classList.remove("header--scrolled");
  }
}

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });
