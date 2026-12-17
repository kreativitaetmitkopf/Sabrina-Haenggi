// Erzeugt nach dem Build fertige HTML-Seiten pro Sprache/Route, damit Google
// Inhalt, Titel, Beschreibung und strukturierte Daten sofort sieht.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const entry = fs.readdirSync(ssrDir).find(f => /^entry-server\.(m?js)$/.test(f));
const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href);

const SITE = 'https://www.pflegeunterpalmen.com';
const LANGS = ['de', 'es', 'en'];
const SLUGS = ['pflege-checkliste', 'notfallmappe', 'ebook-entlastung'];
const SUBS = ['', '/downloads', ...SLUGS.map(s => `/download/${s}`), '/warteliste', '/impressum', '/datenschutz'];
const IN_SITEMAP = ['', '/downloads', ...SLUGS.map(s => `/download/${s}`), '/warteliste'];

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// Statische Kopf-Tags aus der Vorlage entfernen, sie werden pro Seite neu gesetzt
const cleanHead = template
  .replace(/\s*<title>[\s\S]*?<\/title>/, '')
  .replace(/\s*<meta (name|property)="(description|keywords|robots|og:[^"]*|twitter:[^"]*)"[^>]*>/g, '');

const build = (url, { body = true } = {}) => {
  const { html, head, lang } = render(url);
  return cleanHead
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', body ? `<div id="root">${html}</div>` : '<div id="root"></div>');
};

let count = 0;
for (const l of LANGS) {
  for (const sub of SUBS) {
    const url = `/${l}${sub}`;
    const out = path.join(dist, url.slice(1), 'index.html');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, build(url));
    count++;
  }
}
// Startseite "/" leitet im Browser auf die passende Sprache weiter; für Google deutsche Kopfdaten
fs.writeFileSync(path.join(dist, 'index.html'), build('/de', { body: false }));

// sitemap.xml mit Sprachvarianten
const today = new Date().toISOString().slice(0, 10);
const urls = IN_SITEMAP.flatMap(sub => LANGS.map(l => {
  const alts = [...LANGS.map(a => `<xhtml:link rel="alternate" hreflang="${a}" href="${SITE}/${a}${sub}"/>`),
    `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/de${sub}"/>`].join('');
  return `<url><loc>${SITE}/${l}${sub}</loc><lastmod>${today}</lastmod>${alts}</url>`;
}));
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
fs.writeFileSync(path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\n` +
  `# KI-Suchdienste ausdrücklich erlaubt\n` + AI_BOTS.map(b => `User-agent: ${b}\nAllow: /\nDisallow: /api/\n`).join('\n') +
  `\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Prerender: ${count} Seiten, sitemap.xml und robots.txt erstellt.`);
