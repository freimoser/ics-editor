// Prüft den fertigen Build (dist/), nicht den Quelltext. Bricht bei Fehlern mit Exit 1 ab.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const SITE = 'https://freimoser.github.io';
const BASE = '/ics-editor/';
import { GA4_ID, GA_HOSTS, CF_TOKEN, CF_CONNECT } from '../src/config/analytics.mjs';
const VERIFY = '<meta name="google-site-verification" content="6pYvtFCnU7UFcQFajtMSkQ7tYMy3Z_Bt7teKiT5yKNg">';
const errors = [];
const warn = [];
const fail = (route, msg) => errors.push(`${route}: ${msg}`);

const pages = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    // Bestätigungsdateien der Search Console (googleXXXX.html) sind keine Seiten – Inhalt wird unten geprüft
    else if (f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f)) pages.push(p);
  }
})(dist);

const routeOf = (file) => BASE + relative(dist, file).split('\\').join('/').replace(/index\.html$/, '').replace(/\.html$/, '');
const html = new Map(pages.map((p) => [routeOf(p), readFileSync(p, 'utf8')]));
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const get = (h, re) => { const m = re.exec(h); return m ? decode(m[1]) : null; };
const exists = (route) => {
  const r = route.split('#')[0];
  if (!r.startsWith(BASE)) return false;
  const rel = r.slice(BASE.length);
  if (rel === '' || rel.endsWith('/')) return existsSync(join(dist, rel, 'index.html'));
  return existsSync(join(dist, rel));
};
const idsOf = (h) => new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

const titles = new Map();
const descs = new Map();
/** dateModified je Seite aus dem JSON-LD – muss zum lastmod der Sitemap passen */
const modified = new Map();
const faqSeen = new Map();
const incoming = new Map();
const indexable = new Set();

