import { Link, useLocation } from 'react-router-dom';
import { Facebook, Linkedin } from 'lucide-react';
import BsfzSiegel from './BsfzSiegel';
import {
  LAB_PROJECTS,
  LIZENZ_SUPPORT_EMAIL,
  PIPELINE,
  SALES_EMAIL,
  SOZIALE_PROFILE,
  STATUS_LABELS,
  WIDERRUF_FUNKTION_LABEL,
  WIDERRUF_FUNKTION_PFAD,
} from '../constants';
import { lokal, spracheVonPfad } from '../sprache';

const STATUS_EN: Record<string, string> = { available: 'Available', 'beta-soon': 'Beta in preparation', 'in-development': 'In development' };

const PROFIL_SYMBOL: Record<string, typeof Linkedin> = {
  LinkedIn: Linkedin,
  Facebook,
};

export default function Footer() {
  const l = spracheVonPfad(useLocation().pathname);
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__cols">
          <div className="footer__about">
            <Link to={lokal('/', l)} className="brand" style={{ marginBottom: 16 }}>
              <img src="/logo.png" alt="" width={26} height={26} />
              <span className="brand__word">Rho-Labs</span>
            </Link>
            <p>
              {l === 'en' ? "Software. Science. AI. Tools for AI agents, optics and photonics, made in Thuringia." : "Software. Science. AI. Werkzeuge für KI-Agenten, Optik und Photonik, aus Thüringen."}
            </p>

            {SOZIALE_PROFILE.length > 0 && (
              <div className="footer__profile">
                {SOZIALE_PROFILE.map((profil) => {
                  const Symbol = PROFIL_SYMBOL[profil.name];
                  return (
                    <a
                      key={profil.name}
                      href={profil.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer__profil"
                      aria-label={`Rho-Labs auf ${profil.name} (öffnet in neuem Tab)`}
                      title={`Rho-Labs auf ${profil.name}`}
                    >
                      {Symbol ? <Symbol size={17} aria-hidden="true" /> : profil.name}
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h4>{l === 'en' ? "Products" : "Produkte"}</h4>
            <ul>
              <li>
                <Link to={lokal('/bridge/', l)} className="footer__link">
                  Agent Worker Bridge
                </Link>
              </li>
              <li>
                <Link to={lokal('/#rhocoat', l)} className="footer__link">
                  RhoCoat
                </Link>
              </li>
              <li>
                <Link to={lokal('/modeforge/', l)} className="footer__link">
                  ModeForge
                </Link>
              </li>
              <li>
                <Link to={lokal('/#loesungen', l)} className="footer__link">
                  {l === 'en' ? "Custom solutions" : "Individuelle Lösungen"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>{l === 'en' ? "More projects" : "Weitere Projekte"}</h4>
            <ul>
              {/* Kognitives Training steht seit Dezember 2026 hier statt in der
                  Hauptnavigation (Entscheidung des Inhabers). Kauf, Demo und
                  Android bleiben unverändert erreichbar. */}
              {PIPELINE.filter((item) => item.id !== 'rhocoat').map((item) => (
                <li key={item.id}>
                  {item.href ? (
                    <Link to={item.href} className="footer__link">
                      {l === 'en' && item.id === 'kognitives-training' ? 'Cognitive Training' : item.name}
                    </Link>
                  ) : (
                    <span className="footer__soon">
                      {item.name} — {l === 'en' ? STATUS_EN[item.status] : STATUS_LABELS[item.status]}
                    </span>
                  )}
                </li>
              ))}
              <li>
                <Link to="/home/" className="footer__link">
                  {l === 'en' ? '… for home use' : '… für zu Hause'}
                </Link>
              </li>
              <li>
                <Link to="/android/" className="footer__link">
                  {l === 'en' ? '… for Android tablets' : '… für Android-Tablets'}
                </Link>
              </li>
              {LAB_PROJECTS.filter((project) => project.id !== 'modeforge').map((project) => (
                <li key={project.id}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__link"
                  >
                    {project.name}
                    <span className="sr-only">{l === 'en' ? ' (opens in a new tab)' : ' (öffnet in neuem Tab)'}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Information</h4>
            <ul>
              <li>
                <Link to="/evidenz/" className="footer__link">
                  {l === 'en' ? 'Scientific background (German)' : 'Wiss. Hintergrund'}
                </Link>
              </li>
              <li>
                <Link to="/kontakt/" className="footer__link">
                  {l === 'en' ? 'Contact' : 'Kontakt'}
                </Link>
              </li>
              <li>
                <Link to="/impressum/" className="footer__link">
                  {l === 'en' ? 'Imprint' : 'Impressum'}
                </Link>
              </li>
              <li>
                <Link to="/datenschutz/" className="footer__link">
                  {l === 'en' ? 'Privacy policy' : 'Datenschutz'}
                </Link>
              </li>
              <li>
                <Link to="/agb/" className="footer__link">
                  {l === 'en' ? 'Terms (German)' : 'AGB'}
                </Link>
              </li>
              <li>
                <Link to="/widerruf/" className="footer__link">
                  {l === 'en' ? 'Right of withdrawal (German)' : 'Widerruf'}
                </Link>
              </li>
              <li>
                <Link to="/lizenzbedingungen/" className="footer__link">
                  {l === 'en' ? 'Licence terms (German)' : 'Lizenzbedingungen'}
                </Link>
              </li>
              {/* Die Widerrufsfunktion nach § 356a BGB.

                  Absatz 1 Satz 3 verlangt, dass sie waehrend des Fristlaufs
                  auf der Online-Benutzeroberflaeche STAENDIG VERFUEGBAR,
                  hervorgehoben platziert und leicht zugaenglich ist. Die
                  Fusszeile steht auf jeder Seite — das traegt die staendige
                  Verfuegbarkeit. Abgesetzt und halbfett, weil sie sonst der
                  siebte graue Link unter sechs anderen waere.

                  Der Link „Widerruf" darueber bleibt und meint etwas anderes:
                  die BELEHRUNG. Dieser hier ist die AUSUEBUNG. Die
                  Beschriftung ist die des Gesetzes und kommt aus einer
                  Konstante, damit sie nirgends abweicht. */}
              <li className="footer__widerruf">
                <Link
                  to={`${WIDERRUF_FUNKTION_PFAD}/`}
                  className="footer__link footer__link--widerruf"
                >
                  {WIDERRUF_FUNKTION_LABEL}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>{l === 'en' ? 'Sales' : 'Vertrieb'}</h4>
            <a href={`mailto:${SALES_EMAIL}`} style={{ fontSize: 14, fontWeight: 600, display: 'inline-block', padding: '5px 0' }}>
              {SALES_EMAIL}
            </a>
            {/* Eine Adresse für Vertrieb und Lizenzfragen: info@rholabs.de. */}
            <p className="note" style={{ margin: '10px 0 0', lineHeight: 1.6 }}>
              {l === 'en' ? 'Quotes and business orders.' : 'Angebote und gewerbliche Bestellungen.'}
              <br />
              {l === 'en' ? 'For a purchased licence (activation, device change, licence key): ' : 'Zu einer gekauften Lizenz — Aktivierung, Gerätewechsel, Lizenzschlüssel — '}
              <a href={`mailto:${LIZENZ_SUPPORT_EMAIL}`}>{LIZENZ_SUPPORT_EMAIL}</a>
            </p>
            <p style={{ margin: '14px 0 0', fontSize: 14, fontWeight: 600 }}>
              <Link to="/pilotpartner/" className="footer__link">
                {l === 'de' ? 'Pilotprogramm' : 'Pilot programme (German)'}
              </Link>
            </p>
            <p className="note" style={{ margin: '10px 0 0', lineHeight: 1.6 }}>
              Rho-Labs — Patrick Feix
              <br />
              Feldstraße 15, 99848 Wutha-Farnroda
              <br />
              {l === 'en' ? 'We usually reply within 24 hours.' : 'Antwort in der Regel innerhalb von 24 Stunden.'}
            </p>
          </div>
        </div>

        {/* Auf jeder Seite, weil das Siegel das Unternehmen auszeichnet,
            nicht ein einzelnes Produkt. Eine eigene Zeile statt unter dem
            Logo: Die Spalte dort ist nur gut 190 px breit. Der Text daneben
            steht ausserhalb des Schutzraums — der liegt in der Bildflaeche. */}
        <div className="footer__siegel">
          <BsfzSiegel breite={112} />
          <p>
            {l === 'en'
              ? 'Research and development certified by the German Bescheinigungsstelle Forschungszulage (BSFZ). '
              : 'Forschung und Entwicklung, bescheinigt von der Bescheinigungsstelle Forschungszulage (BSFZ). '}
            <Link to={lokal('/#forschung', l)} className="footer__link--fue">
              {l === 'en' ? 'About the project' : 'Zum Vorhaben'}
            </Link>
          </p>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Rho-Labs — Patrick Feix. Made in Germany.</span>
          <span className="footer__stamp">{l === 'en' ? 'Cognitive Training: not a medical device' : 'Kognitives Training: kein Medizinprodukt'}</span>
        </div>
        <p className="footer__marken">
          {l === 'en' ? "Claude Code is a trademark of Anthropic, Codex a trademark of OpenAI. Rho-Labs is not affiliated with either company." : "Claude Code ist eine Marke von Anthropic, Codex eine Marke von OpenAI. Rho-Labs ist mit beiden Unternehmen nicht verbunden."}
        </p>
      </div>
    </footer>
  );
}
