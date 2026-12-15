import { useEffect } from 'react';
import { Head } from 'vite-react-ssg';
import { Link, useLocation } from 'react-router-dom';
import {
  Activity, Aperture, ArrowUpRight, Ban, Calculator, Camera, Check, CircleCheck, Code2, Crosshair, FileJson, Fingerprint, Github,
  Grid3x3, Languages, Layers, ListChecks, Scale, ScanLine, ShieldCheck, Undo2, Users, Waypoints, Wrench,
} from 'lucide-react';
import Seo from '../components/Seo';
import { Feature, Pill, T } from '../components/Bausteine';
import { SITE_URL } from '../constants';
import { SPRACH_EREIGNIS, aktuelleSprache, lokal, spracheVonPfad, type Sprache } from '../sprache';
import '../styles/start.css';
import '../styles/modeforge.css';

/* ModeForge-Produktseite (Dezember 2026). Quellen der Zahlen:
   - Entwicklung: Git-Historie des ModeForge-Repos (403 Commits, 1.7.–2.10.2026),
     Bridge-Protokoll .agent_worker_bridge/egress_log.jsonl (2.866 Worker-Aufrufe,
     geschätzte Kosten 18,04 USD), agents/bridge_feedback_*.md (9 Berichte).
   - Prüfung: Plan/RELEASE_2.2.0_ABSCHLUSS.md (Unit 1904/1904, E2E 51/51),
     agents/verification/*.json (95 Fälle, davon 82 maschinell geprüft).
   - Einordnung ohne Herstellernamen; die belegte Recherche bleibt intern in
     Neuausrichtung-2026/recherche/v4/modeforge-vergleich.md.
   Verfahren werden bewusst nicht erklärt, nur was das Werkzeug leistet. */

const APP = 'https://modeforge.de/';
const QUELLTEXT = 'https://github.com/Einhornelchexe/ModeForge';
const TITEL = { de: 'ModeForge: Laserstrahlen messen und führen | Rho-Labs', en: 'ModeForge: measure and guide laser beams | Rho-Labs' };
const BESCHREIBUNG = {
  de: 'ModeForge bestimmt aus Kamerabildern Taille und M² eines Laserstrahls mit Unsicherheit und rechnet ihn durch Ihren Aufbau. Im Browser, quelloffen.',
  en: 'ModeForge measures beam waist and M² from camera images with uncertainty and propagates the beam through your setup. Runs in the browser, open source.',
};

const software = (l: Sprache) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': SITE_URL + '/#modeforge',
  name: 'ModeForge',
  applicationCategory: 'ScientificApplication',
  operatingSystem: l === 'en' ? 'Web browser' : 'Webbrowser',
  softwareVersion: '2.2',
  inLanguage: ['de', 'en'],
  description: BESCHREIBUNG[l],
  url: APP,
  screenshot: SITE_URL + '/bilder/modeforge-strahlengang.webp',
  sameAs: [QUELLTEXT],
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  publisher: { '@id': SITE_URL + '/#organization' },
});

const film = (l: Sprache) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: l === 'en' ? 'ModeForge: Caustic measurement' : 'ModeForge: Kaustik-Messung (Video auf Englisch)',
  description: l === 'en'
    ? 'Caustic measurement with ModeForge: camera images, caustic fit with uncertainty, back-calculation behind the measurement lens and aperture checks. English with subtitles.'
    : 'Kaustik-Messung mit ModeForge: Kamerabilder, Kaustik-Fit mit Unsicherheit, Rückrechnung hinter der Messlinse und Prüfung der Blenden. Englisch mit Untertiteln.',
  thumbnailUrl: `${SITE_URL}/media/modeforge-trailer-poster.webp`,
  contentUrl: `${SITE_URL}/media/modeforge-trailer.mp4`,
  uploadDate: '2026-12-15',
  duration: 'PT1M52S',
  inLanguage: 'en',
  publisher: { '@id': SITE_URL + '/#organization' },
});

const ic = { size: 20, strokeWidth: 1.8 } as const;

/* ── Einordnung: bewusst ohne Herstellernamen (Entscheidung 14.12.2026). Die
   belegte Recherche mit Quellen bleibt intern in recherche/v4/modeforge-vergleich.md. ── */
