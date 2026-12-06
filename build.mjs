// Builds the static site into _site/ with no dependencies.
// Run: node build.mjs
// Edit church details in src/data/site.json and page text in src/pages/.
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";

const OUT = "_site";
const site = JSON.parse(readFileSync("src/data/site.json", "utf8"));

// Each page: source file, output path, browser title, which nav item is active.
const pages = [
  { src: "index.html", out: "index.html", title: "Home", nav: "home" },
  { src: "about.html", out: "about.html", title: "About Us", nav: "about" },
  { src: "leadership.html", out: "leadership.html", title: "Leadership", nav: "leadership" },
  { src: "sermons.html", out: "sermons.html", title: "Sermons", nav: "sermons" },
  { src: "visit.html", out: "visit.html", title: "Visit", nav: "visit" },
  { src: "donations.html", out: "donations.html", title: "Donations", nav: "donations" },
  { src: "blog.html", out: "blog.html", title: "Blog", nav: "blog" },
  { src: "terms.html", out: "terms.html", title: "Terms and Conditions", nav: "" },
  { src: "privacy.html", out: "privacy.html", title: "Privacy Policy", nav: "" },
  { src: "accessibility.html", out: "accessibility.html", title: "Accessibility Statement", nav: "" },
  { src: "404.html", out: "404.html", title: "Page Not Found", nav: "", absolute: true },
];
for (const ev of site.events) {
  pages.push({ src: "event.html", out: `events/${ev.slug}.html`, title: ev.title, nav: "", event: ev });
}

const NAV = [
  ["home", "Home", "index.html"],
  ["about", "About Us", "about.html"],
  ["leadership", "Leadership", "leadership.html"],
  ["sermons", "Sermons", "sermons.html"],
  ["visit", "Visit", "visit.html"],
  ["donations", "Donations", "donations.html"],
  ["blog", "Blog", "blog.html"],
];

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const partial = (name) => readFileSync(join("src/partials", name + ".html"), "utf8");

const ICONS = {
  facebook: '<path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V14h2.7v8z"/>',
  instagram: '<path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21.9 8.2c-.1-1.6-.4-3-1.6-4.1-1.1-1.1-2.5-1.5-4.1-1.6-1.6-.1-6.5-.1-8.1 0-1.6.1-3 .4-4.1 1.6C2.9 5.2 2.5 6.6 2.4 8.2c-.1 1.6-.1 6.5 0 8.1.1 1.6.4 3 1.6 4.1 1.1 1.1 2.5 1.5 4.1 1.6 1.6.1 6.5.1 8.1 0 1.6-.1 3-.4 4.1-1.6 1.1-1.1 1.5-2.5 1.6-4.1.1-1.6.1-6.5 0-8.1zm-2.1 9.8a3.3 3.3 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.9.4s-4.6.1-5.9-.4A3.3 3.3 0 0 1 4.2 18c-.5-1.3-.4-4.4-.4-5.9s-.1-4.6.4-5.9A3.3 3.3 0 0 1 6.1 4.3c1.3-.5 4.4-.4 5.9-.4s4.6-.1 5.9.4a3.3 3.3 0 0 1 1.9 1.9c.5 1.3.4 4.4.4 5.9s.1 4.6-.4 5.9z"/>',
  youtube: '<path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2C1.1 8.9 1.1 12 1.1 12s0 3.1.4 4.8a2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM9.8 15.1V8.9l5.7 3.1z"/>',
  tiktok: '<path d="M19.6 8.3a6.3 6.3 0 0 1-3.7-1.2v5.6a5.1 5.1 0 1 1-5.1-5.1h.5v2.8a2.4 2.4 0 1 0 1.8 2.3V2h2.8a3.7 3.7 0 0 0 3.7 3.5z"/>',
};
const LABELS = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok" };

function socialIcons(cls) {
  return Object.keys(ICONS)
    .filter((k) => site.social[k])
    .map((k) => `<a class="${cls}" href="${esc(site.social[k])}" target="_blank" rel="noopener" aria-label="${LABELS[k]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg></a>`)
    .join("");
}

function nav(active, root) {
  return NAV.map(([key, label, href]) =>
    `<li><a href="${root}${href}"${key === active ? ' class="active" aria-current="page"' : ""}>${label}</a></li>`).join("");
}

