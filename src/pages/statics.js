// ============================================================
// One-off pages: About, Corporate, Industries, Gallery,
// Contact / Request Quote, Thank You.
// ============================================================
const cfg = require("../site.config");
const P = require("../partials");
const icons = require("../icons");
const services = require("../data/services");
const { testimonials } = require("../data/projects");

// ---------- About ----------

function renderAbout() {
  const path = "/about/";
  const trail = [{ name: "Home", href: "/" }, { name: "About Us", href: path }];
  let html = P.head({
    title: "About Sree Amman Borewells | Borewell Company in Chennai",
    description: "The story, team and working principles of Sree Amman Borewells — a borewell drilling company serving Chennai, the Tambaram–Chengalpattu corridor and Tamil Nadu with six rigs and thousands of completed bores.",
    path,
    schemas: [P.breadcrumbSchema(trail), P.orgSchema(), P.localBusinessSchema()]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "About Us",
    title: "A Drilling Company Built on Ground Truth",
    sub: "Sree Amman Borewells grew from a single rig in the Tambaram belt into a six-machine fleet serving homes, builders and industries across Tamil Nadu — one honestly drilled bore at a time.",
    trail
  });

  html += `
<section class="section">
  <div class="container split">
    <div data-reveal="left">
      <span class="kicker">Our Story</span>
      <h2>From One Rig to a Regional Fleet</h2>
      <p class="lead">This business started where it still lives: on the drilling site, reading the strata, making the call on when to keep hammering and when to stop.</p>
      <p>Founded in ${cfg.business.founded} <span class="ph-tag">verify year</span>, Sree Amman Borewells began with a single rig working the Tambaram–Selaiyur belt. The early years taught the lesson the whole company is built on — in this trade, your reputation travels street by street. A bore that fails, a depth that was inflated, a flushing that was skipped: neighbours talk, and they remember.</p>
      <p>So we grew the slow way: bores that worked, invoices that matched the rod count, customers who called us back for their next plot and referred their builders. Today the fleet runs six machines, the crew is a trained team of operators, helpers and service technicians, and the work spans from single house bores to multi-bore industrial programs — but the site discipline is the same one the first rig ran on.</p>
    </div>
    <div data-reveal="right">
      ${P.imagePlaceholder("Founder Portrait", "Professional portrait of the founder/owner — on site or with a rig backdrop", "3x4", "parallax")}
    </div>
  </div>
</section>

<section class="section section--navy section--tight">
  <div class="container">
    <div class="stats stagger">
      ${cfg.stats.map((s) => `<div class="stat"><div class="stat__num" data-count="${s.value}" data-suffix="${s.suffix}">0</div><div class="stat__label">${s.label}</div></div>`).join("")}
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">How We Work</span>
      <h2>Principles That Don't Bend</h2>
    </div>
    <div class="card-grid card-grid--3 stagger">
      <article class="card"><div class="card__icon">${icons.shield}</div><h3>Depth You Can Verify</h3><p style="margin-bottom:0">Every customer is invited to witness drilling and count rods. The invoice states exactly what the ground received — diameter, depth, casing.</p></article>
      <article class="card"><div class="card__icon">${icons.map}</div><h3>Local Data Over Guesswork</h3><p style="margin-bottom:0">Thousands of bores across this region form a private aquifer map. We quote expected depths from evidence, and tell you honestly when an area is difficult.</p></article>
      <article class="card"><div class="card__icon">${icons.gauge}</div><h3>Measured, Not Promised</h3><p style="margin-bottom:0">Yield is a number, not an adjective. Air-lift readings on every bore; written reports on every corporate job.</p></article>
      <article class="card"><div class="card__icon">${icons.team}</div><h3>Crew Safety, Site Respect</h3><p style="margin-bottom:0">PPE and barricading as standard, slurry managed and cleared, neighbours considered. We leave sites the way professionals should.</p></article>
      <article class="card"><div class="card__icon">${icons.doc}</div><h3>Paperwork Done Right</h3><p style="margin-bottom:0">GST invoices, completion reports, registration guidance under the Tamil Nadu Groundwater Act — boring paperwork, done properly.</p></article>
      <article class="card"><div class="card__icon">${icons.wrench}</div><h3>There After the Drilling</h3><p style="margin-bottom:0">Cleaning, pumps, recharge and AMCs mean the relationship starts — not ends — at handover.</p></article>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">The Team</span>
      <h2>People Who Read the Ground</h2>
      <p>Operators with years on the levers, service technicians who diagnose by sound, and coordinators who actually answer the phone.</p>
    </div>
    <div class="card-grid card-grid--3 stagger">
      ${P.imagePlaceholder("Team Photo 1", "Rig operators in safety gear at the controls", "4x3")}
      ${P.imagePlaceholder("Team Photo 2", "Full crew group photo with a rig", "4x3")}
      ${P.imagePlaceholder("Team Photo 3", "Service technician at a pump installation", "4x3")}
    </div>
  </div>
</section>`;

  html += P.ctaBand({ title: "Work With a Team That Answers for Its Work.", sub: "Free site assessments across Chennai, the Tambaram–Chengalpattu corridor and beyond." });
  html += P.footer();
  return html;
}

