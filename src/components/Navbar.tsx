import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { gegenstueck, istZweisprachig, lokal, spracheVonPfad, useSprache } from '../sprache';

/* Hauptnavigation des Unternehmens (seit der Neuausrichtung im Dezember 2026).
   Kognitives Training steht hier nicht mehr — es hat auf seinen eigenen Seiten
   eine Unternavigation (KT_LINKS), damit Kauf, Demo und Android dort weiter
   auffindbar bleiben. Die drei /demo/- und die drei /kauf/-Seiten stehen
   bewusst nirgends: sie sind Weiterleitungsziele des Auslieferungsdienstes. */
const LINKS = [
  { to: '/#produkte', de: 'Produkte', en: 'Products' },
  { to: '/bridge/', de: 'Agent Worker Bridge', en: 'Agent Worker Bridge' },
  { to: '/#loesungen', de: 'Individuelle Lösungen', en: 'Custom solutions' },
  { to: '/#forschung', de: 'Forschung', en: 'Research' },
  { to: '/#kontakt', de: 'Kontakt', en: 'Contact' },
];

/* Unternavigation Kognitives Training. Die Evidenzseite heißt im Menü
   „Hintergrund“ (pilot.test.mjs P18); die Route bleibt /evidenz. */
const KT_LINKS = [
  { to: '/kognitives-training/', label: 'Überblick' },
  { to: '/home/', label: 'Für zu Hause' },
  { to: '/android/', label: 'Android' },
  { to: '/evidenz/', label: 'Hintergrund' },
  { to: '/pilotpartner/', label: 'Pilotprogramm' },
];

const KT_BEREICH = ['/kognitives-training', '/home', '/android', '/evidenz', '/pilotpartner', '/pilotbedingungen', '/kontakt', '/demo', '/kauf'];

function imKtBereich(pfad: string) {
  return KT_BEREICH.some((p) => pfad === p || pfad.startsWith(`${p}/`));
}

function Zwei({ de, en }: { de: string; en: string }) {
  return <>{useSprache() === 'en' ? en : de}</>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const sprache = spracheVonPfad(pathname);
  const zweisprachig = istZweisprachig(pathname);
  const kt = imKtBereich(pathname);

  // Beim Seitenwechsel die Schublade schliessen.
  useEffect(() => setOpen(false), [pathname]);

  const umschalter = zweisprachig && (
    <div className="lang" role="group" aria-label="Sprache / Language">
      {(['de', 'en'] as const).map((l) => (
        <Link key={l} to={gegenstueck(pathname, l) + hash} data-l={l} hrefLang={l} aria-current={sprache === l ? 'true' : undefined} aria-label={l === 'de' ? 'Deutsch' : 'English'}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );

  const links = LINKS.map((link) =>
    link.to.includes('#') ? (
      <Link key={link.to} to={lokal(link.to, sprache)} className="nav__link">
        <Zwei de={link.de} en={link.en} />
      </Link>
    ) : (
      <NavLink key={link.to} to={lokal(link.to, sprache)} className="nav__link">
        <Zwei de={link.de} en={link.en} />
      </NavLink>
    ),
  );

  return (
    <header className="masthead">
      <div className="masthead__inner">
        <Link to={lokal('/', sprache)} className="brand" aria-label={sprache === 'en' ? 'Rho-Labs — home' : 'Rho-Labs — zur Startseite'}>
          <img src="/logo.png" alt="" width={30} height={30} />
          <span className="brand__word">Rho-Labs</span>
        </Link>

        <nav className="nav" aria-label={sprache === 'en' ? 'Main navigation' : 'Hauptnavigation'}>
          {links}
          <Link to={lokal('/#kontakt', sprache)} className="btn btn--primary btn--sm">
            <Zwei de="Projekt anfragen" en="Start a project" />
          </Link>
        </nav>
        {umschalter}

        <button
          type="button"
          className="nav__burger"
          aria-expanded={open}
          aria-controls="hauptmenue"
          aria-label={sprache === 'en' ? (open ? 'Close menu' : 'Open menu') : open ? 'Menü schließen' : 'Menü öffnen'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="nav__drawer" id="hauptmenue" aria-label={sprache === 'en' ? 'Main navigation' : 'Hauptnavigation'}>
          {links}
          <Link to={lokal('/#kontakt', sprache)} className="btn btn--primary btn--sm">
            <Zwei de="Projekt anfragen" en="Start a project" />
          </Link>
        </nav>
      )}

      {kt && (
        <nav className="subnav" aria-label="Kognitives Training">
          <div className="subnav__inner">
            <span className="subnav__titel">Kognitives Training</span>
            <div className="subnav__links">
              {KT_LINKS.map((link) => (
                <NavLink key={link.to} to={lokal(link.to, sprache)} className="nav__link">
                  {link.label}
                </NavLink>
              ))}
            </div>
            <Link to="/kontakt/" className="subnav__cta">
              Demo anfordern
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
