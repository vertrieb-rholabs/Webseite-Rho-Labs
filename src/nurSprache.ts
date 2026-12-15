import type { Sprache } from './sprache';

const LEER = new Set(['img', 'source', 'br', 'hr', 'input', 'meta', 'link', 'track', 'wbr']);

/** Entfernt aus zweisprachigem HTML alle Elemente mit lang der jeweils anderen Sprache
    (samt Inhalt). Erwartet wohlgeformtes HTML wie in src/content/bridge.html. */
export function nurSprache(html: string, l: Sprache): string {
  const andere = l === 'en' ? 'de' : 'en';
  const start = new RegExp('<([a-zA-Z][a-zA-Z0-9]*)\\b[^>]*\\blang="' + andere + '"[^>]*>');
  let out = html;
  for (let m = start.exec(out); m; m = start.exec(out)) {
    const tag = m[1].toLowerCase();
    const anfang = m.index;
    let ende = anfang + m[0].length;
    if (!LEER.has(tag) && !m[0].endsWith('/>')) {
      const paar = new RegExp('<' + tag + '\\b[^>]*>|</' + tag + '\\s*>', 'gi');
      paar.lastIndex = ende;
      let tiefe = 1;
      let t: RegExpExecArray | null = null;
      while (tiefe > 0 && (t = paar.exec(out))) tiefe += t[0][1] === '/' ? -1 : t[0].endsWith('/>') ? 0 : 1;
      ende = t ? t.index + t[0].length : out.length;
    }
    out = out.slice(0, anfang) + out.slice(ende);
  }
  return out;
}
