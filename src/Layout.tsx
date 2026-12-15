import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import useSpotlight from './hooks/useSpotlight';
import { SpracheKontext, istZweisprachig, spracheFuerPfad, spracheVonPfad } from './sprache';
import './styles/site.css';

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Die Adresse bestimmt die Sprache: /en/… englisch, alles andere deutsch.
  const sprache = istZweisprachig(pathname) ? spracheVonPfad(pathname) : 'de';
  useEffect(() => spracheFuerPfad(pathname), [pathname]);

  useEffect(() => {
    // Mit Sprungmarke (/#forschung, /datenschutz/#pilotprogramm) zum Ziel
    // statt nach oben — sonst setzt das Hydrieren den Sprung zurueck, den der
    // Browser beim Laden schon gemacht hat.
    const ziel = hash ? document.getElementById(hash.slice(1)) : null;
    if (ziel) {
      ziel.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useSpotlight();

  return (
    <SpracheKontext.Provider value={sprache}>
    <div className="shell">
      <a className="skip-link" href="#inhalt">
        {sprache === 'en' ? 'Skip to content' : 'Zum Inhalt springen'}
      </a>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main className="shell__main" id="inhalt">
        <Outlet />
      </main>
      <Footer />
    </div>
    </SpracheKontext.Provider>
  );
}
