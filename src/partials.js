// ============================================================
// Shared page partials: <head>, header, footer, CTA sections,
// FAQ renderer + JSON-LD schema builders.
// ============================================================
const cfg = require("./site.config");

const esc = (s) => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

// ---------- JSON-LD builders ----------

function orgSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": cfg.domain + "/#organization",
    name: cfg.business.name,
    url: cfg.domain + "/",
    logo: cfg.domain + "/assets/img/logo.svg",
    telephone: cfg.business.phone,
    email: cfg.business.email,
    sameAs: []
  };
}

function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": cfg.domain + "/#localbusiness",
    name: cfg.business.name,
    image: cfg.domain + "/assets/img/og-cover.jpg",
    url: cfg.domain + "/",
    telephone: cfg.business.phone,
    email: cfg.business.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: cfg.business.address.street,
      addressLocality: cfg.business.address.locality,
      addressRegion: "Tamil Nadu",
      postalCode: cfg.business.address.postalCode,
      addressCountry: "IN"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: cfg.business.geo.lat,
      longitude: cfg.business.geo.lng
    },
    openingHours: cfg.business.hours,
    areaServed: cfg.serviceAreas.map((a) => ({ "@type": "Place", name: a })),
    description:
      "Borewell drilling company serving Chennai, the Tambaram–Chengalpattu corridor, Puducherry and Tamil Nadu. Residential, industrial, agricultural and corporate borewell drilling up to 1500 ft."
  };
}

function serviceSchema({ name, description, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: cfg.domain + url,
    provider: { "@id": cfg.domain + "/#localbusiness" },
    areaServed: ["Chennai", "Tambaram", "Chengalpattu", "Tamil Nadu", "Puducherry"],
    serviceType: name
  };
}

function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };
}

function breadcrumbSchema(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: cfg.domain + t.href
    }))
  };
}

function articleSchema({ title, description, url, datePublished }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: cfg.domain + url,
    datePublished,
    dateModified: datePublished,
    author: { "@type": "Organization", name: cfg.business.name },
    publisher: { "@id": cfg.domain + "/#organization" }
  };
}

// ---------- <head> ----------

