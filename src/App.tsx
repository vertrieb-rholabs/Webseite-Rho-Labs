import type { RouteRecord } from 'vite-react-ssg';
import Layout from './Layout';
import StartPage from './pages/StartPage';
import BridgePage from './pages/BridgePage';
import ModeForgePage from './pages/ModeForgePage';
import ProductPage from './pages/ProductPage';
import HomePage from './pages/HomePage';
import EvidencePage from './pages/EvidencePage';
import ContactPage from './pages/ContactPage';
import Imprint from './pages/Imprint';
import Privacy from './pages/Privacy';
import Agb from './pages/Agb';
import Widerruf from './pages/Widerruf';
import Lizenzbedingungen from './pages/Lizenzbedingungen';
import NotFound from './pages/NotFound';
import DemoThanks from './pages/demo/DemoThanks';
import DemoDone from './pages/demo/DemoDone';
import DemoExpired from './pages/demo/DemoExpired';
import KaufFertig from './pages/kauf/KaufFertig';
import KaufAbgebrochen from './pages/kauf/KaufAbgebrochen';
import KaufInArbeit from './pages/kauf/KaufInArbeit';
import WiderrufErklaeren from './pages/WiderrufErklaeren';
import WiderrufEingegangen from './pages/widerruf/WiderrufEingegangen';
import PilotPartner from './pages/PilotPartner';
import PilotBedingungen from './pages/PilotBedingungen';
import PilotDanke from './pages/pilot/PilotDanke';
import PilotZustimmung from './pages/pilot/PilotZustimmung';
import PilotZustimmungFertig from './pages/pilot/PilotZustimmungFertig';
import PilotZustimmungFehler from './pages/pilot/PilotZustimmungFehler';
import AndroidPilot from './pages/AndroidPilot';
import Android from './pages/Android';

/**
 * Die drei Routen unter /demo/ sind die fest verdrahteten Weiterleitungsziele
 * des Auslieferungsdienstes (demo.ts: ZIEL_ANGEFRAGT, ZIEL_FERTIG,
 * ZIEL_ABGELAUFEN). Der Server leitet mit abschliessendem Schraegstrich
 * weiter; `dirStyle: 'nested'` erzeugt dafuer genau die passenden
 * Verzeichnisse mit index.html. Wer hier etwas umbenennt, muss den Server
 * mitziehen — sonst laeuft jeder Bestaetigungsklick in den 404.
 *
 * Fuer die drei Routen unter /kauf/ gilt dasselbe: sie sind die Rueckwege des
 * Checkouts (Zahlung fertig, abgebrochen, bezahlt aber noch nicht
 * ausgeliefert).
 *
 * /vertrag-widerrufen traegt die Widerrufsfunktion nach § 356a BGB. Ihre
 * Adresse steht wortgleich im amtlichen Baustein der Widerrufsbelehrung
 * (`seite-widerruf.md` und `rechtstexte.ts` im Dienst); wer sie umbenennt,
 * laesst eine Belehrung ins Leere zeigen. /vertrag-widerrufen/eingegangen ist
 * das Weiterleitungsziel des Dienstes nach geglueckter Eingangsbestaetigung.
 *
 * Pilotprogramm (06.10.2026): /pilotpartner traegt die Bewerbung, /pilotbedingungen
 * den Wortlaut der Pilotbedingungen. Die vier Seiten darunter sind die fest
 * verdrahteten Weiterleitungsziele des Dienstes (pilot.ts: ZIEL_BEWERBUNG_DANKE,
 * ZIEL_ZUSTIMMUNG_FERTIG, zielZustimmungFehler) und das Ziel des Einmal-Links
 * in der Mail an die Ansprechperson (ZUSTIMMUNGSSEITE_URL); wer eine davon
 * umbenennt, laesst Bewerbung oder Vertragsschluss in den 404 laufen. Die
 * Status- und Zustimmungsseiten tragen noindex und stehen nicht in der
 * Sitemap.
 *
 * Android-Pilot (S1 des Android-Plans): /android-pilot traegt Download-Link,
 * Version und Pruefwerte der Android-Testversion. noindex, nicht in Navigation
 * und Sitemap; sie bleibt fuer die Pilotpraxis bestehen (Version 1.10.2).
 * /android ist die oeffentliche Seite (indexierbar, Sitemap, Version 1.10.3).
 *
 * Jede neue Route gehoert an drei weitere Stellen: die ROUTES-Liste in
 * vite.config.ts (Vorrendern), die Liste in scripts/hydration-check.mjs und
 * — wenn sie fuer die Suche taugt — public/sitemap.xml.
 */