// ---------- Corporate ----------

function renderCorporate() {
  const path = "/corporate/";
  const trail = [{ name: "Home", href: "/" }, { name: "Corporate Solutions", href: path }];
  const corpFaqs = [
    { q: "Can you mobilize multiple rigs for one project?", a: "Yes — parallel mobilization is the point of a six-rig fleet. Multi-bore programs for apartment projects, factories and campuses run simultaneously rather than sequentially, compressing your water-infrastructure timeline." },
    { q: "What documentation do corporate clients receive?", a: "GST invoice, bore-wise depth and casing logs, measured yield reports, water quality lab results where commissioned, work completion certificates, and warranty terms — a complete dossier for project files and audits." },
    { q: "Do your crews comply with factory safety requirements?", a: "Yes. PPE, safety inductions, barricaded work zones, permit-to-work compliance and toolbox talks are standard on industrial sites. We are comfortable working under your EHS team's supervision." },
    { q: "Can drilling be phased around a construction schedule?", a: "That's our preferred way to work with builders: first bore before groundbreaking for curing water, remaining bores placed per the frozen utility layout. We plan mobilization around your milestones." },
    { q: "Do you offer maintenance contracts after project handover?", a: "Yes — AMCs with scheduled inspections, logged readings, priority breakdown response and annual reporting. Most of our institutional clients continue on AMC after the drilling engagement." }
  ];

  let html = P.head({
    title: "Borewell Solutions for Builders, Factories & Institutions | Chennai",
    description: "Corporate borewell contractor for construction companies, real estate developers, factories, warehouses, schools, hospitals and hotels. Multi-rig capacity, GST invoicing, safety compliance, project documentation across Chennai and Tamil Nadu.",
    path,
    schemas: [P.breadcrumbSchema(trail), P.faqSchema(corpFaqs), P.serviceSchema({ name: "Corporate & Industrial Borewell Solutions", description: "Multi-rig borewell programs for builders, factories and institutions with full documentation.", url: path })]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Corporate & Industrial",
    title: "Borewell Solutions for Builders, Factories & Institutions",
    sub: "Water infrastructure delivered the way corporate projects require: demand-engineered, safety-compliant, documented, and on schedule. Six rigs mean your timeline never depends on one machine.",
    trail
  });

  html += `
<section class="section">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Who We Serve</span>
      <h2>Built for Organizations That Ask Hard Questions</h2>
    </div>
    <div class="chip-cloud" data-reveal>
      ${["Construction Companies", "Real Estate Developers", "Villa Builders", "Apartment Builders", "Factories", "Warehouses", "Schools", "Colleges", "Hospitals", "Hotels", "Resorts", "Commercial Buildings", "IT Parks", "Industrial Estates"].map((c) => `<span class="chip chip--static">${c}</span>`).join("")}
    </div>
    <div class="card-grid card-grid--3 stagger" style="margin-top:44px">
      <article class="card"><div class="card__icon">${icons.truck}</div><h3>Large-Project Capability</h3><p style="margin-bottom:0">Six rigs, parallel mobilization, and a crew structure sized for multi-bore programs — apartment townships, factory wellfields, campus systems.</p></article>
      <article class="card"><div class="card__icon">${icons.gauge}</div><h3>Demand-Engineered Design</h3><p style="margin-bottom:0">We start from your litres-per-day, not a standard bore size. Bore count, diameter, spacing and pump class all derive from measured demand.</p></article>
      <article class="card"><div class="card__icon">${icons.clock}</div><h3>Timely Execution</h3><p style="margin-bottom:0">Drilling phased to your construction milestones, with fleet redundancy protecting every committed date.</p></article>
      <article class="card"><div class="card__icon">${icons.doc}</div><h3>Documentation &amp; GST</h3><p style="margin-bottom:0">GST invoices, depth logs, yield reports, completion certificates and compliance guidance — an audit-ready dossier on every engagement.</p></article>
      <article class="card"><div class="card__icon">${icons.shield}</div><h3>Safety Practices</h3><p style="margin-bottom:0">PPE, inductions, barricaded exclusion zones and permit-to-work discipline. Comfortable under client EHS supervision.</p></article>
      <article class="card"><div class="card__icon">${icons.wrench}</div><h3>Long-Term Maintenance</h3><p style="margin-bottom:0">AMCs with logged inspections, priority breakdown response and annual reporting keep your water infrastructure a solved problem.</p></article>
    </div>
  </div>
</section>

<section class="section section--navy">
  <div class="container split">
    <div data-reveal="left">
      <span class="kicker">Project Reporting</span>
      <h2>Your Project File Gets Real Data</h2>
      <p>Every corporate engagement closes with a handover dossier:</p>
      <ul class="checklist">
        <li><span class="tick">✓</span><span>Bore-wise depth, diameter and casing logs</span></li>
        <li><span class="tick">✓</span><span>Measured sustained-yield reports (not first-flush claims)</span></li>
        <li><span class="tick">✓</span><span>Water quality lab results where commissioned</span></li>
        <li><span class="tick">✓</span><span>Pump specifications, settings and protection systems</span></li>
        <li><span class="tick">✓</span><span>GST invoice and completion certificate</span></li>
        <li><span class="tick">✓</span><span>Maintenance schedule and AMC proposal</span></li>
      </ul>
    </div>
    <div data-reveal="right">
      ${P.imagePlaceholder("Corporate Site Work", "Rig at a large project — apartment tower / factory shed under construction in frame", "4x3")}
    </div>
  </div>
</section>

<section class="section section--sand">
  <div class="container container--narrow">
    <div class="section-head" data-reveal>
      <span class="kicker">Corporate Enquiry</span>
      <h2>Send Us Your Requirement</h2>
      <p>Share your project's location and water demand — we respond with a demand-engineered proposal, typically within one business day.</p>
    </div>
    <div class="form-card" data-reveal>
      <form data-lead-form data-wa="${cfg.business.whatsapp}" novalidate>
        <div class="form-grid">
          <div class="form-field"><label for="c-name">Contact Name <span class="req">*</span></label><input id="c-name" name="Name" type="text" required autocomplete="name"></div>
          <div class="form-field"><label for="c-org">Company / Organization <span class="req">*</span></label><input id="c-org" name="Company" type="text" required autocomplete="organization"></div>
          <div class="form-field"><label for="c-phone">Phone Number <span class="req">*</span></label><input id="c-phone" name="Phone" type="tel" required autocomplete="tel"></div>
          <div class="form-field"><label for="c-email">Email</label><input id="c-email" name="Email" type="email" autocomplete="email"></div>
          <div class="form-field"><label for="c-loc">Project Location <span class="req">*</span></label><input id="c-loc" name="Project_Location" type="text" required placeholder="e.g. Oragadam, Maraimalai Nagar"></div>
          <div class="form-field"><label for="c-type">Project Type</label>
            <select id="c-type" name="Project_Type">
              <option>Apartment / Township</option><option>Villa Project</option><option>Factory / Manufacturing</option><option>Warehouse / Logistics</option><option>School / College</option><option>Hospital</option><option>Hotel / Resort</option><option>Commercial Building</option><option>Other</option>
            </select></div>
          <div class="form-field form-field--full"><label for="c-req">Water Requirement / Project Brief</label><textarea id="c-req" name="Requirement" placeholder="Approximate daily water need, number of bores anticipated, timeline…"></textarea></div>
        </div>
        <p style="margin-top:20px"><button class="btn btn--gold btn--lg" type="submit">Submit Corporate Enquiry</button></p>
        <p class="form-note">Submitting opens WhatsApp with your enquiry pre-filled and takes you to a confirmation page. Prefer email? <a href="mailto:${cfg.business.email}">${cfg.business.email}</a></p>
      </form>
    </div>
  </div>
</section>`;

  html += P.faqBlock(corpFaqs, "Corporate Engagement — FAQ");
  html += P.ctaBand({ title: "Have a Project Drawing and a Deadline?", sub: "Speak to us early — water infrastructure planned at design stage costs less and works better than water retrofitted later." });
  html += P.footer();
  return html;
}

