// ============================================================
// Homepage — hero, trust badges, why-us, services, corporate,
// machinery, projects, process, industries, locations,
// testimonials, FAQ, final CTA.
// ============================================================
const cfg = require("../site.config");
const P = require("../partials");
const icons = require("../icons");
const services = require("../data/services");
const { projects, testimonials } = require("../data/projects");
const locations = require("../data/locations");

const homeFaqs = [
  { q: "What areas does Sree Amman Borewells serve?", a: "We serve the entire Chennai Metropolitan Region with a focus on South Chennai and the Tambaram–Chengalpattu corridor — including Tambaram, Selaiyur, Medavakkam, Chromepet, Pallavaram, Guduvanchery, Maraimalai Nagar, Singaperumal Koil and Chengalpattu — plus the OMR and ECR corridors, Sriperumbudur, Kanchipuram, Tiruvallur, and outstation work across Villupuram, Cuddalore, Puducherry and wider Tamil Nadu." },
  { q: "How much does borewell drilling cost in Chennai?", a: "Borewell drilling is priced per foot in depth slabs, plus casing and flushing. The total depends on your locality's expected depth, bore diameter and strata. We provide a written slab-wise quote with a realistic depth estimate after a free site visit — call or WhatsApp us to schedule one." },
  { q: "How long does borewell drilling take?", a: "Most residential borewells complete in a single day, including casing and flushing. Deep bores beyond 800 ft or very hard rock may take two days. Site inspection can usually be arranged within 24–72 hours of your call." },
  { q: "Do you handle corporate and industrial projects?", a: "Yes — industrial and corporate work is a core strength. We operate six rigs for parallel mobilization, follow factory safety protocols, and provide GST invoices, depth logs, yield reports and completion documentation as standard on every corporate engagement." },
  { q: "What is the process of borewell drilling?", a: "Our seven-step process: site visit and assessment → bore point finalization → rig mobilization and drilling → casing installation → flushing and cleaning → yield check with recorded results → pump recommendation and installation. You are welcome on site throughout, including for the rod count that verifies depth." },
  { q: "Do you provide borewell repair and cleaning, or only drilling?", a: "The full water chain: new drilling, deep drilling, borewell cleaning, flushing, compressor cleaning for blocked bores, pump supply and installation, recharge pits, yield testing, and annual maintenance contracts for apartments, institutions and industries." }
];

function serviceCards() {
  return services.slice(0, 6).map((s) => `
    <article class="card">
      <div class="card__icon">${icons[s.icon] || icons.drill}</div>
      <h3><a href="/services/${s.slug}/">${s.name}</a></h3>
      <p>${s.short}</p>
      <a class="card__link" href="/services/${s.slug}/">Explore service <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
    </article>`).join("");
}

function projectCards() {
  return projects.slice(0, 3).map((p) => `
    <article class="project-card" data-reveal>
      ${P.imagePlaceholder(p.name, "Rig working at this project site — wide shot with context", "16x9")}
      <div class="project-card__body">
        <div class="project-card__meta">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <h3><a href="/projects/">${p.name}</a></h3>
        <p style="color:var(--ink-600);font-size:0.93rem">${p.location} · ${p.clientType}</p>
        <div class="project-card__specs">
          <div><strong>${p.depth}</strong><span>Depth</span></div>
          <div><strong>${p.yield}</strong><span>Yield</span></div>
          <div><strong>${p.duration.split(" ")[0]} ${p.duration.split(" ")[1] || ""}</strong><span>Duration</span></div>
        </div>
      </div>
    </article>`).join("");
}

function testimonialCards() {
  return testimonials.slice(0, 3).map((t) => `
    <article class="testimonial">
      <div class="testimonial__stars" aria-label="5 star rating">★★★★★</div>
      <blockquote>“${t.quote}”</blockquote>
      <div class="testimonial__who">
        <span class="testimonial__avatar">${t.initials}</span>
        <span><strong>${t.who}</strong><span>${t.org}</span></span>
      </div>
    </article>`).join("");
}

