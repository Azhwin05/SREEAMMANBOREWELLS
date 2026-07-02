// ============================================================
// Service pages — each entry renders a full SEO-ready page at
// /services/<slug>/ with Service + FAQ + Breadcrumb schema.
// ============================================================

module.exports = [
  {
    slug: "borewell-drilling",
    name: "Borewell Drilling",
    short: "End-to-end borewell drilling for homes, plots, farms and commercial sites — from point selection to yield check.",
    icon: "drill",
    seoTitle: "Borewell Drilling in Chennai & Tamil Nadu | Sree Amman Borewells",
    seoDescription: "Professional borewell drilling in Chennai, Tambaram, Chengalpattu and across Tamil Nadu. 6 rigs, drilling up to 1500 ft, transparent per-foot pricing. Call for a free site assessment.",
    h1: "Borewell Drilling Services in Chennai & Tamil Nadu",
    intro: "Borewell drilling is the core of what we do. Sree Amman Borewells operates six hydraulic and DTH (down-the-hole) rigs capable of drilling 4.5\", 5\", 6.5\" and larger diameter bores through clay, sand, weathered rock and hard granite. Whether it is a 40x60 residential plot in Selaiyur or a multi-acre factory site on the GST Road industrial belt, our crew handles point selection support, drilling, casing, flushing and yield verification as one accountable package.",
    quickAnswer: {
      q: "What is borewell drilling?",
      a: "Borewell drilling is the process of boring a narrow, deep hole into the ground — typically 4.5 to 12 inches wide and 100 to 1500 feet deep — to reach underground aquifers, then installing casing pipe to keep the bore stable so water can be pumped out for household, agricultural or industrial use."
    },
    whoNeeds: [
      "Homeowners building on a new plot without a metro water connection",
      "Builders who need an assured water source before construction starts",
      "Factories and warehouses with daily process or utility water demand",
      "Farm owners who need irrigation independent of seasonal supply",
      "Schools, hospitals and hotels that cannot afford water interruptions"
    ],
    process: [
      { t: "Site Visit & Assessment", d: "Our team inspects the plot, checks access for the rig, studies nearby bore history and hydrogeology." },
      { t: "Bore Point Finalization", d: "We help finalize the drilling point with groundwater survey input and practical spacing rules." },
      { t: "Rig Mobilization & Drilling", d: "The right rig for your soil profile is mobilized. Drilling typically completes within a single day." },
      { t: "Casing Installation", d: "PVC or MS casing is installed to the required depth to prevent collapse and contamination." },
      { t: "Flushing & Cleaning", d: "Compressed air flushing removes slurry and cuttings until the water runs clear." },
      { t: "Yield Check", d: "We verify water yield on the spot with an air-lift test and record the depth of water zones." },
      { t: "Pump Guidance", d: "Based on measured yield and depth, we recommend and can install the right pump." }
    ],
    benefits: [
      { t: "One-day completion in most soils", d: "With rigs matched to the local strata, most residential bores in the Tambaram–Chengalpattu belt finish within a day." },
      { t: "Transparent per-foot pricing", d: "Rate per foot, casing charges and flushing are quoted upfront in writing — no surprises after drilling starts." },
      { t: "Depth honesty", d: "You or your representative can verify the drilled depth by rod count on site. We encourage it." },
      { t: "Local strata knowledge", d: "Thousands of bores across South Chennai give us real data on where water zones sit in each area." }
    ],
    problems: [
      "Plot has no municipal water connection or unreliable tanker supply",
      "Existing open well has dried up or turned saline",
      "Construction cannot begin without a curing-water source",
      "Previous contractor abandoned an incomplete or collapsed bore"
    ],
    faqs: [
      { q: "How much does borewell drilling cost in Chennai?", a: "Borewell drilling in Chennai is typically charged per foot, with slab rates that increase with depth. Costs vary with bore diameter, casing length, and soil/rock conditions. Sree Amman Borewells provides a written per-foot quote after a free site assessment — call +91 98765 43210 for current rates for your area." },
      { q: "How long does borewell drilling take?", a: "Most residential borewells in the Chennai region are completed in a single day (4–8 hours of drilling). Deeper bores beyond 800 ft, or sites with very hard rock, may take up to two days. Rig mobilization is usually possible within 24–72 hours of confirmation." },
      { q: "Do I need government permission to drill a borewell in Tamil Nadu?", a: "In Chennai Metropolitan Area and notified blocks, borewell registration with the local body / TWAD is required under the Tamil Nadu Groundwater Act. We guide you through the documentation needed for your location as part of our service." },
      { q: "What diameter borewell should I choose?", a: "Most homes use a 4.5\" or 5\" bore. Apartments, commercial buildings and farms typically need 6.5\", and industrial or high-yield bores may be larger. The right choice depends on expected water demand and the pump you plan to install — we advise during the site visit." },
      { q: "Will you tell me the actual depth drilled?", a: "Yes. Depth is verifiable by counting drill rods on site, and we encourage customers to be present during drilling. Our invoice states the exact drilled depth, casing depth and diameter." }
    ],
    related: ["deep-borewell-drilling", "residential-borewell", "pump-installation", "yield-testing"]
  },

  {
    slug: "deep-borewell-drilling",
    name: "Deep Borewell Drilling",
    short: "High-capacity rigs for 800–1500 ft bores through hard rock — for areas where shallow aquifers have depleted.",
    icon: "depth",
    seoTitle: "Deep Borewell Drilling up to 1500 ft | Chennai & Tamil Nadu",
    seoDescription: "Deep borewell drilling from 800 to 1500 feet in Chennai, Chengalpattu and Tamil Nadu. High-pressure DTH rigs for hard granite. Free depth advice based on local aquifer data.",
    h1: "Deep Borewell Drilling — 800 to 1500 Feet",
    intro: "Across much of South Chennai and the Tambaram–Chengalpattu corridor, shallow aquifers have depleted after years of extraction. Reliable water now often sits in deep fractured granite — beyond the reach of small rigs. Our high-pressure DTH rigs with heavy-duty compressors are built for exactly this: sustained drilling through hard rock to 1000, 1200 and up to 1500 feet, with the air capacity to lift cuttings and water from that depth.",
    quickAnswer: {
      q: "How deep should a borewell be?",
      a: "In the Chennai region, residential borewells commonly strike usable water between 300 and 700 feet, while areas with depleted shallow aquifers — parts of Medavakkam, Sembakkam, Selaiyur and the OMR belt — may need 800 to 1200 feet. The right depth depends on your locality's aquifer profile; a contractor with local drilling history can predict it far better than a generic rule."
    },
    whoNeeds: [
      "Areas where neighbouring bores at 400–600 ft have failed or turned seasonal",
      "Apartment projects that need year-round yield security",
      "Industries with high daily draw that shallow bores cannot sustain",
      "Farms in hard-rock terrain (Vandalur–Chengalpattu–Thirukazhukundram belt)",
      "Sites where a previous rig refused or abandoned the job midway"
    ],
    process: [
      { t: "Aquifer History Review", d: "We check depth and yield data from our past bores near your site to set a realistic target depth." },
      { t: "Rig Selection", d: "Deep bores need high-pressure compressors and heavier hammers — we assign the rig rated for the target depth." },
      { t: "Staged Drilling", d: "Drilling proceeds in stages with casing through overburden, then open-hole drilling in rock." },
      { t: "Water Zone Logging", d: "Every water strike depth and estimated yield is recorded as drilling progresses." },
      { t: "Air-Lift Yield Test", d: "At final depth we run an extended air-lift test to confirm sustainable yield." },
      { t: "Deep-Well Pump Advice", d: "We specify the submersible pump, cable and pipe rated for the final depth and yield." }
    ],
    benefits: [
      { t: "Rigs that don't turn back", d: "Underpowered rigs abandon deep bores when the hammer slows in hard granite. Our compressors are rated for 1500 ft." },
      { t: "Realistic depth targets", d: "We quote a target depth from local data — not a number designed to inflate the bill." },
      { t: "Zone-wise water log", d: "You receive the depths where water was struck, which matters for pump placement and future maintenance." },
      { t: "Lower failure risk", d: "Deep fractured-rock aquifers are far less affected by summer depletion than shallow sandy zones." }
    ],
    problems: [
      "Existing 400–600 ft bore yields only in monsoon months",
      "Multiple failed shallow bores on the same plot",
      "High-demand project in a hard-rock zone",
      "Water turned saline in shallow aquifer near lake/marsh areas"
    ],
    faqs: [
      { q: "Is a deeper borewell always better?", a: "No. Beyond the productive fracture zones, extra depth adds cost without adding water. The goal is to reach the reliable deep aquifer for your area — which we estimate from nearby drilling history — and stop at the depth where sustained yield is confirmed." },
      { q: "Can any rig drill to 1500 feet?", a: "No. Depth capacity depends on compressor pressure and hammer size. Many rigs in the market are practical only to 600–800 ft. Sree Amman Borewells operates high-pressure rigs specifically maintained for 1000–1500 ft drilling." },
      { q: "What does deep borewell drilling cost?", a: "Deep bores are priced in per-foot slabs that step up with depth, reflecting higher compressor load and bit wear. We provide the full slab table in writing before drilling so the total is predictable at every possible final depth." },
      { q: "Which pump works for a 1000 ft borewell?", a: "Deep bores need high-head submersible pumps (typically 30–60 stages depending on water level and required flow), with appropriately rated cable and riser pipe. We size the pump from the measured yield and standing water level, not guesswork." }
    ],
    related: ["borewell-drilling", "industrial-borewell", "pump-installation", "yield-testing"]
  },

  {
    slug: "industrial-borewell",
    name: "Industrial Borewell Drilling",
    short: "High-yield bores for factories, warehouses and industrial parks — with documentation, GST invoicing and safety compliance.",
    icon: "factory",
    seoTitle: "Industrial Borewell Contractor | Chennai, SIPCOT, Oragadam, Sriperumbudur",
    seoDescription: "Industrial borewell drilling for factories, warehouses and industrial parks across Chennai, Maraimalai Nagar, SIPCOT, Oragadam and Sriperumbudur. GST invoicing, safety compliance, project documentation.",
    h1: "Industrial Borewell Drilling for Factories & Industrial Parks",
    intro: "Industrial water demand is a different engineering problem from a house bore. Process water, cooling, boiler feed, washing lines and fire reserves need assured daily volumes — and plant managers need documentation, safety compliance and invoices that pass audit. Sree Amman Borewells drills high-yield industrial bores across the GST Road industrial belt, Maraimalai Nagar Industrial Estate, SIPCOT parks, Oragadam and the Sriperumbudur corridor, with a workflow built for corporate procurement.",
    quickAnswer: {
      q: "Which borewell company is best for industrial projects?",
      a: "For industrial projects, choose a contractor with multiple heavy rigs (so your schedule doesn't depend on one machine), documented safety practices, GST invoicing, yield testing with recorded data, and references from factory or builder clients. Sree Amman Borewells operates six rigs and serves industrial clients across the GST Road, SIPCOT and Oragadam belts with full project documentation."
    },
    whoNeeds: [
      "Manufacturing units needing process and utility water",
      "Warehouses and logistics parks (domestic + fire reserve demand)",
      "Food, pharma and textile units with quality-sensitive water needs",
      "Construction of new industrial sheds needing curing water on day one",
      "Facilities replacing costly tanker dependence with owned supply"
    ],
    process: [
      { t: "Demand Assessment", d: "We start from your required LPD/LPH, not from a standard bore size — demand decides diameter and count." },
      { t: "Site & Hydro Survey", d: "Point selection considering plant layout, future expansion, statutory setbacks and aquifer data." },
      { t: "Compliance & Documentation", d: "Support for groundwater NOC/registration paperwork applicable to your block and industry." },
      { t: "Drilling & Casing", d: "6.5\"–12\" bores with MS/PVC casing engineered to strata; multiple bores sequenced to your project plan." },
      { t: "Yield Test & Report", d: "Measured air-lift or V-notch yield test with a written report for your project records." },
      { t: "Pumping System", d: "Submersible pump selection, panel, cabling and integration guidance with your utility team." },
      { t: "Handover Dossier", d: "Depth log, casing details, yield data, warranty terms and GST invoice — audit-ready." }
    ],
    benefits: [
      { t: "Six-rig fleet", d: "Parallel mobilization for multi-bore projects; a breakdown never stalls your schedule." },
      { t: "Audit-ready paperwork", d: "GST invoices, work completion reports, measured yield data and material specifications." },
      { t: "Safety-first crews", d: "PPE, barricading, marked exclusion zones and toolbox talks on every industrial site." },
      { t: "Maintenance support", d: "Annual maintenance, cleaning and yield-restoration service after handover." }
    ],
    problems: [
      "Tanker water costs eating into plant operating budgets",
      "Production risk from unreliable or seasonal water supply",
      "New plant construction blocked without an assured water source",
      "Fire-fighting reserve requirements for licensing and insurance"
    ],
    faqs: [
      { q: "Can you drill inside an operating factory?", a: "Yes. We routinely work in live industrial premises with confined access, safety inductions, barricaded work zones and scheduling around production shifts. Rig access needs roughly a 4m-wide path and overhead clearance, which we verify during the site survey." },
      { q: "Do you provide GST invoices and work completion documentation?", a: "Yes. Every industrial engagement includes a GST invoice, depth and casing log, yield test results and a work completion report suitable for audits, project files and statutory records." },
      { q: "How many borewells does a factory need?", a: "It depends on daily demand and the sustainable yield per bore in your locality. Rather than one oversized bore, many plants are better served by two or more bores spaced correctly — which also builds redundancy. We size this from your LPD figure during assessment." },
      { q: "Do you serve SIPCOT and Oragadam industrial parks?", a: "Yes. We regularly work across SIPCOT industrial parks, Maraimalai Nagar Industrial Estate, Oragadam, Sriperumbudur, Mahindra World City and the Ford industrial area, and are familiar with the access and compliance formalities of these parks." }
    ],
    related: ["deep-borewell-drilling", "yield-testing", "pump-installation", "borewell-maintenance"]
  },

  {
    slug: "residential-borewell",
    name: "Residential Borewell",
    short: "Right-sized bores for independent homes, villas and apartment buildings — clean sites, honest depth, working water.",
    icon: "home",
    seoTitle: "Residential Borewell Drilling | Homes, Villas & Apartments in Chennai",
    seoDescription: "Residential borewell drilling for homes, villas and apartments in Tambaram, Selaiyur, Medavakkam, Chromepet and across Chennai. Single-day drilling, clean sites, honest pricing.",
    h1: "Residential Borewell Drilling for Homes, Villas & Apartments",
    intro: "A house bore is usually drilled once in the life of the building — it has to be done right the first time. We drill residential borewells across the Tambaram–Chengalpattu corridor and greater South Chennai: compact 40-foot plots in Chitlapakkam, villa rows in Urapakkam, and apartment blocks in Medavakkam. Our crews are used to tight-street access, careful slurry management so your neighbours stay friendly, and finishing the job — drilling, casing, flushing, capping — in a single visit wherever the strata allows.",
    quickAnswer: {
      q: "What should a homeowner check before drilling a borewell?",
      a: "Check four things: (1) rig access — a clear path about 4m wide to the drilling point; (2) point placement — safe distance from the septic tank, foundation and boundary; (3) the contractor's written per-foot rate including casing and flushing; and (4) local registration requirements under the Tamil Nadu Groundwater Act. A good contractor verifies all four during a free site visit."
    },
    whoNeeds: [
      "New house construction that needs curing water before building starts",
      "Homes facing metro water shortage or costly tanker dependence",
      "Villas and farmhouses with garden and domestic demand",
      "Apartment associations replacing a failed or low-yield old bore",
      "Plot owners wanting a bore before construction (best time to drill)"
    ],
    process: [
      { t: "Free Site Visit", d: "We check plot access, neighbouring bore depths and utility lines, and suggest the best point." },
      { t: "Written Quote", d: "Per-foot rate, casing rate and flushing — everything in writing before the rig arrives." },
      { t: "Single-Day Drilling", d: "For typical depths in this region, drilling and casing complete the same day." },
      { t: "Flushing & Capping", d: "Bore is flushed clean and securely capped — critical for child safety on open plots." },
      { t: "Yield Check & Report", d: "Air-lift yield estimate and water-zone depths shared before the crew leaves." },
      { t: "Pump Installation", d: "Optional same-week submersible or jet pump installation with warranty." }
    ],
    benefits: [
      { t: "Tight-access capability", d: "Compact rigs for narrow streets and small plots common in Chitlapakkam, Selaiyur and Hasthinapuram." },
      { t: "Clean-site discipline", d: "Slurry channelled and cleared; we leave the plot usable, not a swamp." },
      { t: "Child-safe capping", d: "Every bore is capped and collared before we leave site — no exceptions." },
      { t: "Honest depth billing", d: "Count the rods yourself. Our reputation in these neighbourhoods is our marketing." }
    ],
    problems: [
      "Tanker dependence costing thousands every month",
      "Old bore dried up or motor running dry in summer",
      "New construction stalled for want of curing water",
      "Low pressure and salty water from shallow old wells"
    ],
    faqs: [
      { q: "Where should the borewell be located on my plot?", a: "Away from the septic tank/soak pit (ideally 15m+), clear of the building foundation and compound wall footing, accessible for a future pump-repair tripod, and reachable by the rig. During the free site visit we mark the point balancing all four factors with groundwater considerations." },
      { q: "Can you drill on a small plot or narrow street?", a: "Usually yes. Our smaller rigs work in streets where large trucks cannot enter, and need roughly a 3.5–4m access path. Share a photo of the street and gate on WhatsApp and we will confirm feasibility the same day." },
      { q: "When is the best time to drill a residential borewell?", a: "Before construction begins — access is easiest and the bore supplies curing water for the build. Seasonally, drilling in late summer (April–July) reveals the true low-water-table yield, so a bore that performs then will perform year-round." },
      { q: "Do apartments need a different type of borewell?", a: "Apartments typically need a 6.5\" bore for higher-capacity submersible pumps, and often benefit from yield testing to plan overhead tank filling cycles. We handle both, plus association documentation and GST invoicing." }
    ],
    related: ["borewell-drilling", "pump-installation", "borewell-cleaning", "borewell-recharging"]
  },

  {
    slug: "agricultural-borewell",
    name: "Agricultural Borewell",
    short: "Irrigation bores engineered for sustained draw — for farms, orchards, poultry and dairy units across Tamil Nadu.",
    icon: "leaf",
    seoTitle: "Agricultural Borewell Drilling for Farms | Tamil Nadu & Chengalpattu",
    seoDescription: "Agricultural borewell drilling for farms, orchards, poultry and dairy units across Chengalpattu, Villupuram, Kanchipuram and Tamil Nadu. High-yield bores sized for irrigation demand.",
    h1: "Agricultural Borewell Drilling for Farms & Irrigation",
    intro: "Irrigation is a volume game: a farm bore is judged by how many hours a day it can sustain the pump, season after season. We drill agricultural borewells across the Chengalpattu, Thirukazhukundram, Melmaruvathur and Acharapakkam belts and wider Tamil Nadu — for paddy and vegetable farms, orchards, nurseries, poultry sheds and dairy units. Our advice starts from your cropping plan and horsepower, and ends at a bore that feeds it reliably.",
    quickAnswer: {
      q: "What size borewell is best for agriculture?",
      a: "Most farm bores in Tamil Nadu are 6.5 inch diameter, which accommodates the 5–15 HP submersible pumps typical for irrigation. The more important variables are depth (reaching a zone that sustains multi-hour pumping) and verified yield — a farm bore should be sized from required litres per hour for your crop area, not from a standard template."
    },
    whoNeeds: [
      "Paddy, groundnut and vegetable farms needing dependable irrigation",
      "Orchards, coconut groves and nurseries with drip systems",
      "Poultry, dairy and goat farms with daily washing/drinking demand",
      "Farmhouses and weekend farms around Chengalpattu and ECR",
      "Farms replacing dried open wells or failed shallow bores"
    ],
    process: [
      { t: "Cropping & Demand Review", d: "Acreage, crop pattern and pump HP determine the yield target before we discuss depth." },
      { t: "Point Selection", d: "Survey-supported point selection, respecting spacing from existing wells and field layout." },
      { t: "Drilling & Casing", d: "Typically 6.5\" bores, cased through the overburden, drilled to the sustainable-yield zone." },
      { t: "Extended Yield Test", d: "Farm bores get a longer air-lift test — irrigation needs sustained yield, not a first-flush burst." },
      { t: "Pump & Delivery Setup", d: "Submersible pump sizing for your head and flow, with guidance on starter and cable runs." },
      { t: "Seasonal Support", d: "Yield-drop diagnostics, cleaning and deepening advice across seasons." }
    ],
    benefits: [
      { t: "Sized from crop demand", d: "We calculate required LPH from your acreage and crop before recommending depth and diameter." },
      { t: "Rigs that reach farm plots", d: "Off-road capable rigs for field access without laying expensive temporary roads." },
      { t: "Sustained-yield focus", d: "Extended testing filters out bores that would fade after an hour of pumping." },
      { t: "Electrification guidance", d: "Practical advice on TNEB agricultural connections, starters and protection for remote pumps." }
    ],
    problems: [
      "Open well dries by February, cutting the second crop",
      "Existing bore can't sustain the drip system for full cycles",
      "New farm purchase with no water source developed",
      "Livestock units needing assured daily washing water"
    ],
    faqs: [
      { q: "Is there subsidy support for agricultural borewells in Tamil Nadu?", a: "Various state schemes periodically support farm water infrastructure (drip irrigation, pump sets, and in some categories well/bore development). Eligibility changes by scheme and district — check with your block Agricultural Office; we provide the quotations and completion documentation those applications need." },
      { q: "How deep are farm borewells in the Chengalpattu region?", a: "It varies with terrain: tank-fed plains may strike sustainable water at 250–500 ft, while hard-rock stretches toward Thirukazhukundram and Melmaruvathur can need 600–1000 ft. We quote a realistic target from bores we have drilled nearby." },
      { q: "Can one borewell irrigate 5 acres?", a: "Sometimes — it depends on crop water demand and the bore's sustained yield. A bore yielding 3,000–5,000 LPH with drip irrigation can cover several acres of orchard or vegetables, while flood-irrigated paddy needs much more. We calculate this before you spend on drilling." },
      { q: "Do you drill in remote field locations?", a: "Yes. Our rigs handle field tracks and unpaved access in dry conditions. In monsoon months, field access may need to wait for the ground to firm up — we schedule around it." }
    ],
    related: ["deep-borewell-drilling", "yield-testing", "pump-installation", "borewell-recharging"]
  },

  {
    slug: "borewell-cleaning",
    name: "Borewell Cleaning",
    short: "Restore yield from silted, aged or contaminated bores with high-pressure air cleaning and debris removal.",
    icon: "clean",
    seoTitle: "Borewell Cleaning Services in Chennai | Restore Water Yield",
    seoDescription: "Borewell cleaning in Chennai, Tambaram and Chengalpattu. Remove silt, sand and blockages with high-pressure compressor cleaning. Restore your borewell's original yield.",
    h1: "Borewell Cleaning — Restore Your Bore's Original Yield",
    intro: "Borewells age. Silt settles at the bottom, fine sand packs into fracture zones, iron bacteria and scale coat the casing, and yield quietly drops year after year — until one summer the pump starts sucking air. Professional cleaning removes accumulated silt and debris with high-pressure compressed air, reopening the water entries and often restoring most of the original yield at a fraction of the cost of a new bore.",
    quickAnswer: {
      q: "How do I know my borewell needs cleaning?",
      a: "Typical signs: water yield has visibly dropped compared to earlier years, the pump runs longer to fill the same tank, water arrives muddy or with sand after the pump starts, or the pump trips on dry-run more often in summer. If the bore is more than 5 years old and has never been cleaned, cleaning is usually the first remedy to try — well before considering a new bore."
    },
    whoNeeds: [
      "Homes where tank-filling time has doubled over the years",
      "Bores delivering sandy or muddy water after pump start",
      "Apartments with rising dry-run trips in summer",
      "Farms whose bore no longer sustains full irrigation cycles",
      "Buyers of old properties wanting the existing bore revived"
    ],
    process: [
      { t: "Pump Removal", d: "Existing submersible/jet pump is safely pulled out and inspected." },
      { t: "Depth Sounding", d: "We measure current depth against original records to quantify silt accumulation." },
      { t: "High-Pressure Air Cleaning", d: "Compressor airlifts silt, sand and debris from the bottom and agitates clogged zones." },
      { t: "Repeat Flushing", d: "Cycles continue until discharge runs clear and depth is restored close to original." },
      { t: "Yield Re-check", d: "Post-cleaning air-lift test confirms the recovered yield." },
      { t: "Pump Refit", d: "Pump is reinstalled — with depth setting corrected if silt had raised the bottom." }
    ],
    benefits: [
      { t: "Fraction of a new bore's cost", d: "Cleaning typically costs a small percentage of drilling fresh — always worth trying first." },
      { t: "Same-day service", d: "Most residential cleanings finish in a few hours, pump-out to pump-back." },
      { t: "Measured results", d: "Before/after depth and yield readings show exactly what the cleaning recovered." },
      { t: "Pump health bonus", d: "Removing sand exposure extends the life of your pump's impellers and bearings." }
    ],
    problems: [
      "Yield decline in bores over 5 years old",
      "Sand or silt in delivered water damaging pumps and taps",
      "Pump dry-run tripping though the aquifer hasn't failed",
      "Reviving bores idle for years in purchased properties"
    ],
    faqs: [
      { q: "How often should a borewell be cleaned?", a: "As a rule of thumb, every 3–5 years for bores in sandy or silty strata, and whenever you notice yield drop or sand in the water. Bores in clean hard-rock zones can go longer between cleanings." },
      { q: "Can cleaning revive a completely dry borewell?", a: "If the aquifer itself has depleted, cleaning cannot create water. But many 'dry' bores are actually silted or clogged — cleaning restores those. Depth sounding tells us which case yours is before you spend on the full service." },
      { q: "Will cleaning damage the casing or bore?", a: "No — compressed-air cleaning is non-destructive when done with proper technique. Our operators regulate pressure appropriately for PVC-cased bores, which need gentler handling than MS casing." },
      { q: "Do you also service the pump while it's out?", a: "Yes. Since the pump must come out anyway, it's the ideal time for impeller inspection, cable check and any servicing — we offer it as an add-on so you save a separate call-out." }
    ],
    related: ["borewell-flushing", "compressor-cleaning", "borewell-maintenance", "pump-installation"]
  },

  {
    slug: "borewell-flushing",
    name: "Borewell Flushing",
    short: "Post-drilling and periodic flushing to clear slurry, rock dust and fine sand for clear, pump-safe water.",
    icon: "flush",
    seoTitle: "Borewell Flushing Services | Chennai, Tambaram & Chengalpattu",
    seoDescription: "Professional borewell flushing in Chennai and the Tambaram–Chengalpattu belt. Clear drilling slurry, rock dust and fine sand for clean, pump-safe water.",
    h1: "Borewell Flushing — Clear Water, Protected Pumps",
    intro: "Flushing is the step that turns a freshly drilled hole into a usable water source — and the periodic maintenance that keeps older bores delivering clear water. Using high-volume compressed air, we airlift drilling slurry, rock dust and fine sand out of the bore until discharge runs clean. Skipping or shortening this step is why many new bores deliver muddy water for months and destroy pumps early; we treat it as a non-negotiable part of every drilling job and offer it as a standalone service for bores drilled by others.",
    quickAnswer: {
      q: "Why is my new borewell giving muddy water?",
      a: "A new borewell delivers muddy water when drilling slurry and rock fines were not fully flushed out before the pump was installed. The remedy is a proper compressor flushing session — high-volume air lifts the remaining fines out of the bore until the discharge runs clear, after which the water stays clean and the pump stops grinding abrasive sand."
    },
    whoNeeds: [
      "Newly drilled bores (flushing is mandatory before pump installation)",
      "Bores delivering muddy or cloudy water",
      "Bores drilled by another contractor who skipped proper flushing",
      "Bores unused for long periods being brought back into service",
      "Pre-pump-installation preparation for old bores"
    ],
    process: [
      { t: "Discharge Assessment", d: "We check current water clarity and estimate the fines load in the bore." },
      { t: "Compressor Setup", d: "Airline lowered in stages to lift water and suspended solids from progressively deeper zones." },
      { t: "Staged Air-Lift", d: "Flushing proceeds bottom-up in cycles, letting each zone's fines clear before moving on." },
      { t: "Clarity Verification", d: "We continue until discharge runs visibly clear in a settling test — not just 'better'." },
      { t: "Yield Reading", d: "Flushing doubles as an air-lift yield measurement, recorded for your file." }
    ],
    benefits: [
      { t: "Pump protection", d: "Sand is the #1 killer of submersible impellers; flushed bores dramatically extend pump life." },
      { t: "True yield revealed", d: "A choked bore under-reports its yield — flushing shows what the bore can actually deliver." },
      { t: "Usable water immediately", d: "Clear water for construction curing or domestic use straight after the session." },
      { t: "Honest verdicts", d: "If flushing won't fix your problem (casing breach, aquifer decline), we say so on the spot." }
    ],
    problems: [
      "Muddy first-water from newly drilled bores",
      "Sediment damage to pumps and storage tanks",
      "Cloudy water returning after every monsoon",
      "Reduced flow from fines-clogged water entries"
    ],
    faqs: [
      { q: "How long does borewell flushing take?", a: "A typical residential flushing session runs 1–3 hours depending on depth and how much fine material is in the bore. Heavily silted or long-idle bores may need extended or repeat sessions, which we advise after the first hour's progress." },
      { q: "Is flushing the same as borewell cleaning?", a: "They overlap but differ in intent: flushing clears suspended fines and slurry (typically newer bores), while cleaning targets accumulated bottom silt and clogged zones in older bores, usually with the pump removed and depth sounding done. We recommend the right one after assessing your bore." },
      { q: "How soon after drilling can the pump be installed?", a: "Immediately after proper flushing — same day in most cases. Installing a pump into an unflushed bore is the costliest shortcut in this industry; abrasive fines will grind the impellers within months." }
    ],
    related: ["borewell-cleaning", "compressor-cleaning", "pump-installation", "yield-testing"]
  },

  {
    slug: "compressor-cleaning",
    name: "Compressor Cleaning",
    short: "Heavy-duty compressor service to clear stubborn blockages, revive weak bores and lift packed sediment.",
    icon: "compressor",
    seoTitle: "Borewell Compressor Cleaning | High-Pressure Service in Chennai",
    seoDescription: "High-pressure borewell compressor cleaning across Chennai and Chengalpattu. Clear stubborn blockages, packed sediment and revive weak borewells.",
    h1: "Compressor Cleaning for Stubborn & Weak Borewells",
    intro: "Some bores need more than routine flushing: sediment packed hard over a decade, collapsed fines bridging the bore, iron-bacteria sludge, or debris dropped into an uncapped well. Our high-pressure, high-CFM compressors — the same units that support our 1500 ft drilling rigs — deliver the sustained air volume needed to break up and lift stubborn material that smaller service compressors simply churn in place.",
    quickAnswer: {
      q: "What is compressor cleaning of a borewell?",
      a: "Compressor cleaning uses a high-pressure air compressor to blast compressed air deep into a borewell, breaking up packed silt, sediment bridges and debris, then airlifting the loosened material to the surface. It is the standard remedy for bores with heavy blockages that routine flushing cannot clear, and often restores bores written off as failed."
    },
    whoNeeds: [
      "Bores that failed to improve after basic flushing",
      "Decade-old bores never professionally cleaned",
      "Wells with dropped objects or debris (uncapped bores)",
      "Weak bores being evaluated before a re-drilling decision",
      "Apartment/commercial bores with heavy sediment load"
    ],
    process: [
      { t: "Blockage Diagnosis", d: "Depth sounding locates the obstruction or sediment level versus original bore depth." },
      { t: "High-CFM Setup", d: "Rig-grade compressor and drop pipe positioned for maximum lift at the blockage depth." },
      { t: "Pulse & Lift Cycles", d: "Air pulses break the packed material; sustained airflow lifts it out in stages." },
      { t: "Progress Sounding", d: "Depth re-measured between cycles so you see recovery in numbers, not promises." },
      { t: "Final Flush & Test", d: "Clean-water flush and yield check close out the job with recorded results." }
    ],
    benefits: [
      { t: "Rig-grade equipment", d: "Compressors sized for 1500 ft drilling have headroom that service-van units lack." },
      { t: "Saves write-off bores", d: "Many 'failed' bores are blocked, not dry — a fraction of re-drilling cost recovers them." },
      { t: "Measured recovery", d: "Before/after depth and yield figures document exactly what was achieved." },
      { t: "Straight answers", d: "If sounding shows the bore is truly beyond recovery, we tell you before you spend." }
    ],
    problems: [
      "Bore blocked by collapsed fines or sediment bridge",
      "Objects dropped into uncapped borewells",
      "Severely reduced flow unresponsive to normal flushing",
      "Pre-purchase revival assessment of old property bores"
    ],
    faqs: [
      { q: "Can compressor cleaning fix a collapsed borewell?", a: "It depends on what 'collapsed' means. Sediment bridges and packed fines — the most common case — usually clear with high-CFM compressor work. A true casing collapse or caved open-hole section may not be recoverable; depth sounding tells us which situation you have before major spend." },
      { q: "How is this different from regular borewell cleaning?", a: "Regular cleaning handles normal silt accumulation with moderate air pressure. Compressor cleaning applies rig-grade air volume and pressure for stubborn blockages — packed sediment, bridged fines, debris — that regular service equipment cannot lift. It's the escalation step when normal cleaning falls short." },
      { q: "Is high-pressure air safe for PVC-cased bores?", a: "Yes, when operated by experienced crews. We regulate delivery for the casing type and never pressurize a sealed bore — air is applied through an open drop pipe with a clear return path, which is standard safe practice." }
    ],
    related: ["borewell-cleaning", "borewell-flushing", "borewell-maintenance", "yield-testing"]
  },

  {
    slug: "pump-installation",
    name: "Pump Installation",
    short: "Submersible and jet pump supply, sizing and installation — matched to your bore's measured depth and yield.",
    icon: "pump",
    seoTitle: "Borewell Pump Installation | Submersible & Jet Pumps in Chennai",
    seoDescription: "Borewell submersible and jet pump supply and installation in Chennai and Chengalpattu. Correct sizing from measured yield, quality brands, safe electrical work, warranty support.",
    h1: "Borewell Pump Supply & Installation",
    intro: "The wrong pump wastes a good bore. Oversized pumps dry-run and burn out; undersized ones never fill the tank; wrongly set pumps sit in the sand zone and grind themselves to death. We size pumps from your bore's measured standing water level, yield and delivery head — then install with proper cable jointing, safety rope, sanitary sealing and starter/protection wiring. Supply and installation of leading submersible and jet pump brands, with warranty support after.",
    quickAnswer: {
      q: "Which pump is best for a borewell?",
      a: "For bores deeper than about 50 feet of water level, a submersible pump is the right choice; jet/centrifugal pumps suit only shallow water tables. The correct model is sized from three measurements: standing water level, sustainable yield (LPH), and the height/distance to your tank. Sizing from these numbers — not from what's in stock — is what makes a pump last."
    },
    whoNeeds: [
      "Freshly drilled bores ready for commissioning",
      "Homes replacing burnt-out or aged pumps",
      "Apartments upgrading to higher-capacity submersibles",
      "Farms installing 5–15 HP irrigation pumps",
      "Industries needing pumps with control panels and protection"
    ],
    process: [
      { t: "Bore Data Review", d: "Depth, standing water level, yield and sand history decide the pump class." },
      { t: "Head Calculation", d: "Total dynamic head computed from water level, tank height and pipe run." },
      { t: "Pump & Accessory Spec", d: "Pump model, cable gauge, riser pipe class, clamps and safety rope specified in writing." },
      { t: "Installation", d: "Lowering with proper cable jointing (vulcanized), rope safety and depth setting above sand zones." },
      { t: "Electrical & Protection", d: "Starter, dry-run preventer and voltage protection wired and tested." },
      { t: "Commissioning", d: "Flow verified at the tank; settings and warranty documents handed over." }
    ],
    benefits: [
      { t: "Sized from measurements", d: "We install what your bore needs, not what the shop wants to move." },
      { t: "Quality brands, real warranty", d: "Established pump brands with valid warranty cards and our installation guarantee." },
      { t: "Protection included", d: "Dry-run and voltage protection specified by default — the cheapest insurance a pump can have." },
      { t: "One-call service", d: "The team that installed it services it; no finger-pointing between vendors." }
    ],
    problems: [
      "Pumps burning out repeatedly from dry-run or voltage swings",
      "Tank taking hours to fill from an undersized pump",
      "Sandy water destroying impellers due to wrong depth setting",
      "New bore lying unused for want of proper commissioning"
    ],
    faqs: [
      { q: "What HP pump do I need for my borewell?", a: "It depends on water level depth and required flow — not on bore depth alone. A typical single home with water at 200–400 ft uses 1–2 HP; apartments commonly need 3–7.5 HP; farm irrigation runs 5–15 HP. We calculate from your bore's actual measurements during a site visit." },
      { q: "Submersible vs jet pump — which should I buy?", a: "Submersible for almost all bores in this region: quieter, more efficient, and works at any depth. Jet pumps suit only shallow water tables (within ~25 ft suction, ~120 ft with deep-well jet arrangements) and are increasingly rare here as water tables fall." },
      { q: "Why do my pumps keep failing every year or two?", a: "The usual culprits: dry-running (no preventer installed), sand ingestion (pump set too deep or bore never flushed), voltage fluctuation without protection, or poor-quality cable joints leaking current. Our installation addresses all four — most of our replacements outlast the pump they replaced by years." },
      { q: "Do you install pumps in borewells drilled by others?", a: "Yes. We'll measure the bore's water level and yield first (a quick air-lift check if no data exists), then size and install. The measurement step protects you from buying the wrong pump for the bore." }
    ],
    related: ["borewell-drilling", "yield-testing", "borewell-maintenance", "borewell-cleaning"]
  },

  {
    slug: "borewell-recharging",
    name: "Borewell Recharging",
    short: "Rainwater harvesting structures that feed your borewell's aquifer — raise water levels and extend bore life.",
    icon: "recharge",
    seoTitle: "Borewell Recharging & Rainwater Harvesting | Chennai",
    seoDescription: "Borewell recharge pits and rainwater harvesting structures in Chennai. Raise groundwater levels, revive weak bores and meet Tamil Nadu RWH compliance requirements.",
    h1: "Borewell Recharging & Rainwater Harvesting Structures",
    intro: "Chennai receives most of its rain in a few intense weeks — water that runs off to the sea unless it's captured. A borewell recharge structure channels rooftop and surface runoff through filtration media into the soil around your bore (or directly into a dedicated recharge shaft), raising the local water table your bore draws from. It's the difference between mining groundwater and farming it — and for many older bores, a well-built recharge pit visibly improves summer yield within a season or two.",
    quickAnswer: {
      q: "Does borewell recharging really work?",
      a: "Yes, when built correctly. A recharge structure that captures rooftop runoff through proper filtration (gravel, sand and mesh layers) and delivers it near the bore's aquifer zone measurably raises local water levels — Chennai's own post-2015 groundwater recovery in RWH-compliant neighbourhoods demonstrates it at city scale. The key is correct construction: silt-free infiltration, adequate capacity for your roof area, and periodic filter maintenance."
    },
    whoNeeds: [
      "Homes with declining bore yield year over year",
      "New constructions needing Tamil Nadu RWH compliance",
      "Apartments with large rooftop catchments going to waste",
      "Industries with paved yards generating heavy runoff",
      "Farms wanting to bank monsoon water into their aquifer"
    ],
    process: [
      { t: "Catchment Survey", d: "Roof/paved area, existing downpipes and the bore's position are mapped." },
      { t: "Structure Design", d: "Recharge pit, trench or shaft sized to your catchment and soil percolation rate." },
      { t: "Excavation & Media", d: "Layered filtration — boulders, gravel, coarse sand — with silt trap ahead of it." },
      { t: "Connection Works", d: "Downpipes routed to the silt trap; overflow path safely directed." },
      { t: "First-Rain Check", d: "We verify flow, filtration and infiltration during an early rain event." },
      { t: "Maintenance Plan", d: "Simple pre-monsoon filter-media cleaning schedule handed over." }
    ],
    benefits: [
      { t: "Summer yield improvement", d: "Recharged aquifers hold water levels higher into the dry months." },
      { t: "RWH compliance", d: "Meets Tamil Nadu's mandatory rainwater harvesting requirements for buildings." },
      { t: "Protects your drilling investment", d: "A recharge pit costs a fraction of the bore it protects from depletion." },
      { t: "Better water quality", d: "Dilution from rain recharge often reduces salinity and TDS creep in coastal-influence zones." }
    ],
    problems: [
      "Water table dropping every year in your street",
      "Bore turning seasonal after years of reliable supply",
      "RWH compliance notices from authorities",
      "High-TDS or brackish trend in bore water"
    ],
    faqs: [
      { q: "Can I connect rainwater directly into my borewell?", a: "Direct injection into the bore is done only with proper multi-stage filtration and is suited to specific cases — unfiltered entry will silt up and contaminate the bore. The safer, standard approach is a recharge pit or shaft near the bore that filters water into the surrounding strata. We design what fits your site." },
      { q: "How big should a recharge pit be?", a: "Sized from your catchment: a common thumb rule is about 1 cubic metre of pit volume per 40–50 sq.m of roof area in Chennai's rainfall, adjusted for soil percolation. Bigger paved catchments (industries, apartments) use recharge trenches or multiple shafts." },
      { q: "How soon will I see improvement in my borewell?", a: "Expect measurable water-level improvement after one good monsoon season, with summer yield benefits typically visible from the following year. Recharge is cumulative — structures maintained over several seasons keep compounding the benefit." }
    ],
    related: ["borewell-maintenance", "yield-testing", "borewell-cleaning", "residential-borewell"]
  },

  {
    slug: "borewell-maintenance",
    name: "Borewell Maintenance",
    short: "Annual maintenance contracts and on-call service — keep bores, pumps and pipelines running at rated performance.",
    icon: "wrench",
    seoTitle: "Borewell Maintenance & AMC Services | Chennai & Chengalpattu",
    seoDescription: "Borewell annual maintenance contracts for homes, apartments and industries in Chennai. Pump servicing, yield monitoring, cleaning schedules and emergency support.",
    h1: "Borewell Maintenance & Annual Service Contracts",
    intro: "A borewell system is infrastructure — and infrastructure that gets inspected rarely fails suddenly. Our maintenance service covers the full water chain: the bore itself (depth and silt checks), the pump (electrical and mechanical health), and the delivery side (pipes, foot valves, tanks and controls). Homeowners use us on-call; apartments, institutions and industries take annual maintenance contracts with scheduled visits, documented readings and priority emergency response.",
    quickAnswer: {
      q: "What does borewell maintenance include?",
      a: "Comprehensive borewell maintenance covers three layers: the bore (depth sounding to track silt, periodic cleaning), the pump (insulation and current readings, impeller wear checks, protection device testing), and delivery (pipe joints, valves, tank hygiene). For most systems an annual inspection with readings, plus cleaning every 3–5 years, prevents nearly all sudden failures."
    },
    whoNeeds: [
      "Apartment associations responsible for uninterrupted supply",
      "Factories where water stoppage means production stoppage",
      "Schools, hospitals and hotels with duty-of-care obligations",
      "Homeowners who'd rather prevent than repair",
      "Property managers overseeing multiple buildings"
    ],
    process: [
      { t: "Baseline Audit", d: "First visit documents depth, water level, yield, pump readings — your system's health record." },
      { t: "Scheduled Inspections", d: "Half-yearly or quarterly visits per contract, with readings logged against baseline." },
      { t: "Preventive Actions", d: "Cleaning, cable/joint renewal and protection-device testing before failures happen." },
      { t: "Emergency Response", d: "AMC clients get priority scheduling for breakdowns — typically same or next day." },
      { t: "Annual Report", d: "Year-end summary of readings, work done and recommendations for budgeting." }
    ],
    benefits: [
      { t: "Failures predicted, not suffered", d: "Trending water level and motor current catches most failures months early." },
      { t: "One vendor, whole chain", d: "Bore, pump, electricals, pipeline — a single accountable contract." },
      { t: "Budget certainty", d: "Fixed AMC pricing turns surprise breakdowns into planned line items." },
      { t: "Documentation for audits", d: "Institutions get inspection records suitable for safety and facility audits." }
    ],
    problems: [
      "Surprise pump failures during peak summer demand",
      "No records of bore depth/yield when problems begin",
      "Multiple vendors blaming each other's work",
      "Facility audit findings on unmaintained water systems"
    ],
    faqs: [
      { q: "What does a borewell AMC cost?", a: "AMC pricing depends on the number of bores, pump sizes and visit frequency. A single-bore apartment AMC costs roughly what one emergency pump replacement would — and typically prevents exactly that. We quote after a baseline audit of your system." },
      { q: "How often should borewell water be tested?", a: "For drinking use, test at least annually (and after any flooding event) for bacteriological and chemical parameters. We arrange sampling with accredited labs as part of institutional AMCs, and on request for homes." },
      { q: "My pump works fine — do I still need maintenance?", a: "A working pump today says nothing about its insulation trend or the silt building below it. The value of maintenance is the baseline and trend data: a pump drawing 15% more current than last year is telling you something worth hearing before it fails in May." }
    ],
    related: ["borewell-cleaning", "pump-installation", "yield-testing", "compressor-cleaning"]
  },

  {
    slug: "yield-testing",
    name: "Yield Testing",
    short: "Measured air-lift and V-notch yield tests — know exactly what your bore delivers before you invest in pumps or projects.",
    icon: "gauge",
    seoTitle: "Borewell Yield Testing Services | Chennai & Tamil Nadu",
    seoDescription: "Professional borewell yield testing in Chennai — air-lift and V-notch measurement with written reports. Essential for pump sizing, project planning and property purchase.",
    h1: "Borewell Yield Testing & Water Assessment",
    intro: "Every important decision about a borewell — which pump to buy, whether a project's water demand is met, what a property with a bore is really worth — depends on one number: sustainable yield. We measure it properly. Air-lift testing during or after drilling, V-notch measurement for flowing discharge, and drawdown observation for critical applications, all documented in a written report you can plan (or negotiate) with.",
    quickAnswer: {
      q: "What is borewell water yield and what does it mean?",
      a: "Yield is the rate at which a borewell can sustainably deliver water, usually stated in litres per hour (LPH) or inches (a traditional air-lift measure). It determines what pump the bore can support and what demand it can serve: roughly, 1,000+ LPH comfortably serves a home, 3,000+ LPH suits apartments and small farms, and industrial use is planned from measured LPH against process demand. Yield measured in peak summer is the number that matters."
    },
    whoNeeds: [
      "Anyone about to buy a pump (sizing without yield data is guesswork)",
      "Builders verifying water adequacy before project commitment",
      "Property buyers validating a 'bore with good water' claim",
      "Industries documenting supply capacity for licensing/insurance",
      "Farm planners matching crop area to available water"
    ],
    process: [
      { t: "Bore Details Intake", d: "Depth, casing, age and pump history frame the test design." },
      { t: "Static Level Measurement", d: "Standing water level recorded before any extraction." },
      { t: "Air-Lift / Pump Test", d: "Compressed-air lift (or existing pump) runs for a sustained period, not a first-flush minute." },
      { t: "Discharge Measurement", d: "V-notch or volumetric measurement at steady state, repeated for consistency." },
      { t: "Recovery Observation", d: "How fast the level recovers after stopping reveals aquifer strength." },
      { t: "Written Report", d: "Static level, drawdown, sustained LPH and recovery time — signed and usable." }
    ],
    benefits: [
      { t: "Buy the right pump once", d: "Pump sizing from measured LPH and drawdown eliminates the burn-out-and-replace cycle." },
      { t: "Negotiating power", d: "Property transactions: a measured yield report beats a seller's adjective." },
      { t: "Project de-risking", d: "Builders confirm water adequacy before pouring the first column." },
      { t: "Honest numbers", d: "Sustained-state measurement, not the flattering first burst." }
    ],
    problems: [
      "Pumps failing because they were sized by guesswork",
      "Projects committed before water adequacy was verified",
      "Inflated yield claims in property transactions",
      "Seasonal bores misrepresented as perennial"
    ],
    faqs: [
      { q: "How is borewell yield measured?", a: "The standard field methods are air-lift testing (compressed air lifts water; discharge is measured at steady state) and V-notch weir measurement for flowing discharge, plus drawdown-and-recovery observation for critical uses. A proper test runs long enough to pass the first-flush burst and measure the sustainable rate." },
      { q: "What is a good yield for a borewell?", a: "Context decides: 750–1,500 LPH serves a typical home comfortably; 3,000–5,000 LPH suits apartments and drip-irrigated farms; industrial adequacy is judged against process demand. Timing matters too — a summer measurement is worth two monsoon measurements." },
      { q: "Can yield testing be done on an old borewell with a pump installed?", a: "Yes. We can test through the existing pump with volumetric measurement and level monitoring, or pull the pump for a full air-lift test where higher confidence is needed (typically for transactions or project decisions)." }
    ],
    related: ["borewell-drilling", "pump-installation", "industrial-borewell", "borewell-maintenance"]
  }
];
