import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { renderSeoHead } from './components/SEO';

export function render(url: string) {
  (globalThis as any).__SEO_HEAD__ = undefined;
  const html = renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>
  );
  const head = (globalThis as any).__SEO_HEAD__;
  return { html, head: head ? renderSeoHead(head) : '', lang: head?.lang || 'de' };
}