for (const [route, h] of html) {
  const is404 = route.endsWith('404');
  const title = get(h, /<title>([^<]*)<\/title>/);
  const desc = get(h, /<meta name="description" content="([^"]*)"/);
  const canonical = get(h, /<link rel="canonical" href="([^"]*)"/);
  const noindex = /<meta name="robots" content="noindex/.test(h);
  // Sprungmarken: jede id nur einmal, jeder interne #-Link hat ein Ziel
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) fail(route, `id doppelt: ${id}`);
  for (const m of h.matchAll(/href="#([^"]+)"/g)) if (!ids.includes(m[1])) fail(route, `Sprungmarke ohne Ziel: #${m[1]}`);
  if (!title) fail(route, 'Title fehlt');
  else {
    if (title.length > 60) fail(route, `Title zu lang (${title.length} > 60): ${title}`);
    if (!is404 && titles.has(title)) fail(route, `Title doppelt (auch ${titles.get(title)})`);
    titles.set(title, route);
  }
  if (!desc) fail(route, 'Meta-Description fehlt');
  else if (desc.length > 155) fail(route, `Description zu lang (${desc.length} > 155)`);
  else if (!noindex && !is404) {
    // Google nutzt sehr kurze Beschreibungen selten; doppelte machen Seiten austauschbar
    if (desc.length < 70) fail(route, `Description zu kurz (${desc.length} < 70)`);
    if (descs.has(desc)) fail(route, `Description doppelt (auch ${descs.get(desc)})`);
    descs.set(desc, route);
  }
  // Bilder: Alternativtext und feste Maße (gegen Layoutsprünge, CLS)
  for (const m of h.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (!/\balt="[^"]+"/.test(tag) && !/aria-hidden="true"/.test(tag)) fail(route, `Bild ohne Alternativtext: ${tag.slice(0, 80)}`);
    if (!/\bwidth="\d+"/.test(tag) || !/\bheight="\d+"/.test(tag)) fail(route, `Bild ohne width/height: ${tag.slice(0, 80)}`);
  }
  if (!h.includes(VERIFY)) fail(route, 'google-site-verification fehlt oder weicht ab');
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) fail(route, 'nicht genau eine H1');
  // Überschriften: keine übersprungenen Ebenen, keine doppelten Überschriften auf einer Seite
  const hs = [...h.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => [Number(m[1]), m[2].replace(/<[^>]+>/g, '').trim()]);
  hs.reduce((prev, [lvl, txt]) => { if (lvl > prev + 1) fail(route, `Überschrift springt von h${prev} auf h${lvl}: ${txt.slice(0, 40)}`); return lvl; }, 1);
  const seenH = new Set();
  for (const [, txt] of hs) { if (seenH.has(txt)) fail(route, `Überschrift doppelt: ${txt}`); seenH.add(txt); }
  if (!/<html lang="(de|en)"/.test(h)) fail(route, 'lang-Attribut fehlt');
  const csp = get(h, /http-equiv="content-security-policy" content="([^"]*)"/) || '';
  const connect = (/connect-src ([^;]*)/.exec(csp) || [])[1]?.trim() || '';
  const allowed = (s) => /^https:\/\/freimoser\.github\.io\/robots\.txt$|^http:\/\/localhost:\d+\/robots\.txt$/.test(s) || (GA4_ID && GA_HOSTS.connect.includes(s)) || (CF_TOKEN && s === CF_CONNECT);
  if (!connect.split(/\s+/).every(allowed)) fail(route, `CSP connect-src erlaubt mehr als robots.txt${GA4_ID ? ' und Google Analytics' : ''}: ${connect}`);
  if (!GA4_ID && /google-analytics|googletagmanager/.test(csp)) fail(route, 'CSP erlaubt Google Analytics, obwohl keine Mess-ID gesetzt ist');
  if (!!CF_TOKEN !== csp.includes('cloudflareinsights')) fail(route, 'Cloudflare-Zählung: Token und CSP passen nicht zusammen');
  if (!!CF_TOKEN !== h.includes('id="count"')) fail(route, 'Cloudflare-Zählung: Token und Einbindung passen nicht zusammen');
  if (/\sstyle="/.test(h)) fail(route, 'Inline-style-Attribut (wird von der CSP blockiert)');
  if (/<(script|link)[^>]+(src|href)="https?:\/\/(?!freimoser\.github\.io)[^"]*"[^>]*>/.test(h.replace(/<link rel="(canonical|alternate)"[^>]*>/g, '')) && /<script[^>]+src="https?:/.test(h)) fail(route, 'externes Skript');
  // Google: keine Schriften; Analytics nie fest eingebunden, sondern nur über das Banner nach Einwilligung nachgeladen
  if (/fonts\.googleapis|fonts\.gstatic/.test(h)) fail(route, 'Schrift von Google eingebunden');
  if (/<(script|link|img|iframe)[^>]+(src|href)="[^"]*(googletagmanager|google-analytics)/.test(h)) fail(route, 'Google Analytics fest eingebunden (muss auf Einwilligung warten)');
  if (GA4_ID) {
    if (!h.includes(`data-ga="${GA4_ID}"`)) fail(route, 'Einwilligungs-Banner fehlt');
    if (!is404 && !h.includes('data-consent-reset')) fail(route, 'Widerruf (Cookie-Einstellungen) fehlt');
  } else if (/id="consent"/.test(h)) fail(route, 'Banner ohne Mess-ID');
  if (!is404) {
    if (!canonical) fail(route, 'Canonical fehlt');
    else if (canonical !== SITE + route) fail(route, `Canonical ${canonical} ≠ ${SITE + route}`);
    if (canonical && /localhost|127\.0\.0\.1|pages\.dev/.test(canonical)) fail(route, 'Canonical zeigt auf Testadresse');
  }
  const ogImg = get(h, /<meta property="og:image" content="([^"]*)"/);
  if (!ogImg) fail(route, 'og:image fehlt');
  else if (!exists(ogImg.replace(SITE, ''))) fail(route, `og:image fehlt im Build: ${ogImg}`);
  for (const p of is404 ? ['og:title', 'og:description'] : ['og:title', 'og:description', 'og:url']) if (!h.includes(`property="${p}"`)) fail(route, `${p} fehlt`);
  if (is404 && /rel="canonical"/.test(h)) fail(route, '404-Seite darf kein Canonical haben');
  // FAQPage: dieselbe Frage darf nur auf einer Seite ausgezeichnet sein (Google-Richtlinie für FAQ-Markup)
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data; try { data = JSON.parse(m[1]); } catch { fail(route, 'ungültiges JSON-LD'); continue; }
    if (data['@type'] === 'BreadcrumbList') for (const it of data.itemListElement) {
      if (!it.item || /#/.test(it.item) || !it.item.startsWith(SITE + BASE)) fail(route, `Brotkrumen-URL ungültig: ${it.item}`);
    }
    if (data.dateModified && data['@type'] !== 'WebSite') modified.set(route, data.dateModified);
    if (data['@type'] === 'FAQPage') for (const q of data.mainEntity) {
      if (faqSeen.has(q.name)) fail(route, `FAQ-Frage auch auf ${faqSeen.get(q.name)} ausgezeichnet: ${q.name}`);
      else faqSeen.set(q.name, route);
    }
  }
  if (!noindex && !is404) {
    indexable.add(route);
    const hl = { de: get(h, /hreflang="de" href="([^"]*)"/), en: get(h, /hreflang="en" href="([^"]*)"/), x: get(h, /hreflang="x-default" href="([^"]*)"/) };
    for (const [k, v] of Object.entries(hl)) {
      if (!v) fail(route, `hreflang ${k} fehlt`);
      else if (!v.startsWith(SITE + BASE) || !v.endsWith('/') || !exists(v.replace(SITE, ''))) fail(route, `hreflang ${k} ungültig: ${v}`);
    }
    if (hl.x && hl.en && hl.x !== hl.en) fail(route, 'x-default zeigt nicht auf die englische Version');
    if (!h.includes('application/ld+json')) fail(route, 'strukturierte Daten fehlen');
  }
  // interne Links
  const main = (/<main[\s\S]*<\/main>/.exec(h) || [''])[0];
  for (const m of h.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    const href = decode(m[1]);
    if (href.startsWith('#')) { if (href.length > 1 && !idsOf(h).has(href.slice(1))) fail(route, `Sprungmarke fehlt: ${href}`); continue; }
    if (/^(https?:|mailto:)/.test(href)) { if (href.startsWith(SITE + BASE)) fail(route, `interner Link absolut: ${href}`); continue; }
    let target = href.startsWith('/') ? href : new URL(href, SITE + route).pathname;
    if (!target.split('#')[0].endsWith('/') && !/\.[a-z0-9]+$/i.test(target.split('#')[0])) fail(route, `Link ohne Schrägstrich am Ende: ${href}`);
    if (!exists(target)) { fail(route, `Link ins Leere: ${href}`); continue; }
    const [path, hash] = target.split('#');
    if (hash && !idsOf(html.get(path) ?? '').has(hash)) fail(route, `Sprungmarke fehlt im Ziel: ${href}`);
    if (main.includes(m[0]) && path !== route) incoming.set(path, (incoming.get(path) || 0) + 1);
  }
}

