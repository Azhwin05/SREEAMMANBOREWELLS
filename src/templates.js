// ============================================================
// Page templates: service pages, location pages, blog posts,
// and the index/listing pages for each collection.
// ============================================================
const cfg = require("./site.config");
const P = require("./partials");
const icons = require("./icons");
const services = require("./data/services");
const locations = require("./data/locations");
const blog = require("./data/blog");
const { projects, testimonials } = require("./data/projects");
const machines = require("./data/machines");

const arrow = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// ---------- Service page ----------

function renderService(s) {
  const path = `/services/${s.slug}/`;
  const trail = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services/" },
    { name: s.name, href: path }
  ];
  const relatedCards = s.related.map((slug) => {
    const r = services.find((x) => x.slug === slug);
    if (!r) return "";
    return `<article class="card">
      <div class="card__icon">${icons[r.icon] || icons.drill}</div>
      <h3><a href="/services/${r.slug}/">${r.name}</a></h3>
      <p>${r.short}</p>
      <a class="card__link" href="/services/${r.slug}/">Explore ${arrow}</a>
    </article>`;
  }).join("");

  let html = P.head({
    title: s.seoTitle,
    description: s.seoDescription,
    path,
    schemas: [
      P.serviceSchema({ name: s.name, description: s.seoDescription, url: path }),
      P.faqSchema(s.faqs),
      P.breadcrumbSchema(trail)
    ]
  });
  html += P.header(path);
  html += P.pageHero({ kicker: "Our Services", title: s.h1, sub: s.short, trail });

  html += `
<section class="section">
  <div class="container split">
    <div data-reveal="left">
      <p class="lead">${s.intro}</p>
      ${P.quickAnswer(s.quickAnswer.q, s.quickAnswer.a)}
    </div>
    <div data-reveal="right">
      ${P.imagePlaceholder(s.name, "Close-up of this service in action — drilling pipe / compressor / water flow / crew at work", "4x3", "parallax")}
      <div class="card" style="margin-top:20px">
        <h3>Who Needs This Service</h3>
        <ul class="checklist" style="margin-bottom:0">
          ${s.whoNeeds.map((w) => `<li><span class="tick">✓</span><span>${w}</span></li>`).join("")}
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="container container--narrow">
    <div class="section-head" data-reveal>
      <span class="kicker">How It Works</span>
      <h2>Our ${s.name} Process</h2>
    </div>
    <ol class="steps stagger">
      ${s.process.map((st) => `<li><strong>${st.t}</strong><span>${st.d}</span></li>`).join("")}
    </ol>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Why It Pays</span>
      <h2>Benefits of Choosing Us for ${s.name}</h2>
    </div>
    <div class="card-grid card-grid--2 stagger">
      ${s.benefits.map((b) => `<article class="card"><h3>${b.t}</h3><p style="margin-bottom:0">${b.d}</p></article>`).join("")}
    </div>
    <div class="divider-label">Common problems this solves</div>
    <div class="chip-cloud" data-reveal>
      ${s.problems.map((p) => `<span class="chip chip--static">${p}</span>`).join("")}
    </div>
  </div>
</section>`;

  html += P.faqBlock(s.faqs, `${s.name} — FAQ`);

  html += `
<section class="section section--sand">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Related Services</span>
      <h2>Often Combined With</h2>
    </div>
    <div class="card-grid card-grid--4 stagger">${relatedCards}</div>
    <p style="margin-top:26px;color:var(--ink-600)" data-reveal>Also see our local pages:
      ${locations.slice(0, 5).map((l) => `<a href="/locations/borewell-drilling-${l.slug}/">Borewell Drilling in ${l.place}</a>`).join(" · ")} · <a href="/locations/">all locations</a>.
    </p>
  </div>
</section>`;

  html += P.ctaBand({
    title: `Need ${s.name}? Talk to the Team.`,
    sub: "Free site assessment across Chennai and the Tambaram–Chengalpattu corridor. Written quotes, measured results, honest advice."
  });
  html += P.footer();
  return html;
}