// ---------- Industries ----------

function renderIndustries() {
  const path = "/industries/";
  const trail = [{ name: "Home", href: "/" }, { name: "Industries", href: path }];
  const industries = [
    { icon: "factory", name: "Factories & Manufacturing", d: "Process, utility and cooling water engineered from plant demand. SIPCOT, Oragadam, Sriperumbudur and the GST Road belt are weekly territory for our rigs." },
    { icon: "truck", name: "Warehouses & Logistics", d: "Domestic supply plus the fire-reserve capacity licensing and insurance require — sized and documented for the compliance file." },
    { icon: "home", name: "Builders & Developers", d: "Phased multi-bore programs for apartments, villas and townships — curing water from day one, yield reports for buyer handover packs." },
    { icon: "team", name: "Schools & Colleges", d: "Campus water security with safety-conscious crews, vacation-window scheduling and AMCs that keep institutions audit-ready." },
    { icon: "shield", name: "Hospitals & Clinics", d: "Healthcare cannot tolerate supply interruption. Redundant bore planning, quality testing and priority-response maintenance contracts." },
    { icon: "map", name: "Hotels & Resorts", d: "Peak-load design for banquet days and season, salinity-aware drilling on ECR resort properties, and payback math versus tanker spend." },
    { icon: "gauge", name: "IT Parks & Offices", d: "High-occupancy domestic demand with documentation that facility-management companies and audits expect." },
    { icon: "leaf", name: "Farms & Agriculture", d: "Irrigation bores sized from cropping plans with extended yield testing — paddy, orchards, poultry and dairy across the district belts." }
  ];
  let html = P.head({
    title: "Industries We Serve | Borewell Solutions by Sector",
    description: "Borewell solutions by industry: factories, warehouses, builders, schools, hospitals, hotels, IT parks and farms — each with sector-specific water demand engineering.",
    path,
    schemas: [P.breadcrumbSchema(trail), P.localBusinessSchema()]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Industries We Serve",
    title: "Every Sector Has a Different Water Problem",
    sub: "A hospital's redundancy needs, a factory's process demand, a builder's construction schedule and a farm's cropping calendar all shape different bore designs. We speak all of them.",
    trail
  });
  html += `
<section class="section">
  <div class="container">
    <div class="card-grid card-grid--2 stagger">
      ${industries.map((i) => `<article class="card"><div class="card__icon">${icons[i.icon]}</div><h3>${i.name}</h3><p style="margin-bottom:0">${i.d}</p></article>`).join("")}
    </div>
  </div>
</section>
<section class="section section--sand section--tight">
  <div class="container">
    <div class="section-head" data-reveal>
      <span class="kicker">Industrial Corridors</span>
      <h2>Corridor Coverage</h2>
    </div>
    <div class="chip-cloud" data-reveal>
      ${["Mahindra World City", "Ford Industrial Area", "Maraimalai Nagar Industrial Estate", "SIPCOT Industrial Parks", "Oragadam Industrial Corridor", "Sriperumbudur Industrial Corridor", "GST Road Industrial Belt", "SIPCOT Cuddalore", "Sedarapet (Puducherry)"].map((c) => `<span class="chip chip--static">${c}</span>`).join("")}
    </div>
  </div>
</section>`;
  html += P.ctaBand({ title: "Tell Us Your Sector. We'll Talk Numbers.", sub: "Sector-specific proposals with demand engineering, compliance guidance and documented delivery." });
  html += P.footer();
  return html;
}