// Sitemap
const sm = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const locs = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
for (const l of locs) {
  if (!html.has(l)) fail('sitemap', `URL ohne Seite: ${l}`);
  else if (!indexable.has(l)) fail('sitemap', `noindex-Seite in der Sitemap: ${l}`);
  if (!l.endsWith('/')) fail('sitemap', `ohne Schrägstrich: ${l}`);
}
for (const r of indexable) if (!locs.has(r)) fail('sitemap', `indexierbare Seite fehlt: ${r}`);
if (!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sm)) fail('sitemap', 'lastmod fehlt');
// Frische-Signal einheitlich: lastmod der Sitemap = dateModified im Schema der Seite
for (const m of sm.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
  const r = new URL(m[1]).pathname, d = modified.get(r);
  if (!d) fail(r, 'dateModified fehlt im Schema');
  else if (d !== m[2]) fail(r, `dateModified ${d} ≠ Sitemap-lastmod ${m[2]}`);
}

// interne Verlinkung: jede Ratgeberseite mindestens drei eingehende Links aus Inhalten
for (const r of indexable) {
  const n = incoming.get(r) || 0;
  if (n < 3) fail(r, `nur ${n} eingehende Links aus Inhalten (mind. 3)`);
}

// llms.txt
const llms = readFileSync(join(dist, 'llms.txt'), 'utf8');
for (const m of llms.matchAll(/\]\((https:[^)]+)\)/g)) if (!exists(m[1].replace(SITE, ''))) fail('llms.txt', `Link ins Leere: ${m[1]}`);
for (const f of ['favicon.svg', 'favicon-48.png', 'favicon-96.png', 'apple-touch-icon.png', 'manifest.webmanifest', 'sw.js', 'feed.xml', 'en/feed.xml']) if (!existsSync(join(dist, f))) fail('build', `${f} fehlt`);
// Search-Console-Bestätigungsdateien: Inhalt muss exakt dem Dateinamen entsprechen, sonst schlägt die Bestätigung fehl
for (const f of readdirSync(dist).filter((x) => /^google[0-9a-f]+\.html$/.test(x))) {
  if (readFileSync(join(dist, f), 'utf8').trim() !== `google-site-verification: ${f}`) fail(f, 'Inhalt der Google-Bestätigungsdatei verändert');
}
// Feeds: jede indexierbare Ratgeberseite steht drin, mit demselben Datum wie in der Sitemap
for (const f of ['feed.xml', 'en/feed.xml']) {
  if (!existsSync(join(dist, f))) continue;
  const x = readFileSync(join(dist, f), 'utf8');
  for (const m of x.matchAll(/<id>([^<]+\/)<\/id>[\s\S]*?<updated>(\d{4}-\d{2}-\d{2})T/g)) {
    const r = new URL(m[1]).pathname;
    if (!html.has(r)) fail(f, `Eintrag ohne Seite: ${r}`);
    else if (modified.get(r) && modified.get(r) !== m[2]) fail(f, `Datum ${m[2]} ≠ dateModified ${modified.get(r)}: ${r}`);
  }
}
if (existsSync(join(dist, 'robots.txt'))) warn.push('robots.txt im Projekt wirkt auf GitHub Pages nicht (liegt nicht im Wurzelverzeichnis).');

for (const w of warn) console.log('Hinweis:', w);
if (errors.length) {
  console.error(`✗ Build-Prüfung: ${errors.length} Fehler\n` + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log(`✓ Build-Prüfung: ${html.size} Seiten, ${indexable.size} indexierbar, ${locs.size} in der Sitemap – alles in Ordnung.`);
