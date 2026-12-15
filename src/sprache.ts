/* Zweisprachigkeit der neuen Seiten (Startseite, Bridge, ModeForge).
   Seit 15.12.2026 hat jede Sprache eine eigene Adresse: deutsch unter /,
   /bridge/ und /modeforge/, englisch unter /en/, /en/bridge/ und /en/modeforge/.
   Die Adresse bestimmt die Sprache; Suchmaschinen verbinden beide Fassungen
   über hreflang (siehe Seo.tsx). Beide Sprachen stehen weiter im HTML; sichtbar
   ist die, die am <html>-Element in data-lang steht (Regel in neu.css). Das
   Inline-Skript in index.html setzt sie vor dem ersten Zeichnen. Alle übrigen
   Seiten (Kauf, Recht, Kognitives Training) sind nur deutsch. */

import { createContext, useContext } from 'react';

export type Sprache = 'de' | 'en';

/** Sprache der aktuellen Seite, gesetzt in Layout.tsx aus der Adresse. Jede Seite rendert nur ihre Sprache. */
export const SpracheKontext = createContext<Sprache>('de');

export function useSprache(): Sprache {
  return useContext(SpracheKontext);
}

export const SPRACH_EREIGNIS = 'rholabs-sprache';

const ZWEISPRACHIG = ['/', '/bridge/', '/modeforge/'];

const mitSchraegstrich = (p: string) => (p.endsWith('/') ? p : `${p}/`);

/** Sprache aus der Adresse: alles unter /en/ ist englisch. */
export function spracheVonPfad(pfad: string): Sprache {
  return pfad === '/en' || pfad.startsWith('/en/') ? 'en' : 'de';
}

/** Adresse ohne /en-Vorsatz, immer mit abschließendem Schrägstrich. */
export function basisPfad(pfad: string): string {
  return mitSchraegstrich(pfad.replace(/^\/en(?=\/|$)/, '') || '/');
}

export function istZweisprachig(pfad: string): boolean {
  return ZWEISPRACHIG.includes(basisPfad(pfad));
}

/** Interner Link in der Sprache l: zweisprachige Ziele bekommen /en vorangestellt, alle anderen bleiben deutsch. */
export function lokal(ziel: string, l: Sprache): string {
  if (l !== 'en') return ziel;
  const m = ziel.match(/^(\/[^?#]*)(.*)$/);
  if (!m) return ziel;
  const basis = mitSchraegstrich(m[1]);
  if (!ZWEISPRACHIG.includes(basis)) return ziel;
  return (basis === '/' ? '/en/' : `/en${basis}`) + m[2];
}

/** Dieselbe Seite in der anderen Sprache (für den Sprachumschalter). */
export function gegenstueck(pfad: string, l: Sprache): string {
  return lokal(basisPfad(pfad), l);
}

export function aktuelleSprache(): Sprache {
  return document.documentElement.dataset.lang === 'en' ? 'en' : 'de';
}

/** Beim Seitenwechsel: die Adresse bestimmt die Sprache, nicht zweisprachige Seiten sind deutsch. */
export function spracheFuerPfad(pfad: string) {
  const l: Sprache = istZweisprachig(pfad) ? spracheVonPfad(pfad) : 'de';
  if (l === aktuelleSprache()) return;
  const root = document.documentElement;
  root.dataset.lang = l;
  root.lang = l;
  window.dispatchEvent(new CustomEvent(SPRACH_EREIGNIS, { detail: l }));
}