const GRUPPEN = [
  {
    icon: <Camera {...ic} />,
    de: 'Software zur Strahlkamera',
    en: 'Beam camera software',
    starkDe: 'Live messen mit der Kamera des Herstellers, oft mit M²-Messung nach ISO 11146 und passender Mechanik.',
    starkEn: 'Live measurement with the vendor’s camera, often with M² measurement to ISO 11146 and matching mechanics.',
    mfDe: 'Wertet Bilder aus der Messung als TIFF oder PNG aus, egal von welcher Kamera, und fittet die Kaustik mit Unsicherheit je Messung. Live messen kann ModeForge nicht.',
    mfEn: 'Analyses images from the measurement as TIFF or PNG, from any camera, and fits the caustic with uncertainty per measurement. ModeForge does not measure live.',
  },
  {
    icon: <Aperture {...ic} />,
    de: 'Optikdesign-Programme',
    en: 'Optical design programs',
    starkDe: 'Ganze optische Systeme entwerfen und optimieren, mit Raytracing, Wellenoptik und Toleranzanalyse.',
    starkEn: 'Designing and optimising complete optical systems, with ray tracing, wave optics and tolerancing.',
    mfDe: 'Rechnet den gemessenen Strahl samt Unsicherheit durch Linsen, Fenster und Blenden, paraxial und mit einer Wellenlänge je Lauf. Für das Design ganzer Systeme bleibt ein Optikdesign-Programm das richtige Werkzeug.',
    mfEn: 'Carries the measured beam and its uncertainty through lenses, windows and apertures, paraxially and with one wavelength per run. For designing complete systems, an optical design program remains the right tool.',
  },
  {
    icon: <Calculator {...ic} />,
    de: 'Freie Strahlrechner',
    en: 'Free beam calculators',
    starkDe: 'Schnelle Rechnungen mit Gauß-Strahlen, frei verfügbar und oft quelloffen.',
    starkEn: 'Quick Gaussian beam calculations, freely available and often open source.',
    mfDe: 'Nimmt die Strahlwerte aus der eigenen Messung statt von Hand und unterdrückt unsichere Werte mit Begründung.',
    mfEn: 'Takes the beam values from your own measurement instead of typing them in, and suppresses unreliable values with a reason.',
  },
];

function Station({ icon, titel, text }: { icon: React.ReactNode; titel: React.ReactNode; text: React.ReactNode }) {
  return (
    <li className="mf-station">
      <span className="mf-station__icon" aria-hidden="true">{icon}</span>
      <h3>{titel}</h3>
      <p>{text}</p>
    </li>
  );
}

function Werkzeug({ icon, de, en, textDe, textEn }: { icon: React.ReactNode; de: string; en: string; textDe: string; textEn: string }) {
  return (
    <li className="mf-tool">
      <div className="mf-tool__head">
        <span className="mf-tool__icon" aria-hidden="true">{icon}</span>
        <h3><T de={de} en={en} /></h3>
      </div>
      <p><T de={textDe} en={textEn} /></p>
    </li>
  );
}

