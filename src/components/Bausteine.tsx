import type { ReactNode } from 'react';
import { useSprache } from '../sprache';

/* Gemeinsame Bausteine der neuen zweisprachigen Seiten (Start, ModeForge).
   T gibt nur die Sprache der Seite aus (Adresse /en/ = englisch), damit jede
   Sprachfassung für Suchmaschinen eigenen, einsprachigen Text hat. */

export function T({ de, en }: { de: ReactNode; en: ReactNode }) {
  return <>{useSprache() === 'en' ? en : de}</>;
}

export type Ton = 'gruen' | 'blau' | 'violett' | 'grau' | 'amber';

export function Pill({ ton, children }: { ton: Ton; children: ReactNode }) {
  return <span className={'s-pill s-pill--' + ton}>{children}</span>;
}

export function Feature({ icon, titel, text }: { icon: ReactNode; titel: ReactNode; text: ReactNode }) {
  return (
    <li className="s-feature">
      <span className="s-feature__icon" aria-hidden="true">{icon}</span>
      <div>
        <h3>{titel}</h3>
        <p>{text}</p>
      </div>
    </li>
  );
}