// ---------- Gallery ----------

function renderGallery() {
  const path = "/gallery/";
  const trail = [{ name: "Home", href: "/" }, { name: "Gallery", href: path }];
  const shots = [
    ["Hero-Grade Site Shot", "Borewell truck drilling at a clean construction site — the signature image", "16x9"],
    ["Rig 1 — Side Angle", "Full side profile, mast raised, clean background", "4x3"],
    ["Rig 1 — Front Angle", "Front 3/4 view showing truck and branding", "4x3"],
    ["Rig 2 — In Action", "Drilling with air/water discharge visible", "4x3"],
    ["Rig 3 — Side Angle", "Brochure-quality side shot", "4x3"],
    ["Rig 4 — Narrow Street", "Compact rig working in a visibly tight street", "4x3"],
    ["Team in Safety Gear", "Operators and helpers, PPE on, candid working shot", "4x3"],
    ["Team Group Photo", "Full crew with a rig — for About page too", "16x9"],
    ["Project: Before Drilling", "Site condition before rig arrival", "4x3"],
    ["Project: During Drilling", "Rig at work, rod string visible", "4x3"],
    ["Project: Water Strike", "Water discharge at strike — the money shot", "4x3"],
    ["Corporate Project", "Rig at an apartment/factory/villa project with structure in frame", "16x9"],
    ["Close-Up: Drilling Pipe", "Rod threads / hammer bit detail", "1x1"],
    ["Close-Up: Compressor", "Compressor unit gauges and hoses", "1x1"],
    ["Close-Up: Water Flow", "Clear water flowing post-flushing", "1x1"],
    ["Close-Up: Casing Pipe", "Casing stack or casing being lowered", "1x1"],
    ["Founder Portrait", "Professional portrait, site backdrop", "3x4"],
    ["Google Reviews Screenshot", "Screenshot of the Google Business review panel", "16x9"],
    ["Drone / Wide Site Image", "Aerial of a drilling site if available", "21x9"],
    ["Pump Installation", "Technician lowering a submersible pump", "4x3"]
  ];
  let html = P.head({
    title: "Gallery | Rigs, Projects & Site Work Photos",
    description: "Photo gallery of Sree Amman Borewells' rigs, drilling projects, team and machinery across Chennai and Tamil Nadu.",
    path,
    schemas: [P.breadcrumbSchema(trail)]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Gallery",
    title: "The Work, In Pictures",
    sub: "Every frame below is a labelled placeholder specifying the exact photo needed — shoot against this list and the gallery (and the whole site) comes alive.",
    trail
  });
  html += `
<section class="section">
  <div class="container">
    <div class="card-grid card-grid--3 stagger">
      ${shots.map(([label, need, ratio]) => P.imagePlaceholder(label, need, ratio)).join("")}
    </div>
    <div class="quick-answer" style="margin-top:44px" data-reveal>
      <span class="quick-answer__badge">Photography Note</span>
      <h3>How to shoot these photos for best results</h3>
      <p>Shoot landscape at the highest resolution available, in daylight (early morning / late afternoon light flatters machinery). Include crew in proper PPE in action shots — safety visibly practised is a selling point for corporate clients. Wipe down rigs before beauty shots. For the hero image, a low-angle shot with the mast raised against sky reads "infrastructure company" instantly.</p>
    </div>
  </div>
</section>`;
  html += P.ctaBand();
  html += P.footer();
  return html;
}

