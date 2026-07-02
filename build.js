// ============================================================
// Static site generator for Sree Amman Borewells.
//   node build.js   →  writes the deployable site into dist/
// Clean URLs via folder/index.html; copies assets; emits
// sitemap.xml and robots.txt from the page registry.
// ============================================================
const fs = require("fs");
const path = require("path");

const cfg = require("./src/site.config");
const services = require("./src/data/services");
const locations = require("./src/data/locations");
const blog = require("./src/data/blog");
const T = require("./src/templates");
const renderHome = require("./src/pages/home");
const S = require("./src/pages/statics");

const OUT = path.join(__dirname, "dist");

// ---------- page registry: [urlPath, renderFn, priority] ----------
const pages = [
  ["/", renderHome, "1.0"],
  ["/about/", S.renderAbout, "0.8"],
  ["/services/", T.renderServicesIndex, "0.9"],
  ["/corporate/", S.renderCorporate, "0.9"],
  ["/projects/", T.renderProjects, "0.8"],
  ["/machinery/", T.renderMachinery, "0.7"],
  ["/industries/", S.renderIndustries, "0.7"],
  ["/locations/", T.renderLocationsIndex, "0.9"],
  ["/blog/", T.renderBlogIndex, "0.8"],
  ["/gallery/", S.renderGallery, "0.6"],
  ["/contact/", S.renderContact, "0.9"],
  ["/thank-you/", S.renderThankYou, "0.1"]
];
for (const s of services) pages.push([`/services/${s.slug}/`, () => T.renderService(s), "0.8"]);
for (const l of locations) pages.push([`/locations/borewell-drilling-${l.slug}/`, () => T.renderLocation(l), "0.8"]);
for (const b of blog) pages.push([`/blog/${b.slug}/`, () => T.renderBlogPost(b), "0.6"]);

// ---------- helpers ----------
function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, "utf8");
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

let count = 0;
for (const [urlPath, render] of pages) {
  const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\//, "") + "index.html";
  write(rel, render());
  count++;
}

// assets
copyDir(path.join(__dirname, "assets"), path.join(OUT, "assets"));

// favicon + logo (SVG so no binary assets needed yet)
const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#0d1b2a"/><path d="M24 8 L24 30" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/><path d="M15 23 L24 33 L33 23" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 40 Q24 45 38 40" stroke="#c9924a" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`;
write("assets/img/favicon.svg", markSvg);
write("assets/img/logo.svg", markSvg);

// og-cover placeholder note (replace with a real 1200x630 JPG)
write("assets/img/OG-IMAGE-NEEDED.txt",
  "Create a 1200x630 JPG named og-cover.jpg in this folder:\n" +
  "Suggested content: hero shot of a rig drilling + company name + phone number.\n" +
  "It is referenced by every page's Open Graph / Twitter card tags.");

// robots.txt
write("robots.txt",
`User-agent: *
Allow: /
Disallow: /thank-you/

Sitemap: ${cfg.domain}/sitemap.xml
`);

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = pages
  .filter(([p]) => p !== "/thank-you/")
  .map(([p, , pr]) =>
    `  <url>\n    <loc>${cfg.domain}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${pr}</priority>\n  </url>`
  ).join("\n");
write("sitemap.xml",
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);

// simple 404
write("404.html", `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Page Not Found | ${cfg.business.name}</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/css/main.css"></head><body style="display:grid;place-items:center;min-height:100vh;background:#0d1b2a"><div style="text-align:center;color:#fff;padding:24px"><h1 style="color:#fff">Page not found</h1><p style="color:#b9c4d4">The page you're looking for doesn't exist or has moved.</p><a href="/" style="color:#c9924a;font-weight:600">← Back to Sree Amman Borewells</a></div></body></html>`);

console.log(`Built ${count} pages + sitemap.xml + robots.txt + 404.html → dist/`);