function head({ title, description, path, schemas = [], ogType = "website" }) {
  const canonical = cfg.domain + path;
  const jsonld = schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n  ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <meta name="robots" content="index, follow">
  <meta name="theme-color" content="#0d1b2a">

  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${esc(cfg.business.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${cfg.domain}/assets/img/og-cover.jpg">
  <meta property="og:locale" content="en_IN">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${cfg.domain}/assets/img/og-cover.jpg">

  <link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/main.css">
  ${jsonld}
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<div class="page-loader" aria-hidden="true"><div class="page-loader__mark">
  <svg viewBox="0 0 48 48" width="44" height="44" fill="none"><path d="M24 4 L24 30" stroke="#c9924a" stroke-width="3" stroke-linecap="round"/><path d="M14 22 L24 34 L34 22" stroke="#c9924a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 40 Q24 46 40 40" stroke="#e8e2d6" stroke-width="3" stroke-linecap="round"/></svg>
  <span>SREE AMMAN BOREWELLS</span></div></div>`;
}

// ---------- Header / nav ----------

function logo() {
  return `<a href="/" class="brand" aria-label="${esc(cfg.business.name)} — Home">
    <span class="brand__mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="38" height="38" fill="none"><path d="M24 4 L24 30" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M14 22 L24 34 L34 22" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 40 Q24 46 40 40" stroke="#c9924a" stroke-width="3.5" stroke-linecap="round"/></svg>
    </span>
    <span class="brand__text"><strong>SREE AMMAN</strong><em>BOREWELLS</em></span>
  </a>`;
}

function header(activePath = "/") {
  const items = cfg.nav.map((item) => {
    const isActive =
      item.href === "/"
        ? activePath === "/"
        : activePath.startsWith(item.href);
    if (item.children) {
      const links = item.children
        .map((c) => `<li><a href="${c.href}"${activePath === c.href ? ' aria-current="page"' : ""}>${esc(c.label)}</a></li>`)
        .join("");
      return `<li class="nav__item nav__item--dropdown${isActive ? " is-active" : ""}">
        <a href="${item.href}">${esc(item.label)}<svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1 3l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>
        <ul class="nav__dropdown">${links}</ul>
      </li>`;
    }
    return `<li class="nav__item${isActive ? " is-active" : ""}"><a href="${item.href}"${isActive ? ' aria-current="page"' : ""}>${esc(item.label)}</a></li>`;
  }).join("");

  return `
<header class="site-header" id="siteHeader">
  <div class="site-header__top">
    <div class="container site-header__top-inner">
      <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="2"/></svg> Tambaram · Chennai · Serving all of Tamil Nadu &amp; Puducherry</span>
      <span class="site-header__top-links">
        <a href="mailto:${cfg.business.email}">${cfg.business.email}</a>
        <a href="tel:${cfg.business.phoneHref}">${cfg.business.phone}</a>
      </span>
    </div>
  </div>
  <div class="site-header__main">
    <div class="container site-header__inner">
      ${logo()}
      <nav class="nav" id="siteNav" aria-label="Primary">
        <ul class="nav__list">${items}</ul>
      </nav>
      <div class="site-header__actions">
        <a class="btn btn--ghost btn--sm" href="tel:${cfg.business.phoneHref}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
          Call Now</a>
        <a class="btn btn--primary btn--sm" href="/contact/">Request a Quote</a>
        <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false" aria-controls="siteNav"><span></span><span></span><span></span></button>
      </div>
    </div>
  </div>
</header>
<main id="main">`;
}

// ---------- Reusable sections ----------

function faqBlock(faqs, heading = "Frequently Asked Questions", kicker = "FAQ") {
  const items = faqs.map((f, i) => `
    <div class="faq__item" data-reveal>
      <button class="faq__q" aria-expanded="${i === 0 ? "true" : "false"}">
        <span>${esc(f.q)}</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M7 1v12M1 7h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <div class="faq__a"${i === 0 ? "" : " hidden"}><p>${f.a}</p></div>
    </div>`).join("");
  return `
<section class="section faq-section">
  <div class="container container--narrow">
    <div class="section-head" data-reveal>
      <span class="kicker">${esc(kicker)}</span>
      <h2>${esc(heading)}</h2>
    </div>
    <div class="faq">${items}</div>
  </div>
</section>`;
}

function quickAnswer(question, answer) {
  return `
<div class="quick-answer" data-reveal>
  <span class="quick-answer__badge">Quick Answer</span>
  <h3>${esc(question)}</h3>
  <p>${answer}</p>
</div>`;
}

function ctaBand({
  title = "Need a Borewell? Get a Free Site Assessment.",
  sub = "Speak directly with our drilling team. We inspect your site, recommend the right depth and rig, and give you a transparent quote — no obligations.",
  formHint = false
} = {}) {
  return `
<section class="cta-band" data-reveal>
  <div class="cta-band__pattern" aria-hidden="true"></div>
  <div class="container cta-band__inner">
    <div class="cta-band__text">
      <h2>${esc(title)}</h2>
      <p>${esc(sub)}</p>
    </div>
    <div class="cta-band__actions">
      <a class="btn btn--gold btn--lg" href="/contact/">Request a Quote</a>
      <a class="btn btn--outline-light btn--lg" href="tel:${cfg.business.phoneHref}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
        ${cfg.business.phone}</a>
      <a class="btn btn--whatsapp btn--lg" href="https://wa.me/${cfg.business.whatsapp}?text=Hi%20Sree%20Amman%20Borewells%2C%20I%20need%20a%20borewell%20quote." target="_blank" rel="noopener">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.1c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>
        WhatsApp Us</a>
    </div>
    ${formHint ? `<p class="cta-band__hint">Prefer email? Write to <a href="mailto:${cfg.business.email}">${cfg.business.email}</a> — corporate enquiries answered within one business day.</p>` : ""}
  </div>
</section>`;
}

function imagePlaceholder(label, need, ratio = "16x9", cls = "") {
  return `<figure class="img-ph img-ph--${ratio} ${cls}" role="img" aria-label="${esc(label)}">
    <div class="img-ph__frame">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="9" r="2" stroke="currentColor" stroke-width="1.5"/><path d="M4 17l5-5 4 4 3-3 4 4" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
      <strong>${esc(label)}</strong>
      <span>Photo needed: ${esc(need)}</span>
    </div>
  </figure>`;
}

function breadcrumbs(trail) {
  const items = trail.map((t, i) =>
    i === trail.length - 1
      ? `<li aria-current="page">${esc(t.name)}</li>`
      : `<li><a href="${t.href}">${esc(t.name)}</a></li>`
  ).join('<li class="crumb-sep" aria-hidden="true">/</li>');
  return `<nav class="breadcrumbs" aria-label="Breadcrumb"><div class="container"><ol>${items}</ol></div></nav>`;
}

function pageHero({ kicker, title, sub, trail }) {
  return `
<section class="page-hero">
  <div class="page-hero__bg" aria-hidden="true"></div>
  <div class="container">
    ${trail ? `<ol class="page-hero__trail">${trail.map((t, i) => i === trail.length - 1 ? `<li aria-current="page">${esc(t.name)}</li>` : `<li><a href="${t.href}">${esc(t.name)}</a></li>`).join("")}</ol>` : ""}
    <span class="kicker kicker--light" data-reveal>${esc(kicker)}</span>
    <h1 data-reveal>${esc(title)}</h1>
    ${sub ? `<p class="page-hero__sub" data-reveal>${sub}</p>` : ""}
  </div>
</section>`;
}

// ---------- Footer ----------

function footer() {
  const serviceLinks = cfg.nav.find((n) => n.label === "Services").children
    .map((c) => `<li><a href="${c.href}">${esc(c.label)}</a></li>`).join("");
  const locationLinks = cfg.nav.find((n) => n.label === "Locations").children
    .map((c) => `<li><a href="${c.href}">Borewell in ${esc(c.label)}</a></li>`).join("");
  return `</main>
<footer class="site-footer">
  <div class="container">
    <div class="site-footer__grid">
      <div class="site-footer__brand">
        ${logo()}
        <p>Professional borewell drilling for homes, industries, builders and institutions. Six rigs, experienced crews and a track record across the Tambaram–Chengalpattu corridor, Chennai, Puducherry and Tamil Nadu.</p>
        <div class="site-footer__contact">
          <a href="tel:${cfg.business.phoneHref}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.8"/></svg> ${cfg.business.phone}</a>
          <a href="mailto:${cfg.business.email}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M3 7l9 6 9-6" stroke="currentColor" stroke-width="1.8"/></svg> ${cfg.business.email}</a>
          <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.8"/></svg> ${cfg.business.address.street}, ${cfg.business.address.locality}, ${cfg.business.address.region}</span>
        </div>
        <div class="site-footer__gbp">
          <a class="btn btn--outline-light btn--sm" href="#" rel="noopener">View Us on Google <span class="ph-tag">placeholder link</span></a>
          <a class="btn btn--outline-light btn--sm" href="#" rel="noopener">★ Leave a Review <span class="ph-tag">placeholder link</span></a>
        </div>
      </div>
      <div>
        <h3>Services</h3>
        <ul class="site-footer__links">${serviceLinks}</ul>
      </div>
      <div>
        <h3>Locations</h3>
        <ul class="site-footer__links">${locationLinks}</ul>
      </div>
      <div>
        <h3>Company</h3>
        <ul class="site-footer__links">
          <li><a href="/about/">About Us</a></li>
          <li><a href="/corporate/">Corporate Solutions</a></li>
          <li><a href="/projects/">Projects &amp; Case Studies</a></li>
          <li><a href="/machinery/">Machinery &amp; Rigs</a></li>
          <li><a href="/industries/">Industries We Serve</a></li>
          <li><a href="/gallery/">Gallery</a></li>
          <li><a href="/blog/">Knowledge Center</a></li>
          <li><a href="/contact/">Contact / Request Quote</a></li>
        </ul>
        <h3 class="site-footer__h-gap">Business Hours</h3>
        <p class="site-footer__hours">Monday – Sunday<br>7:00 AM – 8:00 PM<br><span>Emergency drilling support available</span></p>
      </div>
    </div>
    <div class="site-footer__bottom">
      <p>© <span id="year">2026</span> ${esc(cfg.business.name)}. All rights reserved. GSTIN: ${cfg.business.gst}</p>
      <p>Borewell Drilling · Chennai · Tambaram · Chengalpattu · OMR · ECR · Tamil Nadu · Puducherry</p>
    </div>
  </div>
</footer>

<div class="sticky-cta" aria-label="Quick contact">
  <a href="tel:${cfg.business.phoneHref}" class="sticky-cta__btn sticky-cta__btn--call">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.8"/></svg>
    Call Now</a>
  <a href="https://wa.me/${cfg.business.whatsapp}?text=Hi%20Sree%20Amman%20Borewells%2C%20I%20need%20a%20borewell%20quote." target="_blank" rel="noopener" class="sticky-cta__btn sticky-cta__btn--wa">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.1c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>
    WhatsApp</a>
</div>

<a href="https://wa.me/${cfg.business.whatsapp}?text=Hi%20Sree%20Amman%20Borewells%2C%20I%20need%20a%20borewell%20quote." target="_blank" rel="noopener" class="wa-float" aria-label="Chat on WhatsApp">
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.1c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>
</a>

<script src="/assets/js/main.js" defer></script>
</body>
</html>`;
}

module.exports = {
  esc, head, header, footer, faqBlock, quickAnswer, ctaBand,
  imagePlaceholder, breadcrumbs, pageHero,
  orgSchema, localBusinessSchema, serviceSchema, faqSchema,
  breadcrumbSchema, articleSchema
};