export default function ModeForgePage() {
  const l = spracheVonPfad(useLocation().pathname);
  useEffect(() => {
    const setze = (l: Sprache) => { document.title = TITEL[l]; };
    setze(aktuelleSprache());
    const onSprache = (e: Event) => setze((e as CustomEvent<Sprache>).detail);
    window.addEventListener(SPRACH_EREIGNIS, onSprache);
    return () => window.removeEventListener(SPRACH_EREIGNIS, onSprache);
  }, []);

  return (
    <>
      <Seo
        path={l === 'en' ? '/en/modeforge/' : '/modeforge/'}
        title={TITEL[l]}
        description={BESCHREIBUNG[l]}
        image="/media/og-modeforge.jpg"
        lang={l}
        alternates={{ de: '/modeforge/', en: '/en/modeforge/' }}
      />
      <Head>
        <script type="application/ld+json">{JSON.stringify([software(l), film(l)])}</script>
      </Head>

      <div className="s-page mf-page">
        {/* ── Held ─────────────────────────────────────────────────────── */}
        <section className="s-hero">
          <div className="s-wrap mf-hero">
            <div>
              <p className="mf-crumb">
                <Link to={lokal('/#produkte', l)}><T de="Produkte" en="Products" /></Link>
                <span aria-hidden="true">/</span>
                <T de="Laserstrahlführung" en="Laser beam delivery" />
              </p>
              <h1 className="mf-title">ModeForge <span className="mf-claim"><T de="Laserstrahlen messen, modellieren und führen. Mit Physik, die ihre Grenzen nennt." en="Measure, model and guide laser beams. With physics that states its limits." /></span></h1>
              <p className="s-lead">
                <T
                  de="ModeForge wertet Kamerabilder eines Laserstrahls aus, bestimmt Taille und M² mit Unsicherheit und rechnet den gemessenen Strahl durch Ihren Aufbau aus Linsen, Fenstern und Blenden. Alles läuft lokal im Browser, ohne Installation und ohne Upload."
                  en="ModeForge analyses camera images of a laser beam, determines waist and M² with uncertainty and propagates the measured beam through your setup of lenses, windows and apertures. Everything runs locally in your browser, with no installation and no upload."
                />
              </p>
              <div className="s-actions">
                <a className="btn btn--primary" href={APP} target="_blank" rel="noopener noreferrer"><T de="ModeForge öffnen" en="Open ModeForge" /><ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" /><span className="sr-only">{l === 'en' ? ' (opens in a new tab)' : ' (öffnet in neuem Tab)'}</span></a>
                <a className="btn btn--ghost" href={lokal('/?topic=modeforge#kontakt', l)}><T de="Lizenz oder Anpassung anfragen" en="Ask about licensing or customisation" /></a>
              </div>
              <ul className="s-trust">
                <li><Code2 size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Quelloffen (MIT und AGPL)" en="Open source (MIT and AGPL)" /></li>
                <li><ShieldCheck size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Messdaten bleiben auf Ihrem Rechner" en="Measurement data stays on your computer" /></li>
                <li><Languages size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Deutsch und Englisch" en="German and English" /></li>
              </ul>
            </div>
            <figure className="s-screen mf-hero__shot">
              <img src="/bilder/modeforge-strahlengang.webp" srcSet="/bilder/modeforge-strahlengang-800.webp 800w, /bilder/modeforge-strahlengang.webp 2000w" sizes="(max-width: 980px) 92vw, 620px" alt={l === 'en' ? 'ModeForge workbench: beam envelope through a window and a lens, output waist, pulse figures and component list' : 'ModeForge-Werkbank: Strahlverlauf durch Fenster und Linse, Ausgangstaille, Pulswerte und Bauteilliste'} width={2000} height={1250} />
              <figcaption><T de="Die Werkbank in Version 2.2: Strahlverlauf, Taille im Fokus, Pulswerte und Aperturreserve je Bauteil." en="The workbench in version 2.2: beam envelope, waist at focus, pulse figures and aperture margin per component." /></figcaption>
            </figure>
          </div>
          <div className="s-wrap">
            <dl className="s-readouts mf-readouts">
              <div><dt><T de="Referenzfälle mit bekannter Lösung" en="Reference cases with known solutions" /></dt><dd>95</dd></div>
              <div><dt><T de="automatische Tests vor Version 2.2" en="automated tests before version 2.2" /></dt><dd><T de="1.904" en="1,904" /></dd></div>
              <div><dt><T de="Ende-zu-Ende-Tests im Browser" en="end-to-end tests in the browser" /></dt><dd>51</dd></div>
            </dl>
            <div className="s-scale" aria-hidden="true" />
          </div>
        </section>

        {/* ── Messkette ────────────────────────────────────────────────── */}
        <section id="kette" className="s-sec s-sec--tight">
          <div className="s-wrap">
            <div className="s-head">
              <h2><T de="Vom Kamerabild bis zur Probe" en="From camera image to sample" /></h2>
              <p><T de="Messen, auswerten und weiterrechnen ist oft auf mehrere Programme verteilt: Profiler-Software, Tabelle, Optikprogramm. In ModeForge ist es eine durchgehende Kette, und jede Zahl trägt ihre Prüfung mit." en="Measuring, analysing and propagating is often split across several programs: profiler software, spreadsheet, optics package. In ModeForge it is one continuous chain, and every number carries its check with it." /></p>
            </div>
            <ol className="mf-chain">
              <Station icon={<Camera {...ic} />} titel={<T de="Kamerabild" en="Camera image" />} text={<T de="TIFF oder PNG, einzeln oder als Stapel entlang der Strahlachse." en="TIFF or PNG, single frames or a stack along the beam axis." />} />
              <Station icon={<ShieldCheck {...ic} />} titel={<T de="Geprüfte Strahlbreite" en="Checked beam width" />} text={<T de="Zweitmomente (D4σ) nur, wenn alle Prüfungen bestehen." en="Second moments (D4σ) only when every check passes." />} />
              <Station icon={<Activity {...ic} />} titel={<T de="Kaustik" en="Caustic" />} text={<T de="Taille, Lage und M² je Achse, mit Unsicherheitsband." en="Waist, position and M² per axis, with an uncertainty band." />} />
              <Station icon={<Crosshair {...ic} />} titel={<T de="Messquelle" en="Measured source" />} text={<T de="Das Ergebnis wird mit Herkunft als Strahlquelle übernommen." en="The result is adopted as the beam source, with its provenance." />} />
              <Station icon={<Waypoints {...ic} />} titel={<T de="Strahlengang" en="Beamline" />} text={<T de="Linsen, Fenster, Blenden: Strahl an der Probe, Fluenz, Aperturreserve." en="Lenses, windows, apertures: beam at the sample, fluence, aperture margin." />} />
            </ol>
            <div className="mf-return">
              <span className="mf-return__icon" aria-hidden="true"><Undo2 {...ic} /></span>
              <p>
                <strong><T de="Und rückwärts:" en="And backwards:" /></strong>{' '}
                <T de="Messen Sie hinter einer Messlinse, rechnet ModeForge auf die Quelle zurück. Mit getrennten Bändern für Messung, Strecke und Gesamt, und mit einer Absage, wenn die Messung die Quelle nicht trägt." en="If you measure behind a measurement lens, ModeForge calculates back to the source. With separate bands for measurement, train and total, and with a refusal when the measurement cannot support the source." />
              </p>
            </div>
          </div>
        </section>

        {/* ── Film ─────────────────────────────────────────────────────── */}
        <section id="film" className="s-band mf-film">
          <div className="s-wrap">
            <div className="mf-film__head">
              <h2><T de="Eine Kaustik-Messung in knapp zwei Minuten" en="A caustic measurement in under two minutes" /></h2>
              <p><T de="Vom Kamerabild über den Kaustik-Fit bis zur Rückrechnung hinter der Messlinse und zur Prüfung jeder Blende, einmal komplett in der echten Werkbank." en="From the camera image through the caustic fit to the back-calculation behind the measurement lens and the check of every aperture, played through once in the real workbench." /></p>
            </div>
            <figure className="mf-film__fig">
              <video controls preload="none" playsInline poster="/media/modeforge-trailer-poster.webp" width={1920} height={1080} aria-label={l === 'en' ? 'Film: caustic measurement with ModeForge' : 'Film: Kaustik-Messung mit ModeForge'}>
                <source src="/media/modeforge-trailer.mp4" type="video/mp4" />
              </video>
              <figcaption><T de="Video auf Englisch mit englischen Untertiteln, 1:52. Die Messreihe ist ein Demo-Datensatz." en="Video in English with English subtitles, 1:52. The measurement series is a demo data set." /></figcaption>
            </figure>
          </div>
        </section>

        {/* ── Werkzeuge ────────────────────────────────────────────────── */}
        <section id="funktionen" className="s-sec s-sec--fog">
          <div className="s-wrap">
            <div className="s-head">
              <h2><T de="Acht Werkzeuge, eine Werkbank" en="Eight tools, one workbench" /></h2>
              <p><T de="Jedes Werkzeug greift auf denselben Strahl und denselben Aufbau zu. Ein Ergebnis wandert per Klick weiter: vom Fit in den Strahlengang, vom Optimierer in den Aufbau." en="Every tool works on the same beam and the same setup. A result moves on with one click: from the fit into the beamline, from the optimizer into the setup." /></p>
            </div>
            <ul className="mf-tools">
              <Werkzeug icon={<Waypoints {...ic} />} de="Strahlengang" en="Beamline" textDe="Gauß-, elliptische und gemessene Strahlen durch Freistrecken, dünne und dicke Linsen, Zylinderlinsen, Platten und Blenden. Taille, Rayleigh-Länge, Divergenz und Aperturreserve je Bauteil, dazu Pulsenergie, Spitzenleistung, Fluenz und Intensität." textEn="Gaussian, elliptical and measured beams through free space, thin and thick lenses, cylindrical lenses, plates and apertures. Waist, Rayleigh range, divergence and aperture margin per component, plus pulse energy, peak power, fluence and intensity." />
              <Werkzeug icon={<ListChecks {...ic} />} de="Optimierer" en="Optimizer" textDe="Zwei-Linsen-Teleskop aus Ihrem Linsenvorrat: Suche über Paare und Positionen mit Mindestabstand und Aperturreserve, Rangliste nach Zielabweichung, Empfindlichkeit gegen Versatz, Brennweite und M²." textEn="Two-lens telescope from your lens stock: search over pairs and positions with minimum spacing and aperture margin, ranked by target deviation, with sensitivity to offset, focal length and M²." />
              <Werkzeug icon={<FileJson {...ic} />} de="Import" en="Import" textDe="Linsendaten im ZMX-Format (sequenziell) und AGF-Glaskataloge einlesen. Unbekannte Gläser halten den Import an, statt still eine Brechzahl zu schätzen." textEn="Read lens data in ZMX format (sequential) and AGF glass catalogues. Unknown glasses stop the import instead of silently guessing a refractive index." />
              <Werkzeug icon={<Activity {...ic} />} de="Strahl-Fit" en="Beam fit" textDe="Breitenwerte aus einem beliebigen Strahlprofiler einfügen: Taille, Lage, Divergenz und M² per Fit, mit Residuen und Warnung bei unplausiblen Werten." textEn="Paste width values from any beam profiler: waist, position, divergence and M² by fit, with residuals and a warning for implausible values." />
              <Werkzeug icon={<Layers {...ic} />} de="Kaustik" en="Caustic" textDe="Bildstapel entlang der Achse auswerten: Status je Messebene (nutzbar, prüfen, gesperrt) mit Begründung, Fit je Achse mit Unsicherheitsband, Übernahme als Messquelle." textEn="Analyse image stacks along the axis: status per measurement plane (usable, review, blocked) with reasons, fit per axis with an uncertainty band, adoption as measured source." />
              <Werkzeug icon={<Undo2 {...ic} />} de="Rückrechnung" en="Back-calculation" textDe="Hinter einer Messlinse gemessen? ModeForge rechnet durch die Messstrecke auf die Quelle zurück und sagt, wann die Daten dafür nicht reichen." textEn="Measured behind a measurement lens? ModeForge calculates back through the measurement train to the source and tells you when the data are not enough." />
              <Werkzeug icon={<Grid3x3 {...ic} />} de="Feld" en="Field" textDe="Skalare Feldausbreitung (Fresnel, Winkelspektrum) mit Hermite- und Laguerre-Gauß-Moden und harten Blenden, mit Kreuzcheck gegen die paraxiale Rechnung." textEn="Scalar field propagation (Fresnel, angular spectrum) with Hermite and Laguerre-Gaussian modes and hard apertures, cross-checked against the paraxial calculation." />
              <Werkzeug icon={<ScanLine {...ic} />} de="Bildanalyse" en="Analyzer" textDe="Einzelbild als TIFF oder PNG: Hintergrund, Messbereich, D4σ, 1/e², FWHM und Fit-Breite. Export als JSON, CSV und PNG." textEn="Single frame as TIFF or PNG: background, region of interest, D4σ, 1/e², FWHM and fit width. Export as JSON, CSV and PNG." />
            </ul>
            <ul className="mf-extras">
              <li><FileJson size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Projekte als einfache JSON-Dateien" en="Projects as plain JSON files" /></li>
              <li><Fingerprint size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Messbündel mit Fingerabdruck und Herkunft" en="Measurement bundles with fingerprint and provenance" /></li>
              <li><Check size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Bitgleiche Ergebnisse in Node und Chromium" en="Bit-identical results in Node and Chromium" /></li>
              <li><Code2 size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Rechenkern auch ohne Oberfläche nutzbar" en="Calculation core usable without the interface" /></li>
            </ul>
          </div>
        </section>

        {/* ── Optimierer im Bild ───────────────────────────────────────── */}
        <section className="s-sec s-sec--tight">
          <div className="s-wrap s-spot s-spot--rev">
            <div className="s-spot__text">
              <h2><T de="Teleskop auslegen, mit Ihren Linsen" en="Design a telescope with your own lenses" /></h2>
              <p className="s-sub"><T de="Sie geben Linsen, Suchbereich und Ziel vor. ModeForge prüft jede Kombination und zeigt, wie empfindlich die beste Lösung auf Toleranzen reagiert." en="You enter lenses, search range and target. ModeForge checks every combination and shows how sensitive the best solution is to tolerances." /></p>
              <ul className="s-features">
                <Feature icon={<ListChecks {...ic} />} titel={<T de="Rangliste statt Einzelergebnis" en="A ranking, not a single answer" />} text={<T de="Alle Layouts nach Abweichung vom Ziel, mit Taille und Lage." en="Every layout by deviation from target, with waist and position." />} />
                <Feature icon={<Scale {...ic} />} titel={<T de="Empfindlichkeit eingebaut" en="Sensitivity built in" />} text={<T de="Was ±1 mm Versatz, ±1 mm Brennweite oder ±0,1 M² am Ziel bewirken." en="What ±1 mm offset, ±1 mm focal length or ±0.1 M² do at the target." />} />
                <Feature icon={<Waypoints {...ic} />} titel={<T de="Direkt weiterrechnen" en="Continue straight away" />} text={<T de="Die gewählte Lösung geht per Klick in den Strahlengang." en="The chosen solution goes into the beamline with one click." />} />
              </ul>
            </div>
            <figure className="s-spot__visual s-screen">
              <img src="/bilder/modeforge-optimierer.webp" alt={l === 'en' ? 'ModeForge optimizer: ranking of two-lens layouts with deviation, waist and sensitivity, with the beam envelope of the best solution below' : 'ModeForge-Optimierer: Rangliste von Zwei-Linsen-Layouts mit Abweichung, Taille und Empfindlichkeit, darunter der Strahlverlauf der besten Lösung'} width={2000} height={1250} loading="lazy" />
              <figcaption><T de="Optimierer mit Beispieldaten: 720 Layouts geprüft, die besten acht mit Empfindlichkeit." en="Optimizer with sample data: 720 layouts checked, the best eight with sensitivity." /></figcaption>
            </figure>
          </div>
        </section>

        {/* ── Freigabe ─────────────────────────────────────────────────── */}
        <section id="pruefung" className="s-band mf-gate">
          <div className="s-wrap">
            <h2><T de="Keine Zahl ohne Freigabe." en="No number without release." /></h2>
            <div className="mf-gate__grid">
              <div className="mf-gate__text">
                <p><T de="Eine Strahlbreite erscheint nur, wenn sieben Prüfungen bestehen. Fällt eine durch, steht dort der Grund, nicht eine Schätzung. Nebenwerte bleiben sichtbar, aber als Richtwert gekennzeichnet." en="A beam width only appears when seven checks pass. If one fails, the reason is shown instead of an estimate. Secondary values stay visible but are marked as indicative." /></p>
                <p><T de="Was nur Sie wissen können, fragt ModeForge ab: ob die Bilder Rohdaten sind, ob der Sensor linear arbeitet, ob die Bildachsen den Laborachsen entsprechen. Bis das bestätigt ist, bleibt jede Messebene auf „prüfen“." en="What only you can know, ModeForge asks for: whether the images are raw data, whether the sensor is linear, whether the image axes match the lab axes. Until that is confirmed, every measurement plane stays on “review”." /></p>
              </div>
              <figure className="mf-verdict">
                <div className="mf-verdict__row">
                  <span className="mf-verdict__tag mf-verdict__tag--ja"><CircleCheck size={16} strokeWidth={2} aria-hidden="true" /><T de="Freigegeben" en="Released" /></span>
                  <img src="/bilder/modeforge-freigabe-ja.webp" alt={l === 'en' ? 'Key values of a clean beam spot: D4σ 13.98 × 9.986 pixels and 1/e² width' : 'Kernwerte eines sauberen Strahlflecks: D4σ 13,98 × 9,986 Pixel und 1/e²-Breite'} width={1240} height={295} loading="lazy" />
                </div>
                <div className="mf-verdict__row">
                  <span className="mf-verdict__tag mf-verdict__tag--nein"><Ban size={16} strokeWidth={2} aria-hidden="true" /><T de="Verweigert" en="Refused" /></span>
                  <img src="/bilder/modeforge-freigabe-nein.webp" alt={l === 'en' ? 'Key values of an image with two beam spots: D4σ suppressed, residual too high; 1/e² width only as a guide value' : 'Kernwerte eines Bildes mit zwei Strahlflecken: D4σ unterdrückt, Residuum zu hoch; 1/e²-Breite nur als Richtwert'} width={1240} height={295} loading="lazy" />
                </div>
                <div className="mf-verdict__pair">
                  <img src="/bilder/modeforge-zwei-flecken.webp" alt={l === 'en' ? 'The rejected image: two separate beam spots, the fit ellipse matches only one' : 'Das verweigerte Bild: zwei getrennte Strahlflecken, die Fit-Ellipse passt nur auf einen'} width={900} height={444} loading="lazy" />
                  <figcaption><T de="Gleicher Ablauf, zwei Testbilder aus der Prüfsuite. Unten liegen zwei Flecken im Bild: Eine einzelne Strahlbreite wäre hier eine erfundene Zahl, also gibt ModeForge keine aus." en="Same procedure, two test images from the test suite. The lower one contains two spots: a single beam width would be a made-up number here, so ModeForge reports none." /></figcaption>
                </div>
              </figure>
            </div>
            <figure className="mf-wide">
              <img src="/bilder/modeforge-kaustik-gruende.webp" alt={l === 'en' ? 'Caustic campaign with 36 planes on “review”: confirmed camera statements and the remaining reasons per plane' : 'Kaustik-Kampagne mit 36 Ebenen auf „prüfen“: bestätigte Kameraangaben und die verbleibenden Gründe je Ebene'} width={1320} height={652} loading="lazy" />
              <figcaption><T de="Kaustik-Kampagne mit 36 synthetischen Ebenen: Die Kameraangaben sind bestätigt, trotzdem bleibt jede Ebene auf „prüfen“, und ModeForge sagt, warum." en="Caustic campaign with 36 synthetic planes: the camera statements are confirmed, yet every plane stays on “review”, and ModeForge says why." /></figcaption>
            </figure>
          </div>
        </section>

        {/* ── Einordnung ───────────────────────────────────────────────── */}
        <section id="einordnung" className="s-sec">
          <div className="s-wrap">
            <div className="s-head">
              <h2><T de="Wo ModeForge hingehört" en="Where ModeForge fits" /></h2>
              <p><T de="ModeForge ersetzt weder die Software Ihrer Strahlkamera noch ein Optikdesign-Programm. Es verbindet beide: Es nimmt die Bilder aus der Messung und führt den gemessenen Strahl durch Ihren Aufbau." en="ModeForge replaces neither your beam camera software nor an optical design program. It connects the two: it takes the images from the measurement and carries the measured beam through your setup." /></p>
            </div>
            <ul className="mf-fit">
              {GRUPPEN.map((g) => (
                <li key={g.de}>
                  <div className="mf-fit__head">
                    <span className="mf-fit__icon" aria-hidden="true">{g.icon}</span>
                    <h3><T de={g.de} en={g.en} /></h3>
                  </div>
                  <p className="mf-fit__label"><T de="Stark bei" en="Strong at" /></p>
                  <p><T de={g.starkDe} en={g.starkEn} /></p>
                  <div className="mf-fit__mf">
                    <p className="mf-fit__label"><T de="Was ModeForge beiträgt" en="What ModeForge adds" /></p>
                    <p><T de={g.mfDe} en={g.mfEn} /></p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="s-note"><T de="Die Einordnung beschreibt typische Stärken dieser Werkzeuggruppen nach öffentlichen Unterlagen, Stand Dezember 2026. Einzelne Produkte können mehr oder anderes bieten." en="This overview describes typical strengths of these groups of tools based on public documentation, as of December 2026. Individual products may offer more or different features." /></p>
          </div>
        </section>

        {/* ── Gebaut mit der Bridge ────────────────────────────────────── */}
        <section id="entwicklung" className="s-sec s-sec--fog">
          <div className="s-wrap">
            <div className="s-head">
              <h2><T de="Gebaut mit der Agent Worker Bridge" en="Built with the Agent Worker Bridge" /></h2>
              <p><T de="ModeForge ist in drei Monaten entstanden, vom ersten Strahlengang am 1. Juli bis zu Version 2.2 am 2. Oktober 2026: 403 Commits, entwickelt mit unserer eigenen Bridge. Ein Mensch gibt die Richtung vor, ein starkes Modell führt, günstige Modelle setzen um, fremde Modelle prüfen." en="ModeForge was built in three months, from the first beamline on 1 July to version 2.2 on 2 October 2026: 403 commits, developed with our own bridge. A human sets the direction, a strong model leads, low-cost models implement, models from other vendors review." /></p>
            </div>
            <ol className="mf-roles">
              <li>
                <span className="mf-roles__icon" aria-hidden="true"><Users {...ic} /></span>
                <h3><T de="Entscheiden" en="Decide" /></h3>
                <p><T de="Ziele, Freigaben und der Release kommen vom Menschen, etwa die Vorgabe, vor Version 2.2 jede Seite prüfen zu lassen und nur bei grünem Ergebnis zu veröffentlichen." en="Goals, approvals and the release come from a human, for example the instruction to have every page reviewed before version 2.2 and to publish only on a green result." /></p>
              </li>
              <li>
                <span className="mf-roles__icon" aria-hidden="true"><Waypoints {...ic} /></span>
                <h3><T de="Planen und führen" en="Plan and lead" /></h3>
                <p><T de="Ein starkes Modell zerlegt die Arbeit in Aufträge, gibt sie über die Bridge weiter und prüft jedes Ergebnis, bevor es in den Code kommt." en="A strong model breaks the work into tasks, hands them out through the bridge and checks every result before it enters the code." /></p>
              </li>
              <li>
                <span className="mf-roles__icon" aria-hidden="true"><Wrench {...ic} /></span>
                <h3><T de="Umsetzen" en="Implement" /></h3>
                <p><T de="Günstige Worker-Modelle schreiben Code, Texte und Tests in eigenen Arbeitskopien und führen die freigegebenen Tests selbst aus." en="Low-cost worker models write code, texts and tests in their own working copies and run the approved tests themselves." /></p>
              </li>
              <li>
                <span className="mf-roles__icon" aria-hidden="true"><ShieldCheck {...ic} /></span>
                <h3><T de="Gegenprüfen" en="Cross-check" /></h3>
                <p><T de="Pläne, Mathematik, Code und Übersetzungen prüften Modelle von vier Herstellern, jeweils mit schriftlichem Prüfbericht im Projekt." en="Plans, mathematics, code and translations were reviewed by models from four vendors, each with a written review report in the project." /></p>
              </li>
            </ol>
            <dl className="s-readouts mf-readouts mf-readouts--dev">
              <div><dt><T de="Worker-Aufrufe über die Bridge" en="worker calls through the bridge" /></dt><dd><T de="2.866" en="2,866" /></dd></div>
              <div><dt><T de="geschätzte Worker-Kosten, gesamt" en="estimated worker cost, total" /></dt><dd><T de="18 US-$" en="US$ 18" /></dd></div>
              <div><dt><T de="Befunde an die Bridge zurück" en="findings fed back to the bridge" /></dt><dd>9</dd></div>
            </dl>
            <div className="mf-example">
              <p className="mf-example__label"><T de="Beispiel aus Version 2.2" en="Example from version 2.2" /></p>
              <p><T de="Fünf Prüfer-Modelle sahen sich jede Seite und jedes Werkzeug auf Deutsch und Englisch an. Die angenommenen Befunde setzte ein Worker über die Bridge um, in sechs getrennten Aufträgen. Der Manager prüfte jeden Patch, die Testsuite lief, erst dann kam der Commit. Abgelehnte Befunde stehen mit Begründung im Protokoll." en="Five reviewer models looked at every page and every tool in German and English. A worker implemented the accepted findings through the bridge, in six separate tasks. The manager checked every patch, the test suite ran, and only then came the commit. Rejected findings are recorded with a reason." /></p>
            </div>
            <p className="s-note"><T de="ModeForge war zugleich ein Härtetest für die Bridge: Neun dokumentierte Befunde aus diesem Projekt gingen als Fehlerberichte an die Bridge zurück, etwa dass sie TypeScript-Dateien anfangs gar nicht schreiben durfte. Kosten: Summe der geschätzten API-Kosten aller Worker-Aufrufe im Bridge-Protokoll vom 2. Juli bis 2. Oktober 2026, ohne die Abonnements für Manager- und Prüfmodelle." en="ModeForge was also a stress test for the bridge: nine documented findings from this project went back to the bridge as bug reports, for example that it initially could not write TypeScript files at all. Cost: sum of the estimated API cost of all worker calls in the bridge log from 2 July to 2 October 2026, excluding the subscriptions for manager and reviewer models." /></p>
            <div className="s-actions">
              <Link className="btn btn--primary" to={lokal('/bridge/', l)}><T de="Agent Worker Bridge ansehen" en="See the Agent Worker Bridge" /></Link>
              <a className="btn btn--ghost" href={QUELLTEXT} target="_blank" rel="noopener noreferrer"><Github size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Quelltext und Prüfspur" en="Source code and review trail" /><span className="sr-only">{l === 'en' ? ' (opens in a new tab)' : ' (öffnet in neuem Tab)'}</span></a>
            </div>
          </div>
        </section>

        {/* ── Grenzen ──────────────────────────────────────────────────── */}
        <section id="grenzen" className="s-sec s-sec--tight">
          <div className="s-wrap s-spot">
            <div className="s-spot__text">
              <h2><T de="Was ModeForge nicht kann" en="What ModeForge does not do" /></h2>
              <p className="s-sub"><T de="Ein Werkzeug, das Grenzen verschweigt, liefert irgendwann falsche Zahlen. Deshalb stehen sie hier und in der Werkbank selbst." en="A tool that hides its limits will eventually produce wrong numbers. That is why they are listed here and in the workbench itself." /></p>
              <ul className="mf-limits">
                <li><T de="Paraxiale Rechnung: Aberrationen werden nicht modelliert." en="Paraxial calculation: aberrations are not modelled." /></li>
                <li><T de="Eine Wellenlänge je Rechenlauf." en="One wavelength per run." /></li>
                <li><T de="ZMX-Import nur für sphärische Flächen. Asphären, Verkippungen und Spiegel halten den Import an." en="ZMX import for spherical surfaces only. Aspheres, tilts and mirrors stop the import." /></li>
                <li><T de="Skalare Feldrechnung, Gitter bis 256 × 256 Punkte." en="Scalar field calculation, grids up to 256 × 256 points." /></li>
                <li><T de="Prüfungen und Kalibrierung sind an synthetischen Messreihen belegt. Ein Vergleich an echten Kamerabildern verschiedener Hersteller steht noch aus." en="Checks and calibration are verified on synthetic measurement series. A comparison on real camera images from different manufacturers is still pending." /></li>
                <li><T de="ModeForge ist ein Auswertewerkzeug, kein Messgerät und keine zertifizierte Normprüfung." en="ModeForge is an analysis tool, not a measuring instrument and not a certified standards test." /></li>
              </ul>
            </div>
            <figure className="s-spot__visual mf-quote">
              <div className="mf-quote__box">
                <p className="mf-quote__title"><T de="KREUZCHECK — FELD vs FAST MODE BEI z = 207 mm" en="CROSS-CHECK — FIELD vs FAST MODE AT z = 207 mm" /></p>
                <p className="mf-quote__value"><T de="Feld wx 681 µm vs paraxial 697 µm · Δ 2,22 %" en="Field wx 681 µm vs paraxial 697 µm · Δ 2.22 %" /></p>
                <p><T de="SAMPLING-GRENZE - das Gitter kann dieses Ergebnis nicht auflösen (siehe Warnungen unten): Die Abweichung ist ein Gitter-Artefakt, keine Physik. Dem Feldbild nahe dem Fokus nicht vertrauen." en="SAMPLING LIMIT - the grid cannot resolve this result (see warnings below): the deviation is a grid artifact, not physics. Do not trust the field image near the focus." /></p>
              </div>
              <figcaption><T de="Wörtliche Meldung der Werkbank im Feldmodus (Beispiel-Strahlengang, Gitter 48 × 48): Auch die Feldrechnung prüft sich selbst und sagt, wann ihr Ergebnis nicht trägt." en="Verbatim message from the workbench in field mode (sample beamline, 48 × 48 grid): the field calculation checks itself too and says when its result does not hold." /></figcaption>
            </figure>
          </div>
        </section>

        {/* ── Lizenz ───────────────────────────────────────────────────── */}
        <section id="lizenz" className="s-sec s-sec--fog">
          <div className="s-wrap">
            <div className="s-head">
              <h2><T de="Frei nutzen, kommerziell einbinden" en="Use it freely, integrate it commercially" /></h2>
              <p><T de="Die Werkbank im Browser ist kostenlos und ohne Konto nutzbar. Wer ModeForge in eigene Produkte einbauen oder anpassen lassen will, bekommt dafür eine Lizenz oder ein Angebot." en="The browser workbench is free and needs no account. If you want to build ModeForge into your own products or have it adapted, we offer a licence or a quote." /></p>
            </div>
            <div className="mf-plans">
              <div className="s-card">
                <Pill ton="gruen"><T de="Kostenlos" en="Free" /></Pill>
                <h3><T de="Im Browser nutzen" en="Use it in your browser" /></h3>
                <p><T de="Alle acht Werkzeuge, ohne Installation und ohne Upload. Projekte speichern Sie als Datei auf Ihrem Rechner." en="All eight tools, with no installation and no upload. You save projects as files on your own computer." /></p>
                <a className="mf-link" href={APP} target="_blank" rel="noopener noreferrer"><T de="ModeForge öffnen" en="Open ModeForge" /><ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" /><span className="sr-only">{l === 'en' ? ' (opens in a new tab)' : ' (öffnet in neuem Tab)'}</span></a>
              </div>
              <div className="s-card">
                <Pill ton="blau"><T de="Lizenz" en="Licence" /></Pill>
                <h3><T de="In eigene Produkte einbinden" en="Integrate into your products" /></h3>
                <p><T de="Optik, Feld und Oberfläche stehen unter MIT. Bildanalyse und Kaustik stehen unter AGPL; für geschlossene Produkte gibt es eine kommerzielle Lizenz." en="Optics, field and interface are MIT-licensed. The analyzer and caustic parts are AGPL; for closed products a commercial licence is available." /></p>
                <a className="mf-link" href={lokal('/?topic=modeforge#kontakt', l)}><T de="Lizenz anfragen" en="Ask about a licence" /></a>
              </div>
              <div className="s-card">
                <Pill ton="violett"><T de="Auftrag" en="Commission" /></Pill>
                <h3><T de="Anpassen lassen" en="Have it adapted" /></h3>
                <p><T de="Anbindung Ihrer Kamera, eigene Prüfungen, Auswertung im Messablauf oder eine Version für Ihr Labor." en="Connecting your camera, custom checks, analysis inside your measurement workflow or a version for your lab." /></p>
                <a className="mf-link" href={lokal('/?topic=loesung#kontakt', l)}><T de="Aufgabe schildern" en="Describe your task" /></a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