module.exports = function renderHome() {
  const title = "Sree Amman Borewells | Borewell Drilling in Chennai, Tambaram & Tamil Nadu";
  const description = "Trusted borewell drilling company in Chennai and the Tambaram–Chengalpattu corridor. 6 rigs, drilling up to 1500 ft. Residential, industrial, agricultural & corporate projects across Tamil Nadu and Puducherry. Free site assessment.";

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": cfg.domain + "/#localbusiness",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "180",
      bestRating: "5"
    }
  };

  let html = P.head({
    title, description, path: "/",
    schemas: [P.orgSchema(), P.localBusinessSchema(), P.faqSchema(homeFaqs), reviewSchema]
  });
  html += P.header("/");

  // ---------- Hero ----------
  html += `
<section class="hero">
  <div class="hero__grid-lines" aria-hidden="true"></div>
  <div class="hero__glow" aria-hidden="true"></div>
  <div class="container hero__inner">
    <div>
      <span class="hero__eyebrow" data-hero="1"><span class="dot"></span> Rigs available — fast site inspection</span>
      <h1 data-hero="2">Trusted Borewell Drilling Experts for <span class="accent">Homes, Industries</span> &amp; Large-Scale Projects</h1>
      <p class="hero__sub" data-hero="3">Advanced drilling rigs, experienced operators, reliable water solutions across Chennai, Puducherry and Tamil Nadu.</p>
      <div class="hero__ctas" data-hero="4">
        <a class="btn btn--gold btn--lg" href="/contact/">Request a Quote</a>
        <a class="btn btn--outline-light btn--lg" href="tel:${cfg.business.phoneHref}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
          Call Now</a>
        <a class="btn btn--whatsapp btn--lg" href="https://wa.me/${cfg.business.whatsapp}?text=Hi%20Sree%20Amman%20Borewells%2C%20I%20need%20a%20borewell%20quote." target="_blank" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.1c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>
          WhatsApp Us</a>
      </div>
    </div>
    <div class="hero__visual" data-hero="5">
      ${P.imagePlaceholder("Hero Image", "Borewell truck drilling at a clean construction site — golden hour, rig mast raised, crew in safety gear", "4x3", "parallax")}
      <div class="hero__card">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span><strong>4,800+ bores drilled</strong><span>Verified depth, measured yield, honest billing</span></span>
      </div>
    </div>
  </div>
  <div class="hero__badges">
    <div class="hero__badges-inner">
      <span class="hero__badge">${icons.truck} 6 Advanced Borewell Rigs</span>
      <span class="hero__badge">${icons.map} Chennai · Puducherry · Tamil Nadu</span>
      <span class="hero__badge">${icons.factory} Residential, Industrial &amp; Corporate</span>
      <span class="hero__badge">${icons.clock} Fast Site Inspection</span>
      <span class="hero__badge">${icons.team} Experienced Drilling Team</span>
    </div>
  </div>
</section>`;

  // ---------- Stats ----------
  html += `
<section class="section--navy section--tight">
  <div class="container">
    <div class="stats stagger">
      ${cfg.stats.map((s) => `<div class="stat"><div class="stat__num" data-count="${s.value}" data-suffix="${s.suffix}">0</div><div class="stat__label">${s.label}</div></div>`).join("")}
    </div>
  </div>
</section>`;

  // ---------- Why us ----------
  html += `
<section class="section">
  <div class="container split">
    <div data-reveal="left">
      <span class="kicker">Why Sree Amman Borewells</span>
      <h2>Drilling Is a Trust Business. We Built Ours Foot by Foot.</h2>
      <p class="lead">Anyone can hire a rig. What you're really choosing is judgment — where to drill, how deep to go, when to stop, and whether the invoice matches the ground truth. Ours is backed by thousands of bores across this region.</p>
      <ul class="checklist">
        <li><span class="tick">✓</span><span><strong>Verifiable depth honesty.</strong> Count the drill rods yourself — we insist customers witness the drilling.</span></li>
        <li><span class="tick">✓</span><span><strong>Local aquifer intelligence.</strong> Our drilling records across the Tambaram–Chengalpattu belt predict your water depth better than any survey.</span></li>
        <li><span class="tick">✓</span><span><strong>Rigs rated for the hard jobs.</strong> High-pressure compressors that finish 1,200 ft bores other rigs abandon.</span></li>
        <li><span class="tick">✓</span><span><strong>Corporate-grade documentation.</strong> GST invoices, depth logs, yield reports — audit-ready on every industrial job.</span></li>
        <li><span class="tick">✓</span><span><strong>The whole water chain.</strong> Drilling, flushing, pumps, recharge, maintenance — one accountable team.</span></li>
      </ul>
      <a class="btn btn--primary" href="/about/">More About Us</a>
    </div>
    <div data-reveal="right">
      ${P.imagePlaceholder("Team at Work", "Operators and team in safety gear beside a rig — candid, mid-job, not posed", "4x3", "parallax")}
    </div>
  </div>
</section>`;

  // ---------- Services ----------
  html += `
<section class="section section--sand">
  <div class="container">
    <div class="section-head section-head--center" data-reveal>
      <span class="kicker">What We Do</span>
      <h2>Complete Borewell Services, One Accountable Team</h2>
      <p>From a single house bore to multi-rig industrial programs — drilling, cleaning, pumps, recharge and maintenance across Chennai and Tamil Nadu.</p>
    </div>
    <div class="card-grid card-grid--3 stagger">${serviceCards()}</div>
    <p class="text-center" style="margin-top:36px"><a class="btn btn--ghost" href="/services/">View All 12 Services</a></p>
  </div>
</section>`;

  // ---------- Corporate strip ----------
  html += `
<section class="section section--navy">
  <div class="container split">
    <div data-reveal="left">
      ${P.imagePlaceholder("Corporate Project", "Rig working at an apartment / factory / villa project — scale visible, branded machinery", "4x3")}
    </div>
    <div data-reveal="right">
      <span class="kicker">Corporate &amp; Industrial</span>
      <h2>Borewell Solutions for Builders, Factories &amp; Institutions</h2>
      <p>Multi-bore programs for apartment and villa projects, process-water systems for factories on the GST Road and SIPCOT belts, campus water security for schools and hospitals. Six rigs for parallel mobilization, safety-compliant crews, and the documentation your project file demands.</p>
      <ul class="checklist">
        <li><span class="tick">✓</span><span>Demand-engineered design — bores sized from your LPD, not templates</span></li>
        <li><span class="tick">✓</span><span>GST invoicing, depth logs, measured yield reports</span></li>
        <li><span class="tick">✓</span><span>PPE, barricading and induction-compliant site crews</span></li>
        <li><span class="tick">✓</span><span>Long-term AMC support after handover</span></li>
      </ul>
      <a class="btn btn--gold" href="/corporate/">Corporate Solutions</a>
    </div>
  </div>
</section>`;

  // ---------- Machinery strength ----------
  html += `
<section class="section">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Machinery Strength</span>
      <h2>Six Rigs. Zero Excuses.</h2>
      <p>Fleet depth is schedule insurance: your project never waits on a single machine. From 1,500 ft-class deep drillers to compact rigs for narrow streets.</p>
    </div>
    <div class="card-grid card-grid--3 stagger">
      <article class="card card--dark">
        <div class="card__icon">${icons.depth}</div>
        <h3>1,500 ft Deep-Drilling Class</h3>
        <p>High-pressure DTH rigs with heavy compressors that keep hammering where underpowered rigs turn back — hard granite is our home terrain.</p>
      </article>
      <article class="card card--dark">
        <div class="card__icon">${icons.truck}</div>
        <h3>Compact Access Rigs</h3>
        <p>Purpose-chosen machines for the narrow street grids of Chitlapakkam, Selaiyur and dense urban plots where big trucks can't enter.</p>
      </article>
      <article class="card card--dark">
        <div class="card__icon">${icons.compressor}</div>
        <h3>Rig-Grade Service Units</h3>
        <p>The same compressor muscle behind our drilling powers cleaning and revival work — recovering bores others write off.</p>
      </article>
    </div>
    <p class="text-center" style="margin-top:36px"><a class="btn btn--ghost" href="/machinery/">Meet the Fleet</a></p>
  </div>
</section>`;

  // ---------- Process ----------
  html += `
<section class="section section--sand">
  <div class="container">
    <div class="section-head section-head--center" data-reveal>
      <span class="kicker">Our Process</span>
      <h2>Seven Steps. No Shortcuts.</h2>
      <p>The same disciplined sequence on a house bore and a factory program — because skipped steps surface as failures a year later.</p>
    </div>
    <div class="process stagger">
      <div class="process__step"><h3>Site Visit</h3><p>Access, strata history, free assessment</p></div>
      <div class="process__step"><h3>Bore Point</h3><p>Survey-supported point finalization</p></div>
      <div class="process__step"><h3>Drilling</h3><p>Right rig, witnessed rod count</p></div>
      <div class="process__step"><h3>Casing</h3><p>Engineered to your strata</p></div>
      <div class="process__step"><h3>Flushing</h3><p>Until discharge runs clear</p></div>
      <div class="process__step"><h3>Yield Check</h3><p>Measured, recorded, shared</p></div>
      <div class="process__step"><h3>Pump Setup</h3><p>Sized from real numbers</p></div>
    </div>
  </div>
</section>`;

  // ---------- Projects ----------
  html += `
<section class="section">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Project Case Studies</span>
      <h2>Recent Work, Real Numbers</h2>
      <p>Depths, yields and durations from representative projects — because outcomes beat adjectives.</p>
    </div>
    <div class="card-grid card-grid--3">${projectCards()}</div>
    <p class="text-center" style="margin-top:36px"><a class="btn btn--ghost" href="/projects/">All Case Studies</a></p>
  </div>
</section>`;

  // ---------- Industries ----------
  html += `
<section class="section section--navy">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Industries Served</span>
      <h2>From Single Homes to Industrial Corridors</h2>
    </div>
    <div class="chip-cloud stagger">
      ${["Construction & Real Estate", "Apartment Projects", "Villa Developments", "Factories & Manufacturing", "Warehouses & Logistics", "Schools & Colleges", "Hospitals & Clinics", "Hotels & Resorts", "IT Parks & Offices", "Farms & Agriculture", "Poultry & Dairy", "Individual Homeowners"].map((i) => `<span class="chip chip--static" style="background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.14);color:#c3cedd">${i}</span>`).join("")}
    </div>
    <p style="margin-top:30px"><a class="btn btn--outline-light" href="/industries/">Industries We Serve</a></p>
  </div>
</section>`;

  // ---------- Locations ----------
  html += `
<section class="section">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Location Coverage</span>
      <h2>Serving the Tambaram–Chengalpattu Corridor &amp; Beyond</h2>
      <p>Rigs based in the southern suburbs, working across the Chennai Metropolitan Region, GST Road, OMR and ECR corridors, and outstation across Tamil Nadu and Puducherry.</p>
    </div>
    <div class="chip-cloud" data-reveal>
      ${locations.map((l) => `<a class="chip" href="/locations/borewell-drilling-${l.slug}/">${l.place}</a>`).join("")}
      ${["Selaiyur", "Medavakkam", "Chromepet", "Pallavaram", "Guduvanchery", "Maraimalai Nagar", "Urapakkam", "Vandalur", "Singaperumal Koil", "Mahindra World City"].map((a) => `<span class="chip chip--static">${a}</span>`).join("")}
    </div>
    <p style="margin-top:30px"><a class="btn btn--ghost" href="/locations/">All Locations We Serve</a></p>
  </div>
</section>`;

  // ---------- Testimonials + Google ----------
  html += `
<section class="section section--sand">
  <div class="container">
    <div class="section-head section-head--center" data-reveal>
      <span class="kicker">Testimonials</span>
      <h2>What Customers Say</h2>
      <p>Homeowners, builders, facility heads and farmers — the reviews below are representative placeholders; replace with real Google reviews and screenshots.</p>
    </div>
    <div class="card-grid card-grid--3 stagger">${testimonialCards()}</div>
    <div class="text-center" style="margin-top:36px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a class="btn btn--primary" href="#" rel="noopener">★ Read Our Google Reviews <span class="ph-tag">link placeholder</span></a>
      <a class="btn btn--ghost" href="#" rel="noopener">Leave a Review <span class="ph-tag">link placeholder</span></a>
    </div>
  </div>
</section>`;

  // ---------- FAQ ----------
  html += P.faqBlock(homeFaqs, "Answers Before You Ask", "Quick Answers");

  // ---------- Final CTA ----------
  html += P.ctaBand({ formHint: true });

  html += P.footer();
  return html;
};