function eventCards(root) {
  return site.events.map((ev) => `
      <article class="event-card">
        <img src="${esc(ev.image)}" alt="" loading="lazy">
        <h3><a href="${root}events/${ev.slug}.html">${esc(ev.title)}</a></h3>
        <p class="event-meta">${esc(ev.when)}<span class="sep">|</span>${esc(ev.where)}</p>
        <a class="more-link" href="${root}events/${ev.slug}.html">More info</a>
        <a class="btn btn-navy" href="${root}events/${ev.slug}.html">Register Now</a>
      </article>`).join("");
}

const avatar = '<div class="avatar" role="img" aria-label="Photo coming soon"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="18"/><path d="M14 92c4-20 18-30 36-30s32 10 36 30z"/></svg></div>';

function pastors() {
  return site.pastors.map((p, i) => `
      <article class="pastor">
        ${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}">` : avatar}
        <h2 class="${i === 0 ? "navy" : ""}">${esc(p.name)}</h2>
        <h3>${esc(p.role)}</h3>
        <p>${esc(p.bio)}</p>
      </article>`).join("");
}

function leaders() {
  return site.leaders.map((p) => `
      <figure class="leader">
        ${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}">` : avatar}
        <figcaption>${esc(p.name)}<span>${esc(p.role)}</span></figcaption>
      </figure>`).join("");
}

function sermonsGrid() {
  return site.sermons.map((s) => {
    const href = s.url || site.social.youtube || site.social.facebook || "#";
    return `<a class="sermon-tile" href="${esc(href)}" target="_blank" rel="noopener"><img src="${esc(s.image)}" alt="" loading="lazy"><span>${esc(s.title)}</span></a>`;
  }).join("");
}

function eventBody(ev) {
  return ev.body.map((p) => `<p>${esc(p)}</p>`).join("\n        ");
}

function render(tpl, page, root) {
  const ev = page.event || {};
  const sermonUrl = site.latestSermon.url || site.social.youtube || site.social.facebook || "sermons.html";
  const vars = {
    root,
    title: page.nav === "home" ? site.name : `${page.title} | ${site.name}`,
    description: site.description,
    nav: nav(page.nav, root),
    social_icons: socialIcons("social"),
    events_cards: eventCards(root),
    pastors: pastors(),
    leaders: leaders(),
    sermons_grid: sermonsGrid(),
    latest_sermon_url: esc(sermonUrl),
    latest_sermon_title: esc(site.latestSermon.title),
    latest_sermon_image: esc(site.latestSermon.image),
    map_src: `https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=13&output=embed`,
    directions_url: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`,
    phone_line: site.phone ? `<a href="tel:${esc(site.phone.replace(/[^+\d]/g, ""))}">${esc(site.phone)}</a>` : "Phone number coming soon",
    email_line: site.email ? `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>` : "Email coming soon",
    form_action: esc(site.formEndpoint || ""),
    give_url: esc(site.giveUrl || `${root}donations.html`),
    year: String(new Date().getFullYear()),
    event_title: esc(ev.title),
    event_when: esc(ev.when),
    event_where: esc(ev.where),
    event_image: esc(ev.image),
    event_body: ev.body ? eventBody(ev) : "",
  };
  for (const [k, v] of Object.entries(site)) if (typeof v === "string" && !(k in vars)) vars[k] = esc(v);
  // Partials first, then variables. Partials may use variables too.
  let html = tpl.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => partial(n));
  html = html.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => partial(n));
  html = html.replace(/\{\{\s*([\w]+)\s*\}\}/g, (m, k) => (k in vars ? vars[k] : m));
  const left = html.match(/\{\{[^}]*\}\}/g);
  if (left) throw new Error(`${page.src}: unfilled ${left.join(", ")}`);
  return html;
}

if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
cpSync("assets", join(OUT, "assets"), { recursive: true });
writeFileSync(join(OUT, ".nojekyll"), "");

for (const page of pages) {
  const depth = page.out.split("/").length - 1;
  // The 404 page can be served from any path, so it links from the site root.
  const root = page.absolute ? (process.env.SITE_BASE || "/") : "../".repeat(depth);
  const html = render(readFileSync(join("src/pages", page.src), "utf8"), page, root);
  const dest = join(OUT, page.out);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
}
console.log(`Built ${pages.length} pages into ${OUT}/`);
