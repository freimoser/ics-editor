// Livegang-Sperre: Blocker brechen mit Exit 1 ab. Läuft vor jedem Deployment (siehe .github/workflows/deploy.yml).
// Mit --warn-only (für Pull Requests) werden Blocker nur angezeigt.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const warnOnly = process.argv.includes('--warn-only');
const blocker = [];
const hint = [];
const read = (p) => (existsSync(dist + p) ? readFileSync(dist + p, 'utf8') : '');

for (const p of ['impressum/index.html', 'datenschutz/index.html', 'en/legal-notice/index.html', 'en/privacy/index.html']) if (!read(p)) blocker.push(`Pflichtseite fehlt: ${p}`);
const imprint = read('impressum/index.html');
if (/ANSCHRIFT FEHLT|TODO|class="placeholder"/.test(imprint)) blocker.push('Impressum: ladungsfähige Anschrift fehlt (§ 5 DDG). In src/config/legal.ts street und zip eintragen.');
if (!/\[at\]|@/.test(imprint)) blocker.push('Impressum: Kontaktmöglichkeit fehlt.');
const start = read('index.html');
const canonical = (/<link rel="canonical" href="([^"]+)"/.exec(start) || [])[1] || '';
if (!canonical) blocker.push('Startseite hat kein Canonical.');
else if (/localhost|127\.0\.0\.1|pages\.dev/.test(canonical)) blocker.push(`Canonical zeigt auf ${canonical}.`);
// Datenschutzerklärung und Einbindung müssen zusammenpassen – in beide Richtungen.
const { GA4_ID, CF_TOKEN } = await import('../src/config/analytics.mjs');
for (const [p, word] of [['datenschutz/index.html', 'Google Analytics'], ['en/privacy/index.html', 'Google Analytics']]) {
  const html = read(p);
  const says = html.includes(word + ' (nur mit Einwilligung)') || html.includes(word + ' (only with consent)');
  if (GA4_ID && !says) blocker.push(`${p}: Google Analytics ist eingebunden, aber nicht in der Datenschutzerklärung beschrieben.`);
  if (!GA4_ID && says) blocker.push(`${p}: beschreibt Google Analytics, obwohl keine Mess-ID gesetzt ist.`);
  if (!!CF_TOKEN !== html.includes('Cloudflare Web Analytics')) blocker.push(`${p}: Cloudflare-Zählung und Datenschutzerklärung passen nicht zusammen.`);
  if (CF_TOKEN && !/data-nocount/.test(html)) blocker.push(`${p}: Schalter gegen die Zählung fehlt.`);
  if (GA4_ID && !/data-consent-reset/.test(html)) blocker.push(`${p}: Widerrufsmöglichkeit fehlt.`);
}
if (GA4_ID && /G-E2ETEST|G-TEST|G-XXXX/i.test(GA4_ID)) blocker.push(`Test-Mess-ID im Build: ${GA4_ID}`);
if (!existsSync(dist + 'favicon.ico')) hint.push('favicon.ico liegt im Projektordner; Browser fragen /favicon.ico im Wurzelverzeichnis von freimoser.github.io ab – dort gibt es keine Datei (kein Nutzer-Repository).');
else hint.push('/favicon.ico im Wurzelverzeichnis von freimoser.github.io existiert nicht (kein Nutzer-Repository); die Seite verweist auf ihre eigenen Symbole.');

for (const h of hint) console.log('Hinweis:', h);
if (blocker.length) {
  console.error('✗ Livegang blockiert:\n' + blocker.map((b) => '  - ' + b).join('\n'));
  process.exit(warnOnly ? 0 : 1);
}
console.log('✓ Livegang-Prüfung bestanden.');