// ---------- Services index ----------

function renderServicesIndex() {
  const path = "/services/";
  const trail = [{ name: "Home", href: "/" }, { name: "Services", href: path }];
  let html = P.head({
    title: "Borewell Services in Chennai & Tamil Nadu | Sree Amman Borewells",
    description: "All borewell services: drilling, deep borewell, industrial and residential bores, cleaning, flushing, compressor cleaning, pump installation, recharging, maintenance and yield testing.",
    path,
    schemas: [P.breadcrumbSchema(trail), P.localBusinessSchema()]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Services",
    title: "Complete Borewell Services Under One Roof",
    sub: "Twelve specialized services covering the full life of a borewell — from the first site visit to decades of maintenance. One team, one point of accountability.",
    trail
  });
  html += `
<section class="section">
  <div class="container">
    <div class="card-grid card-grid--3 stagger">
      ${services.map((s) => `
      <article class="card">
        <div class="card__icon">${icons[s.icon] || icons.drill}</div>
        <h3><a href="/services/${s.slug}/">${s.name}</a></h3>
        <p>${s.short}</p>
        <a class="card__link" href="/services/${s.slug}/">Explore service ${arrow}</a>
      </article>`).join("")}
    </div>
  </div>
</section>`;
  html += P.ctaBand();
  html += P.footer();
  return html;
}

// ---------- Location page ----------

function renderLocation(l) {
  const path = `/locations/borewell-drilling-${l.slug}/`;
  const trail = [
    { name: "Home", href: "/" },
    { name: "Locations", href: "/locations/" },
    { name: l.place, href: path }
  ];
  let html = P.head({
    title: l.seoTitle,
    description: l.seoDescription,
    path,
    schemas: [
      P.serviceSchema({ name: `Borewell Drilling in ${l.place}`, description: l.seoDescription, url: path }),
      P.faqSchema(l.faqs),
      P.breadcrumbSchema(trail)
    ]
  });
  html += P.header(path);
  // Don't reuse the intro's first sentence here — it repeats verbatim in the body below.
  html += P.pageHero({
    kicker: "Locations We Serve",
    title: l.h1,
    sub: `Local drilling records, realistic depth expectations and same-week site visits across ${l.place} — for homes, builders, farms and industries.`,
    trail
  });

  html += `
<section class="section">
  <div class="container split">
    <div data-reveal="left">
      <span class="kicker">Local Knowledge</span>
      <h2>Borewell Conditions in ${l.place}</h2>
      <p class="lead">${l.intro}</p>
      <h3 style="margin-top:28px">Water &amp; Strata Profile</h3>
      <p>${l.waterProfile}</p>
    </div>
    <div data-reveal="right">
      ${P.imagePlaceholder(`Project in ${l.place}`, `Rig at work on a real ${l.place}-area site — recognizable local context if possible`, "4x3", "parallax")}
      <div class="card" style="margin-top:20px">
        <h3>Services in ${l.place}</h3>
        <ul class="checklist" style="margin-bottom:0">
          ${l.services.map((s) => `<li><span class="tick">✓</span><span>${s}</span></li>`).join("")}
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--sand section--tight">
  <div class="container">
    <div data-reveal>
      <h2 style="font-size:1.3rem">Coverage Around ${l.place}</h2>
      <p style="color:var(--ink-600);max-width:900px">${l.landmarks}</p>
    </div>
  </div>
</section>`;

  html += P.faqBlock(l.faqs, `Borewell Drilling in ${l.place} — Local FAQ`);

  html += `
<section class="section section--sand">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Popular Services Here</span>
      <h2>What ${l.place} Customers Usually Need</h2>
    </div>
    <div class="card-grid card-grid--4 stagger">
      ${services.slice(0, 4).map((s) => `
      <article class="card">
        <div class="card__icon">${icons[s.icon] || icons.drill}</div>
        <h3><a href="/services/${s.slug}/">${s.name}</a></h3>
        <a class="card__link" href="/services/${s.slug}/">Explore ${arrow}</a>
      </article>`).join("")}
    </div>
    <p style="margin-top:26px;color:var(--ink-600)" data-reveal>Nearby areas we also serve:
      ${locations.filter((x) => x.slug !== l.slug).slice(0, 6).map((x) => `<a href="/locations/borewell-drilling-${x.slug}/">${x.place}</a>`).join(" · ")}.
    </p>
  </div>
</section>`;

  html += P.ctaBand({
    title: `Planning a Borewell in ${l.place}?`,
    sub: `Free site assessment with realistic depth expectations from our ${l.place}-area drilling records. Call or WhatsApp for a same-week visit.`
  });
  html += P.footer();
  return html;
}