// ---------- Contact ----------

function renderContact() {
  const path = "/contact/";
  const trail = [{ name: "Home", href: "/" }, { name: "Contact", href: path }];
  const contactFaqs = [
    { q: "How fast do you respond to enquiries?", a: "Phone calls are answered during working hours (7 AM – 8 PM, all days). WhatsApp and form enquiries are typically answered within a few hours, corporate enquiries within one business day." },
    { q: "Is the site visit really free?", a: "Yes, within our regular service areas across Chennai and the Tambaram–Chengalpattu corridor. Distant outstation assessments may carry a travel charge that is adjusted against the job if you proceed." },
    { q: "What details should I keep ready when I call?", a: "Your location (a Google Maps pin is ideal), plot/site type, what you need (new bore, cleaning, pump, etc.), and any history — previous bores nearby, their depths, existing pump details. Photos of the site and street access help us come prepared." }
  ];
  let html = P.head({
    title: "Contact Sree Amman Borewells | Request a Free Quote",
    description: "Request a borewell quote — call, WhatsApp or send the enquiry form. Free site assessment across Chennai, Tambaram, Chengalpattu and surrounding corridors.",
    path,
    schemas: [P.breadcrumbSchema(trail), P.localBusinessSchema(), P.faqSchema(contactFaqs)]
  });
  html += P.header(path);
  html += P.pageHero({
    kicker: "Contact / Request Quote",
    title: "Let's Find Your Water",
    sub: "Call for the fastest response, WhatsApp for convenience, or send the form below — every enquiry gets a real answer from the drilling team, not a call centre.",
    trail
  });

  html += `
<section class="section">
  <div class="container" style="display:grid;grid-template-columns:1fr 1.4fr;gap:clamp(28px,4vw,56px);align-items:start">
    <div data-reveal="left">
      <div class="card" style="margin-bottom:20px">
        <h3>Reach Us Directly</h3>
        <div class="site-footer__contact" style="margin:16px 0 4px">
          <a href="tel:${cfg.business.phoneHref}" style="color:var(--navy-800);font-family:var(--font-head);font-weight:600;font-size:1.1rem"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg> ${cfg.business.phone} <span class="ph-tag">replace number</span></a>
          <a href="https://wa.me/${cfg.business.whatsapp}" target="_blank" rel="noopener" style="color:var(--green-700)">WhatsApp: ${cfg.business.phone}</a>
          <a href="mailto:${cfg.business.email}" style="color:var(--ink-600)">${cfg.business.email}</a>
        </div>
        <p style="font-size:0.85rem;color:var(--ink-400);margin:10px 0 0">Working hours: 7 AM – 8 PM, all days.<br>Emergency drilling support available.</p>
      </div>
      <div class="card" style="margin-bottom:20px">
        <h3>Office &amp; Yard</h3>
        <p style="font-size:0.92rem;color:var(--ink-600)">${cfg.business.address.street}, ${cfg.business.address.locality},<br>${cfg.business.address.region} — ${cfg.business.address.postalCode} <span class="ph-tag">replace address</span></p>
        <div class="img-ph img-ph--4x3"><div class="img-ph__frame"><strong>Google Maps Embed</strong><span>Replace with the business's Google Maps embed iframe once the Google Business Profile is live</span></div></div>
        <p style="margin:14px 0 0"><a class="btn btn--ghost btn--sm" href="#" rel="noopener">Get Directions <span class="ph-tag">maps link</span></a></p>
      </div>
      <div class="card">
        <h3>On Google</h3>
        <p style="font-size:0.9rem;color:var(--ink-600)">Find us on Google Business — reviews, photos and service areas.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <a class="btn btn--primary btn--sm" href="#" rel="noopener">View Us on Google <span class="ph-tag">link</span></a>
          <a class="btn btn--ghost btn--sm" href="#" rel="noopener">★ Leave a Review <span class="ph-tag">link</span></a>
        </div>
      </div>
    </div>

    <div class="form-card" data-reveal="right">
      <h2 style="font-size:1.5rem">Request a Quote</h2>
      <p style="color:var(--ink-600);font-size:0.95rem">Fill what you know — we'll ask the rest on a quick call.</p>
      <form data-lead-form data-wa="${cfg.business.whatsapp}" novalidate>
        <div class="form-grid">
          <div class="form-field"><label for="q-name">Name <span class="req">*</span></label><input id="q-name" name="Name" type="text" required autocomplete="name"></div>
          <div class="form-field"><label for="q-phone">Phone Number <span class="req">*</span></label><input id="q-phone" name="Phone" type="tel" required autocomplete="tel"></div>
          <div class="form-field"><label for="q-wa">WhatsApp Number</label><input id="q-wa" name="WhatsApp" type="tel" placeholder="If different from phone"></div>
          <div class="form-field"><label for="q-loc">Preferred Drilling Location <span class="req">*</span></label><input id="q-loc" name="Location" type="text" required placeholder="Area / landmark, e.g. Selaiyur"></div>
          <div class="form-field"><label for="q-service">Service Required</label>
            <select id="q-service" name="Service">
              ${services.map((s) => `<option>${s.name}</option>`).join("")}
              <option>Not sure — need advice</option>
            </select></div>
          <div class="form-field"><label for="q-site">Site Type</label>
            <select id="q-site" name="Site_Type">
              <option>Residential / Individual House</option><option>Villa</option><option>Apartment</option><option>Factory / Industrial</option><option>Farm / Agricultural</option><option>Commercial</option><option>Institution (School/Hospital/etc.)</option>
            </select></div>
          <div class="form-field"><label for="q-req">Approximate Requirement</label><input id="q-req" name="Approx_Requirement" type="text" placeholder="e.g. new 6.5&quot; bore, pump for 600 ft bore"></div>
          <div class="form-field"><label for="q-date">Preferred Date</label><input id="q-date" name="Preferred_Date" type="date"></div>
          <div class="form-field form-field--full"><label for="q-msg">Message</label><textarea id="q-msg" name="Message" placeholder="Anything else — site history, access notes, nearby bore depths…"></textarea></div>
          <div class="form-field form-field--full">
            <label for="q-file">Upload Site Image / Plan (optional)</label>
            <label class="form-upload" for="q-file"><span>Click to attach a site photo or plan (JPG/PNG/PDF)</span><input id="q-file" name="Site_Plan" type="file" accept=".jpg,.jpeg,.png,.pdf" hidden></label>
            <span class="hint">File uploads need a backend/form service — see README. Until then, send files via WhatsApp.</span>
          </div>
        </div>
        <p style="margin-top:22px"><button class="btn btn--gold btn--lg" type="submit">Send Enquiry</button></p>
        <p class="form-note">Submitting opens WhatsApp with your details pre-filled (so the lead reaches us instantly) and shows a confirmation page. Your information is used only to respond to this enquiry.</p>
      </form>
    </div>
  </div>
</section>
<style>@media (max-width: 900px){ .section .container[style*="grid-template-columns:1fr 1.4fr"]{grid-template-columns:1fr !important} }</style>`;

  html += P.faqBlock(contactFaqs, "Before You Call");
  html += P.footer();
  return html;
}