export const routes: RouteRecord[] = [
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: StartPage },
      { path: 'bridge', Component: BridgePage },
      { path: 'modeforge', Component: ModeForgePage },
      // Englische Fassungen der zweisprachigen Seiten (hreflang, siehe Seo.tsx).
      { path: 'en', Component: StartPage },
      { path: 'en/bridge', Component: BridgePage },
      { path: 'en/modeforge', Component: ModeForgePage },
      { path: 'kognitives-training', Component: ProductPage },
      { path: 'home', Component: HomePage },
      { path: 'evidenz', Component: EvidencePage },
      { path: 'kontakt', Component: ContactPage },
      { path: 'impressum', Component: Imprint },
      { path: 'datenschutz', Component: Privacy },
      { path: 'agb', Component: Agb },
      { path: 'widerruf', Component: Widerruf },
      { path: 'lizenzbedingungen', Component: Lizenzbedingungen },
      { path: 'demo/danke', Component: DemoThanks },
      { path: 'demo/fertig', Component: DemoDone },
      { path: 'demo/link-abgelaufen', Component: DemoExpired },
      { path: 'kauf/fertig', Component: KaufFertig },
      { path: 'kauf/abgebrochen', Component: KaufAbgebrochen },
      { path: 'kauf/in-arbeit', Component: KaufInArbeit },
      // Die Widerrufsfunktion nach § 356a BGB. `vertrag-widerrufen` ist die
      // Adresse, die WORTGLEICH im amtlichen Baustein der Widerrufsbelehrung
      // steht — hier umbenennen heisst: eine Belehrung, die ins Leere zeigt.
      // `vertrag-widerrufen/eingegangen` ist das Weiterleitungsziel des
      // Dienstes nach geglueckter Eingangsbestaetigung, mit abschliessendem
      // Schraegstrich wie die /demo- und /kauf-Seiten.
      { path: 'vertrag-widerrufen', Component: WiderrufErklaeren },
      { path: 'vertrag-widerrufen/eingegangen', Component: WiderrufEingegangen },
      // Pilotprogramm. Bewerbung und Bedingungen sind indexierbar; die vier
      // Seiten darunter sind Weiterleitungsziele des Dienstes bzw. der Seite
      // des Einmal-Links und tragen noindex (siehe oben).
      { path: 'pilotpartner', Component: PilotPartner },
      { path: 'pilotpartner/danke', Component: PilotDanke },
      { path: 'pilotpartner/zustimmung', Component: PilotZustimmung },
      { path: 'pilotpartner/zustimmung/fertig', Component: PilotZustimmungFertig },
      { path: 'pilotpartner/zustimmung/fehler', Component: PilotZustimmungFehler },
      { path: 'pilotbedingungen', Component: PilotBedingungen },
      // Android-Testversion fuer Pilotpartner: noindex, ohne Navigation und Sitemap.
      { path: 'android-pilot', Component: AndroidPilot },
      // Oeffentliche Android-Seite (erstes oeffentliches Release 1.10.3):
      // indexierbar, in Sitemap, Hydrationspruefung und Footer.
      { path: 'android', Component: Android },
      { path: '*', Component: NotFound },
    ],
  },
];