// ---------- Locations index ----------

function renderLocationsIndex() {
  const path = "/locations/";
  const trail = [{ name: "Home", href: "/" }, { name: "Locations", href: path }];
  let html = P.head({
    title: "Locations We Serve | Borewell Drilling Across Chennai & Tamil Nadu",
    description: "Borewell drilling across Chennai, Tambaram, Chengalpattu, OMR, ECR, Sriperumbudur, Kanchipuram, Tiruvallur, Puducherry, Villupuram and Cuddalore. Local pages with area-specific water knowledge.",
    path,
    schemas: [P.breadcrumbSchema(trail), P.localBusinessSchema()]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Coverage",
    title: "Locations We Serve",
    sub: "Rigs based in the Tambaram belt, serving the entire Chennai Metropolitan Region, the GST/OMR/ECR corridors, and outstation projects across Tamil Nadu and Puducherry.",
    trail
  });
  html += `
<section class="section">
  <div class="container">
    <div class="card-grid card-grid--3 stagger">
      ${locations.map((l) => `
      <article class="card">
        <div class="card__icon">${icons.map}</div>
        <h3><a href="/locations/borewell-drilling-${l.slug}/">Borewell Drilling in ${l.place}</a></h3>
        <p>${l.seoDescription.split(". ")[0]}.</p>
        <a class="card__link" href="/locations/borewell-drilling-${l.slug}/">Local page ${arrow}</a>
      </article>`).join("")}
    </div>
    <div class="divider-label">Full neighbourhood coverage</div>
    <div class="chip-cloud" data-reveal>
      ${cfg.serviceAreas.map((a) => `<span class="chip chip--static">${a}</span>`).join("")}
    </div>
  </div>
</section>`;
  html += P.ctaBand();
  html += P.footer();
  return html;
}

// ---------- Blog ----------

