import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../constants';

interface SEOProps {
  title: string;
  description: string;
  schema?: Record<string, any>;
  type?: 'website' | 'article';
  noindex?: boolean;
}

export const SITE_URL = 'https://www.sabrinahaenggi.com';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const LANGS = ['de', 'es', 'en'] as const;
const OG_LOCALE: Record<string, string> = { de: 'de_DE', es: 'es_ES', en: 'en_GB' };

export interface SeoHead {
  lang: string;
  title: string;
  description: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  type: string;
  schema?: Record<string, any>;
  noindex?: boolean;
}

export const buildSeoHead = (pathname: string, p: SEOProps): SeoHead => {
  const parts = pathname.split('/');
  const lang = (LANGS as readonly string[]).includes(parts[1]) ? parts[1] : 'de';
  const rest = parts.slice(2).join('/');
  const sub = rest ? `/${rest}` : '';
  return {
    lang,
    title: `${p.title} | ${SITE_CONFIG.name}`,
    description: p.description,
    canonical: `${SITE_URL}/${lang}${sub}`,
    alternates: [
      ...LANGS.map(l => ({ hreflang: l, href: `${SITE_URL}/${l}${sub}` })),
      { hreflang: 'x-default', href: `${SITE_URL}/de${sub}` },
    ],
    type: p.type || 'website',
    schema: p.schema,
    noindex: p.noindex,
  };
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** HTML für den <head> – wird beim Vorab-Rendern (Build) in die statischen Seiten geschrieben. */
export const renderSeoHead = (h: SeoHead): string => {
  const tags = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<meta name="robots" content="${h.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${h.canonical}" />`,
    ...h.alternates.map(a => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
    `<meta property="og:type" content="${h.type}" />`,
    `<meta property="og:site_name" content="Sabrina Hänggi – Pflege auf Lanzarote" />`,
    `<meta property="og:locale" content="${OG_LOCALE[h.lang]}" />`,
    `<meta property="og:url" content="${h.canonical}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ];
  if (h.schema) tags.push(`<script type="application/ld+json" id="json-ld-data">${JSON.stringify(h.schema).replace(/</g, '\\u003c')}</script>`);
  return tags.join('\n    ');
};

export const SEO: React.FC<SEOProps> = (props) => {
  const { pathname } = useLocation();
  const head = buildSeoHead(pathname, props);

  // Beim Vorab-Rendern (kein window) Kopfdaten einsammeln
  if (typeof window === 'undefined') {
    (globalThis as any).__SEO_HEAD__ = head;
  }

  useEffect(() => {
    document.title = head.title;
    document.documentElement.setAttribute('lang', head.lang);

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', head.description);
    setMeta('name', 'robots', head.noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:type', head.type);
    setMeta('property', 'og:url', head.canonical);
    setMeta('property', 'og:title', head.title);
    setMeta('property', 'og:description', head.description);
    setMeta('property', 'og:locale', OG_LOCALE[head.lang]);
    setMeta('property', 'og:image', OG_IMAGE);
    setMeta('name', 'twitter:title', head.title);
    setMeta('name', 'twitter:description', head.description);

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', head.canonical);

    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove());
    head.alternates.forEach(a => {
      const el = document.createElement('link');
      el.setAttribute('rel', 'alternate');
      el.setAttribute('hreflang', a.hreflang);
      el.setAttribute('href', a.href);
      document.head.appendChild(el);
    });

    const SCRIPT_ID = 'json-ld-data';
    let script = document.getElementById(SCRIPT_ID);
    if (head.schema) {
      if (!script) {
        script = document.createElement('script');
        script.id = SCRIPT_ID;
        script.setAttribute('type', 'application/ld+json');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(head.schema);
    } else if (script) {
      script.remove();
    }
  }, [head.title, head.description, head.canonical, head.lang, head.type, head.noindex, JSON.stringify(head.schema)]);

  return null;
};