// ---------- Thank you ----------

function renderThankYou() {
  const path = "/thank-you/";
  let html = P.head({
    title: "Thank You | Sree Amman Borewells",
    description: "Your enquiry has been received. The Sree Amman Borewells team will contact you shortly.",
    path,
    schemas: []
  });
  // noindex the thank-you page
  html = html.replace('<meta name="robots" content="index, follow">', '<meta name="robots" content="noindex, follow">');
  html += P.header(path);
  html += `
<section class="section" style="min-height:55vh;display:flex;align-items:center">
  <div class="container container--narrow text-center">
    <div data-reveal style="margin:0 auto 22px;width:76px;height:76px;border-radius:50%;display:grid;place-items:center;background:rgba(30,107,79,0.1);color:var(--green-700)">
      <svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
    <h1 data-reveal style="font-size:clamp(1.8rem,3.4vw,2.6rem)">Enquiry Received. We're On It.</h1>
    <p class="lead" data-reveal>Our team typically responds within a few hours during working time (7 AM – 8 PM). For anything urgent, call us directly at <a href="tel:${cfg.business.phoneHref}"><strong>${cfg.business.phone}</strong></a>.</p>
    <div data-reveal style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:26px">
      <a class="btn btn--primary" href="/">Back to Home</a>
      <a class="btn btn--ghost" href="/blog/">Read the Knowledge Center</a>
    </div>
  </div>
</section>`;
  html += P.footer();
  return html;
}

module.exports = { renderAbout, renderCorporate, renderIndustries, renderGallery, renderContact, renderThankYou };