function renderBlogPost(b) {
  const path = `/blog/${b.slug}/`;
  const trail = [
    { name: "Home", href: "/" },
    { name: "Knowledge Center", href: "/blog/" },
    { name: b.title, href: path }
  ];
  const dateFmt = new Date(b.date + "T00:00:00").toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
  const others = blog.filter((x) => x.slug !== b.slug).slice(0, 3);

  let html = P.head({
    title: `${b.title} | Sree Amman Borewells`,
    description: b.excerpt,
    path,
    ogType: "article",
    schemas: [
      P.articleSchema({ title: b.title, description: b.excerpt, url: path, datePublished: b.date }),
      P.faqSchema(b.faqs),
      P.breadcrumbSchema(trail)
    ]
  });
  html += P.header("/blog/");
  html += P.pageHero({ kicker: "Knowledge Center", title: b.title, sub: b.excerpt, trail });

  html += `
<article class="section">
  <div class="container">
    <div class="article-body">
      <div class="article-meta"><time datetime="${b.date}">${dateFmt}</time> · Sree Amman Borewells Editorial</div>
      ${P.quickAnswer(b.title.replace(/:.*$/, "").replace(/\?+$/, "") + "?", b.quickAnswer)}
      ${b.body}
      ${P.imagePlaceholder("Article Illustration", "Relevant field photo — drilling, water flow, or site context for this topic", "16x9")}
    </div>
  </div>
</article>`;

  html += P.faqBlock(b.faqs, "Related Questions");

  html += `
<section class="section section--sand">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Keep Reading</span>
      <h2>More From the Knowledge Center</h2>
    </div>
    <div class="card-grid card-grid--3 stagger">
      ${others.map((o) => `
      <article class="card blog-card">
        <time datetime="${o.date}">${new Date(o.date + "T00:00:00").toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</time>
        <h3><a href="/blog/${o.slug}/">${o.title}</a></h3>
        <p>${o.excerpt}</p>
        <a class="card__link" href="/blog/${o.slug}/">Read article ${arrow}</a>
      </article>`).join("")}
    </div>
  </div>
</section>`;

  html += P.ctaBand({
    title: "Questions About Your Own Borewell?",
    sub: "Reading only goes so far — a site visit answers the rest. Free assessments across Chennai and the Tambaram–Chengalpattu corridor."
  });
  html += P.footer();
  return html;
}

function renderBlogIndex() {
  const path = "/blog/";
  const trail = [{ name: "Home", href: "/" }, { name: "Knowledge Center", href: path }];
  let html = P.head({
    title: "Borewell Knowledge Center | Guides, Costs & Expert Advice",
    description: "Expert guides on borewell drilling in Chennai and Tamil Nadu — costs, depth, contractor selection, maintenance, yield and more. Written by a working drilling team.",
    path,
    schemas: [P.breadcrumbSchema(trail)]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Knowledge Center",
    title: "Straight Answers About Borewells",
    sub: "Guides written by a team that drills every week — not recycled content. Costs, depths, contractor selection, maintenance and the questions customers actually ask.",
    trail
  });
  html += `
<section class="section">
  <div class="container">
    <div class="card-grid card-grid--3 stagger">
      ${blog.map((b) => `
      <article class="card blog-card">
        <time datetime="${b.date}">${new Date(b.date + "T00:00:00").toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</time>
        <h3><a href="/blog/${b.slug}/">${b.title}</a></h3>
        <p>${b.excerpt}</p>
        <a class="card__link" href="/blog/${b.slug}/">Read article ${arrow}</a>
      </article>`).join("")}
    </div>
  </div>
</section>`;
  html += P.ctaBand();
  html += P.footer();
  return html;
}

// ---------- Projects page ----------

function renderProjects() {
  const path = "/projects/";
  const trail = [{ name: "Home", href: "/" }, { name: "Projects", href: path }];
  let html = P.head({
    title: "Borewell Projects & Case Studies | Chennai & Tamil Nadu",
    description: "Real borewell case studies: apartment water systems, factory process water, villa projects, school campuses and farm irrigation — with depths, yields and outcomes.",
    path,
    schemas: [P.breadcrumbSchema(trail), P.localBusinessSchema()]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Case Studies",
    title: "Projects, With the Numbers Attached",
    sub: "Depth, strata, machine, duration, measured yield and outcome — the way infrastructure work should be reported. Details shown are representative; replace with live project data and photos.",
    trail
  });

  html += `<section class="section"><div class="container" style="display:grid;gap:34px">`;
  html += projects.map((p, i) => `
  <article class="card" data-reveal style="padding:0;overflow:hidden">
    <div class="split" style="gap:0;align-items:stretch">
      <div style="min-height:280px">${P.imagePlaceholder(p.name, "Before / during / after photos of this project — rig on site, water discharge, finished installation", "4x3").replace('class="img-ph img-ph--4x3 "', 'class="img-ph" style="height:100%;border-radius:0"')}</div>
      <div style="padding:clamp(24px,3.4vw,44px)">
        <div class="project-card__meta">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <h2 style="font-size:clamp(1.3rem,2vw,1.7rem)">${p.name}</h2>
        <p style="color:var(--ink-400);font-size:0.9rem;margin-bottom:18px">${p.location} · ${p.clientType}</p>
        <div class="card-grid card-grid--3" style="gap:12px;margin-bottom:20px">
          <div><strong style="font-family:var(--font-head);color:var(--navy-900)">${p.depth}</strong><br><span style="font-size:0.76rem;color:var(--ink-400);text-transform:uppercase;letter-spacing:0.05em">Borewell Depth</span></div>
          <div><strong style="font-family:var(--font-head);color:var(--navy-900)">${p.yield}</strong><br><span style="font-size:0.76rem;color:var(--ink-400);text-transform:uppercase;letter-spacing:0.05em">Water Yield</span></div>
          <div><strong style="font-family:var(--font-head);color:var(--navy-900)">${p.duration}</strong><br><span style="font-size:0.76rem;color:var(--ink-400);text-transform:uppercase;letter-spacing:0.05em">Time Taken</span></div>
        </div>
        <p style="font-size:0.9rem;color:var(--ink-600)"><strong>Soil / rock:</strong> ${p.strata}<br><strong>Machine used:</strong> ${p.machine}</p>
        <p style="color:var(--ink-600)">${p.result}</p>
        <blockquote style="border-left:3px solid var(--copper-500);margin:18px 0 0;padding:4px 0 4px 18px;color:var(--ink-600);font-style:italic">“${p.testimonial.quote}”<br><cite style="font-style:normal;font-size:0.84rem;color:var(--ink-400)">— ${p.testimonial.who}, ${p.testimonial.org}</cite></blockquote>
      </div>
    </div>
  </article>`).join("");
  html += `</div></section>`;

  html += P.ctaBand({
    title: "Your Project Could Be the Next Case Study.",
    sub: "Builders, facility heads and institutions: send us your water requirement and we'll respond with a demand-engineered proposal."
  });
  html += P.footer();
  return html;
}

// ---------- Machinery page ----------

function renderMachinery() {
  const path = "/machinery/";
  const trail = [{ name: "Home", href: "/" }, { name: "Machinery", href: path }];
  let html = P.head({
    title: "Our Borewell Rigs & Machinery | 1500 ft Drilling Capacity",
    description: "Sree Amman Borewells' fleet: six rigs from 1500 ft-class deep drillers to compact narrow-street machines, plus rig-grade compressor and service units.",
    path,
    schemas: [P.breadcrumbSchema(trail), P.localBusinessSchema()]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Machinery / Our Rigs",
    title: "The Fleet Behind the Promise",
    sub: "Fleet depth is what lets us commit to schedules: six machines, matched to different depths, terrains and access conditions. Specifications below are placeholders — replace with actual rig data and photos.",
    trail
  });

  html += `
<section class="section">
  <div class="container">
    <div class="card-grid card-grid--2 grid-gap-lg stagger">
      ${machines.map((m) => `
      <article class="rig-card">
        ${P.imagePlaceholder(m.name, m.photoNeed, "16x9")}
        <div class="rig-card__body">
          <span class="tag tag--navy">${m.type}</span>
          <h3 style="margin-top:12px">${m.name}</h3>
          <ul class="rig-card__spec-list">
            <li><span>Max drilling depth</span><span>${m.depth}</span></li>
            <li><span>Bore diameters</span><span>${m.diameters}</span></li>
            <li><span>Compressor</span><span>${m.compressor}</span></li>
            <li><span>Best suited for</span><span>${m.suitable}</span></li>
            <li><span>Typical areas</span><span>${m.areas}</span></li>
            <li><span>Corporate role</span><span>${m.corporate}</span></li>
          </ul>
        </div>
      </article>`).join("")}
    </div>
  </div>
</section>

<section class="section section--navy section--tight">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Why Fleet Depth Matters</span>
      <h2>One Machine Is a Promise. Six Are a Guarantee.</h2>
      <p>Single-rig operators reschedule you when the machine breaks or a bigger job appears. With six rigs, your booking holds — and multi-bore corporate programs run in parallel instead of in sequence.</p>
    </div>
  </div>
</section>`;

  html += P.ctaBand({ title: "Need a Rig on Site This Week?", sub: "Tell us your location and requirement — we'll confirm rig availability and a site-visit slot within hours." });
  html += P.footer();
  return html;
}

module.exports = {
  renderService, renderServicesIndex,
  renderLocation, renderLocationsIndex,
  renderBlogPost, renderBlogIndex,
  renderProjects, renderMachinery
};
