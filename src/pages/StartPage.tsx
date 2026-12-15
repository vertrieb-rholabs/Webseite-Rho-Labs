import { useEffect } from 'react';
import { Head } from 'vite-react-ssg';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight, Atom, Bot, Check, Cpu, FlaskConical, GitCompareArrows, GraduationCap, HardDrive, Layers,
  Mail, MapPin, Microscope, Phone, Play, Repeat, ScanLine, ShieldCheck, Sparkles, Wallet, Workflow,
} from 'lucide-react';
import Seo from '../components/Seo';
import { Feature, Pill, T } from '../components/Bausteine';
import BsfzSiegel from '../components/BsfzSiegel';
import chartSvg from '../content/rhocoat-chart.svg.html?raw';
import struktur from '../content/struktur.html?raw';
import { CONTACT_EMAIL, KONTAKT_TELEFON, SITE_URL, SOZIALE_PROFILE } from '../constants';
import { SPRACH_EREIGNIS, aktuelleSprache, lokal, spracheVonPfad, type Sprache } from '../sprache';
import { nurSprache } from '../nurSprache';
import '../styles/start.css';
import '../styles/struktur.css';

/* Startseite seit der Neuausrichtung (Dezember 2026): „Software. Science. AI.“
   Beide Sprachen stehen im HTML; sichtbar ist die in <html data-lang>.
   Alle Aussagen über Wettbewerber sind geprüft (recherche/v4); hier stehen
   bewusst nur Aussagen über die eigenen Produkte. */

const TITEL = { de: 'Rho-Labs: Software für KI-Agenten und Optik | Science. AI.', en: 'Rho-Labs: Software for AI Agents and Optics | Science. AI.' };

const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': SITE_URL + '/#website',
  name: 'Rho-Labs',
  url: SITE_URL + '/',
  inLanguage: ['de', 'en'],
  publisher: { '@id': SITE_URL + '/#organization' },
};
const BESCHREIBUNG = {
  de: 'Rho-Labs entwickelt Software für Science und AI: die Agent Worker Bridge für KI-Teams, RhoCoat für optische Schichten und ModeForge für Laserstrahlen.',
  en: 'Rho-Labs builds software for science and AI: the Agent Worker Bridge for AI coding teams, RhoCoat for optical coatings and ModeForge for laser beams.',
};

const ORGANISATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': SITE_URL + '/#organization',
  name: 'Rho-Labs',
  url: SITE_URL + '/',
  logo: SITE_URL + '/logo.png',
  email: CONTACT_EMAIL,
  address: { '@type': 'PostalAddress', streetAddress: 'Feldstraße 15', postalCode: '99848', addressLocality: 'Wutha-Farnroda', addressCountry: 'DE' },
  sameAs: SOZIALE_PROFILE.map((p) => p.href),
};

/* Anfrageformular: baut eine E-Mail an info@rholabs.de und öffnet das
   E-Mail-Programm. Kein Server, keine Speicherung (Entscheidung 14.12.2026).
   ?topic=… und Knöpfe mit data-topic wählen das Anliegen vor. */
function useAnfrageformular() {
  useEffect(() => {
    const form = document.getElementById('kontaktformular') as HTMLFormElement | null;
    const anliegen = document.getElementById('k-anliegen') as HTMLSelectElement | null;
    const status = document.getElementById('k-status');
    if (!form || !anliegen) return undefined;
    const wert = (id: string) => ((document.getElementById(id) as HTMLInputElement | null)?.value ?? '').trim();
    const texte = (l: Sprache) => {
      Array.from(anliegen.options).forEach((o) => { const t = o.dataset[l]; if (t) o.textContent = t; });
      document.querySelectorAll<HTMLInputElement>('[data-ph-de]').forEach((el) => {
        el.placeholder = (l === 'de' ? el.dataset.phDe : el.dataset.phEn) ?? '';
      });
      if (status) status.textContent = '';
      document.title = TITEL[l];
    };
    const onSprache = (e: Event) => texte((e as CustomEvent<Sprache>).detail);
    const onSubmit = (ev: Event) => {
      ev.preventDefault();
      if (!form.reportValidity() || wert('k-web')) return;
      const thema = anliegen.options[anliegen.selectedIndex]?.text ?? '';
      const org = wert('k-org');
      const betreff = '[' + thema + '] ' + wert('k-name') + (org ? ', ' + org : '');
      const text = wert('k-msg') + '\n\n' + wert('k-name') + (org ? '\n' + org : '') + '\n' + wert('k-email');
      window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(betreff) + '&body=' + encodeURIComponent(text);
      if (status) {
        status.textContent = aktuelleSprache() === 'de'
          ? 'Ihr E-Mail-Programm sollte sich jetzt mit der fertigen Nachricht öffnen. Bitte senden Sie sie dort ab.'
          : 'Your email program should now open with the message filled in. Please send it from there.';
      }
    };
    const themaLinks = Array.from(document.querySelectorAll<HTMLElement>('[data-topic]'));
    const onThema = (e: Event) => {
      const t = (e.currentTarget as HTMLElement).dataset.topic;
      if (t && anliegen.querySelector('option[value="' + t + '"]')) anliegen.value = t;
      window.setTimeout(() => (document.getElementById('k-name') as HTMLInputElement | null)?.focus({ preventScroll: true }), 500);
    };
    const tp = new URLSearchParams(window.location.search).get('topic');
    if (tp && anliegen.querySelector('option[value="' + tp + '"]')) anliegen.value = tp;
    texte(aktuelleSprache());
    form.addEventListener('submit', onSubmit);
    themaLinks.forEach((a) => a.addEventListener('click', onThema));
    window.addEventListener(SPRACH_EREIGNIS, onSprache);
    return () => {
      form.removeEventListener('submit', onSubmit);
      themaLinks.forEach((a) => a.removeEventListener('click', onThema));
      window.removeEventListener(SPRACH_EREIGNIS, onSprache);
    };
  }, []);
}

const ANLIEGEN = [
  ['loesung', 'Individuelle Lösung', 'Custom solution'],
  ['bridge', 'Agent Worker Bridge: Frühzugang', 'Agent Worker Bridge: early access'],
  ['rhocoat', 'RhoCoat: Beta-Zugang', 'RhoCoat: beta access'],
  ['modeforge', 'ModeForge: Lizenz oder Integration', 'ModeForge: licensing or integration'],
  ['forschung', 'Zusammenarbeit in Forschung und Entwicklung', 'Research and development collaboration'],
  ['sonstiges', 'Etwas anderes', 'Something else'],
];

export default function StartPage() {
  useAnfrageformular();
  const l = spracheVonPfad(useLocation().pathname);
  const ic = { size: 20, strokeWidth: 1.8 };

  return (
    <>
      <Seo
        path={l === 'en' ? '/en/' : '/'}
        title={TITEL[l]}
        description={BESCHREIBUNG[l]}
        image="/media/og-start.jpg"
        lang={l}
        alternates={{ de: '/', en: '/en/' }}
      />
      <Head>
        <script type="application/ld+json">{JSON.stringify([ORGANISATION, WEBSITE])}</script>
      </Head>

      <div className="s-page">
        {/* ── Held ─────────────────────────────────────────────────────── */}
        <section className="s-hero">
          <div className="s-wrap s-hero__grid">
            <div>
              <h1 className="s-claim">Software.<br />Science.<br />AI.</h1>
              <p className="s-lead">
                <T
                  de="Rho-Labs baut Werkzeuge, mit denen KI-Agenten Software entwickeln, optische Schichten auslegen und Laserstrahlen berechnen. Jedes Ergebnis ist geprüft, oder die Software sagt Ihnen, warum es keins gibt."
                  en="Rho-Labs builds tools with which AI agents develop software, design optical coatings and compute laser beams. Every result is checked, or the software tells you why there isn’t one."
                />
              </p>
              <div className="s-actions">
                <a className="btn btn--primary" href="#kontakt" data-topic="loesung"><T de="Projekt besprechen" en="Discuss a project" /></a>
                <a className="btn btn--ghost" href="#produkte"><T de="Produkte ansehen" en="See our products" /></a>
              </div>
              <ul className="s-trust">
                <li><ShieldCheck size={17} strokeWidth={1.8} aria-hidden="true" /><T de="FuE von der BSFZ bescheinigt" en="R&D certified by the BSFZ" /></li>
                <li><HardDrive size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Auf Wunsch komplett lokal" en="Fully local if you wish" /></li>
                <li><MapPin size={17} strokeWidth={1.8} aria-hidden="true" /><T de="Entwickelt in Thüringen" en="Built in Thuringia" /></li>
              </ul>
            </div>
            <figure className="s-collage">
              <div className="s-collage__stage">
                <a className="s-shot s-shot--a" href={lokal('/bridge/', l)}>
                  <img src="/bilder/bridge-konsole.webp" srcSet="/bilder/bridge-konsole-800.webp 800w, /bilder/bridge-konsole.webp 1400w" sizes="(max-width: 980px) 90vw, 640px" alt={l === 'en' ? 'Bridge Console: activity with running jobs of different models' : 'Bridge-Konsole: Aktivität mit laufenden Aufträgen verschiedener Modelle'} width={1400} height={875} />
                  <span className="s-shot__tag">Agent Worker Bridge</span>
                </a>
                <a className="s-shot s-shot--b" href="#modeforge">
                  <img src="/bilder/modeforge-workbench.webp" srcSet="/bilder/modeforge-workbench-800.webp 800w, /bilder/modeforge-workbench.webp 1600w" sizes="(max-width: 980px) 70vw, 460px" alt={l === 'en' ? 'ModeForge workbench: beam envelope through a lens' : 'ModeForge-Werkbank: Strahlverlauf durch eine Linse'} width={1600} height={972} loading="lazy" decoding="async" />
                  <span className="s-shot__tag">ModeForge</span>
                </a>
              </div>
              <figcaption><T de="Echte Oberflächen: die Bridge-Konsole mit Beispieldaten und die ModeForge-Werkbank." en="Real interfaces: the bridge console with sample data and the ModeForge workbench." /></figcaption>
            </figure>
          </div>
          <div className="s-wrap"><div className="s-scale" aria-hidden="true" /></div>
        </section>

        {/* ── Produktübersicht ─────────────────────────────────────────── */}
        <section id="produkte" className="s-sec s-sec--tight">
          <div className="s-wrap">
            <div className="s-head">
              <h2><T de="Drei Werkzeuge, ein Anspruch" en="Three tools, one standard" /></h2>
              <p><T de="Ob Codeänderung, Beschichtungsentwurf oder Strahlbreite: Ein Ergebnis gilt bei uns erst, wenn es geprüft ist. Wenn es nicht trägt, sagt die Software, warum." en="Whether a code change, a coating design or a beam width: a result only counts once it has been checked. If it does not hold, the software says why." /></p>
            </div>
            <div className="s-index">
              <a className="s-tile" href="#bridge">
                <div className="s-tile__top"><span className="s-tile__icon" aria-hidden="true"><Workflow {...ic} /></span><Pill ton="violett"><T de="Frühzugang" en="Early access" /></Pill></div>
                <h3>Agent Worker Bridge</h3>
                <p className="s-tile__kind"><T de="KI in der Softwareentwicklung" en="AI in software development" /></p>
                <p><T de="Ihr KI-Assistent führt ein Team aus Modellen vieler Hersteller, mit festen Regeln und Ihrer Freigabe." en="Your AI assistant leads a team of models from many vendors, with fixed rules and your approval." /></p>
              </a>
              <a className="s-tile" href="#rhocoat">
                <div className="s-tile__top"><span className="s-tile__icon" aria-hidden="true"><Layers {...ic} /></span><Pill ton="amber"><T de="Beta in Vorbereitung" en="Beta in preparation" /></Pill></div>
                <h3>RhoCoat</h3>
                <p className="s-tile__kind"><T de="Optische Beschichtungen" en="Optical coatings" /></p>
                <p><T de="Kein Entwurf, der sich beim Nachrechnen ändert. Bedienbar mit der KI Ihrer Wahl." en="No design that changes when you recompute it. Operable with the AI of your choice." /></p>
              </a>
              <a className="s-tile" href="#modeforge">
                <div className="s-tile__top"><span className="s-tile__icon" aria-hidden="true"><Sparkles {...ic} /></span><Pill ton="gruen"><T de="Frei nutzbar" en="Free to use" /></Pill></div>
                <h3>ModeForge</h3>
                <p className="s-tile__kind"><T de="Laserstrahlführung" en="Laser beam delivery" /></p>
                <p><T de="Messen und rechnen in einem Werkzeug. Keine Strahlbreite ohne bestandene Prüfungen." en="Measure and compute in one tool. No beam width without passed checks." /></p>
              </a>
            </div>
          </div>
        </section>

        {/* ── Agent Worker Bridge ──────────────────────────────────────── */}
        <section id="bridge" className="s-sec s-sec--fog">
          <div className="s-wrap s-spot">
            <div className="s-spot__text">
              <p className="s-mark"><Workflow size={18} strokeWidth={1.8} aria-hidden="true" /><T de="KI in der Softwareentwicklung" en="AI in software development" /></p>
              <h2>Agent Worker Bridge</h2>
              <p className="s-sub"><T de="Viele KI-Agenten. Ein Leitstand." en="Many AI agents. One control room." /></p>
              <p className="s-text"><T de="Sie bleiben in Claude Code oder Codex. Die Bridge wird als Erweiterung eingebunden, und Ihr Assistent gibt Arbeit zusätzlich an Modelle anderer Hersteller und an lokale Modelle ab, was seine eigenen Unteragenten nicht tun." en="You stay in Claude Code or Codex. The bridge plugs in as an extension, and your assistant additionally hands work to models from other vendors and to local models, which its own sub-agents do not." /></p>
              <ul className="s-features">
                <Feature icon={<GitCompareArrows {...ic} />} titel={<T de="Wettbewerb statt fester Rollen" en="Competition instead of fixed roles" />} text={<T de="Mehrere Pläne und Lösungen im Wettstreit, am echten Projekt geprüft. Tests haben das letzte Wort." en="Several plans and solutions compete, checked against the real project. Tests have the final say." />} />
                <Feature icon={<Wallet {...ic} />} titel={<T de="Budget vor jedem Aufruf" en="Budget before every call" />} text={<T de="Jede Anfrage wird vorher gegen Ihr Budget gerechnet. Kein Abo: Sie zahlen die Modelle direkt beim Anbieter." en="Every request is checked against your budget first. No subscription: you pay the models directly at the provider." />} />
                <Feature icon={<Cpu {...ic} />} titel={<T de="Lokal und Cloud in einem Team" en="Local and cloud in one team" />} text={<T de="Ein Modell auf Ihrer Grafikkarte arbeitet Seite an Seite mit Cloud-Modellen, unter einem Kostenbuch." en="A model on your graphics card works alongside cloud models, under one cost ledger." />} />
                <Feature icon={<ShieldCheck {...ic} />} titel={<T de="Kein Push ohne Mensch" en="No push without a person" />} text={<T de="Die Bridge führt lokal zusammen, veröffentlicht aber nie selbst. Das letzte Go geben Sie." en="The bridge merges locally but never publishes on its own. The final go is yours." />} />
              </ul>
              <div className="s-actions">
                <Link className="btn btn--primary" to={lokal('/bridge/', l)}><T de="So funktioniert die Bridge" en="How the bridge works" /></Link>
                <a className="btn btn--ghost" href="#kontakt" data-topic="bridge"><T de="Frühzugang anfragen" en="Request early access" /></a>
              </div>
            </div>
            <div className="s-spot__visual">
              <a className="s-film" href={lokal('/bridge/#kurzfilm', l)}>
                {l === 'en'
                  ? <img src="/media/bridge-kurzfilm-en-poster.webp" alt="Still from the short film: your AI assistant as team lead, with models from DeepSeek, OpenAI, Anthropic and a local model below" width={1920} height={1080} loading="lazy" />
                  : <img src="/media/bridge-kurzfilm-poster.webp" alt="Standbild aus dem Kurzfilm: Ihr KI-Assistent als Teamleiter, darunter Modelle von DeepSeek, OpenAI, Anthropic und ein lokales Modell" width={1920} height={1080} loading="lazy" />}
                <span className="s-film__play" aria-hidden="true"><Play size={26} strokeWidth={2} /></span>
                <span className="s-film__label"><T de="Was ist die Bridge?" en="What is the bridge?" /><small><T de="1:23" en="1:32" /></small></span>
              </a>
              <dl className="s-readouts">
                <div><dt><T de="Anbieter" en="Vendors" /></dt><dd>3 <small><T de="+ lokal" en="+ local" /></small></dd></div>
                <div><dt><T de="Eskalationsstufen" en="Escalation levels" /></dt><dd>4</dd></div>
                <div><dt><T de="Freigabe" en="Approval" /></dt><dd><T de="Ihre" en="Yours" /></dd></div>
              </dl>
            </div>
          </div>
          <div className="s-wrap s-struktur" dangerouslySetInnerHTML={{ __html: nurSprache(struktur, l) }} />
        </section>

        {/* ── RhoCoat ──────────────────────────────────────────────────── */}
        <section id="rhocoat" className="s-sec">
          <div className="s-wrap s-spot s-spot--rev">
            <div className="s-spot__text">
              <p className="s-mark"><Layers size={18} strokeWidth={1.8} aria-hidden="true" /><T de="Optische Beschichtungen" en="Optical coatings" /></p>
              <h2>RhoCoat</h2>
              <p className="s-sub"><T de="Optische Dünnschichten entwerfen, reproduzierbar und physikalisch geprüft." en="Design optical thin-film coatings, reproducible and physically checked." /></p>
              <div className="s-callout">
                <Bot size={22} strokeWidth={1.8} aria-hidden="true" />
                <p><T de={<><b>MCP-gestützt: arbeiten mit der KI Ihrer Wahl.</b> Ob Claude, Codex oder ein lokales Modell: Ihre KI legt Schichtsysteme an, startet Rechnungen und erklärt Ergebnisse. Statt langer Schulung beschreiben Sie, was Sie brauchen.</>} en={<><b>MCP-enabled: work with the AI of your choice.</b> Whether Claude, Codex or a local model: your AI sets up layer stacks, starts calculations and explains results. Instead of long training, you describe what you need.</>} /></p>
              </div>
              <ul className="s-features">
                <Feature icon={<Repeat {...ic} />} titel={<T de="Dasselbe Ergebnis auf jeder Kernzahl" en="The same result on any number of cores" />} text={<T de="Parallele Optimierung bleibt wiederholbar: gleicher Entwurf, gleiche Gütezahl." en="Parallel optimisation stays repeatable: same design, same merit value." />} />
                <Feature icon={<Atom {...ic} />} titel={<T de="Physik zuerst" en="Physics first" />} text={<T de="Stabile Rechnung auch bei dicken, absorbierenden Schichten; schnelle Rechenwege werden gegen die genaue Rechnung abgesichert." en="Stable computation even for thick, absorbing layers; fast paths are checked against the exact calculation." />} />
                <Feature icon={<ShieldCheck {...ic} />} titel={<T de="Die KI rechnet nie selbst" en="The AI never does the maths" />} text={<T de="Jede Zahl stammt aus dem physikalischen Rechenkern, nie aus dem Sprachmodell. Auf Wunsch bleibt alles lokal." en="Every number comes from the physics core, never from the language model. Everything can stay local." />} />
              </ul>
              <div className="s-actions">
                <a className="btn btn--primary" href="#kontakt" data-topic="rhocoat"><T de="Beta-Zugang anfragen" en="Request beta access" /></a>
              </div>
              <p className="s-note"><T de="Für Beschichter, Optikentwicklung und Forschungsgruppen. Läuft unter Windows. Das zugehörige Forschungsvorhaben ist von der BSFZ als FuE bescheinigt." en="For coating shops, optics development and research groups. Runs on Windows. The related research project is certified as R&D by the BSFZ." /></p>
            </div>
            <figure className="s-spot__visual s-chart">
              <div className="s-chart__frame" dangerouslySetInnerHTML={{ __html: nurSprache(chartSvg, l) }} />
              <dl className="s-readouts">
                <div><dt><T de="Restreflexion" en="Residual reflectance" /></dt><dd><T de="< 0,25" en="< 0.25" /> <small>%</small></dd></div>
                <div><dt><T de="Bereich" en="Range" /></dt><dd>420–680 <small>nm</small></dd></div>
                <div><dt><T de="Schichten" en="Layers" /></dt><dd>4</dd></div>
              </dl>
              <figcaption><T de="Beispielrechnung: Breitband-Entspiegelung aus vier Schichten auf Glas, eine Fläche, ohne Materialdispersion. Ohne Beschichtung reflektiert Glas rund 4,3 %." en="Example calculation: four-layer broadband anti-reflection coating on glass, one surface, without material dispersion. Uncoated glass reflects about 4.3 %." /></figcaption>
            </figure>
          </div>
        </section>

        {/* ── ModeForge ────────────────────────────────────────────────── */}
        <section id="modeforge" className="s-sec s-sec--fog">
          <div className="s-wrap s-spot">
            <div className="s-spot__text">
              <p className="s-mark"><Sparkles size={18} strokeWidth={1.8} aria-hidden="true" /><T de="Laserstrahlführung" en="Laser beam delivery" /></p>
              <h2>ModeForge</h2>
              <p className="s-sub"><T de="Laserstrahlen messen, modellieren und führen, direkt im Browser." en="Measure, model and guide laser beams, right in your browser." /></p>
              <ul className="s-features">
                <Feature icon={<ScanLine {...ic} />} titel={<T de="Vom Kamerabild bis zur Strahlführung" en="From camera image to beam path" />} text={<T de="Strahlqualität aus Bildern bestimmen und direkt durch Linsen, Fenster und Blenden rechnen. Ohne Export, ohne Abtippen." en="Determine beam quality from images and propagate it through lenses, windows and apertures. No export, no retyping." />} />
                <Feature icon={<Check {...ic} />} titel={<T de="Keine Zahl ohne Freigabe" en="No number without release" />} text={<T de="Eine Strahlbreite erscheint nur, wenn sieben Prüfungen bestehen. Sonst nennt ModeForge den Grund." en="A beam width only appears when seven checks pass. Otherwise ModeForge states the reason." />} />
                <Feature icon={<HardDrive {...ic} />} titel={<T de="Ihre Messdaten bleiben bei Ihnen" en="Your measurement data stays with you" />} text={<T de="Alles rechnet lokal im Browser: kein Upload, kein Konto, keine Installation." en="Everything is computed locally in your browser: no upload, no account, no installation." />} />
                <Feature icon={<Workflow {...ic} />} titel={<T de="Gebaut mit der Agent Worker Bridge" en="Built with the Agent Worker Bridge" />} text={<T de="403 Commits in drei Monaten: Ein starkes Modell führte, günstige Modelle setzten über die Bridge um, Modelle von vier Herstellern prüften." en="403 commits in three months: a strong model led, low-cost models implemented through the bridge, models from four vendors reviewed." />} />
              </ul>
              <dl className="s-readouts s-readouts--inline">
                <div><dt><T de="Referenzfälle vor jeder Veröffentlichung" en="Reference cases before every release" /></dt><dd>95</dd></div>
                <div><dt><T de="Prüfungen je Strahlbreite" en="Checks per beam width" /></dt><dd>7</dd></div>
              </dl>
              <div className="s-actions">
                <Link className="btn btn--primary" to={lokal('/modeforge/', l)}><T de="Mehr zu ModeForge" en="More about ModeForge" /></Link>
                <a className="btn btn--ghost" href="https://modeforge.de/" target="_blank" rel="noopener noreferrer"><T de="ModeForge öffnen" en="Open ModeForge" /><ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" /><span className="sr-only">{l === 'en' ? ' (opens in a new tab)' : ' (öffnet in neuem Tab)'}</span></a>
              </div>
              <p className="s-note"><T de="Frei nutzbar und quelloffen; für die Einbindung in eigene Produkte gibt es eine kommerzielle Lizenz. Gültigkeitsbereich: paraxiale Rechnung, eine Wellenlänge je Lauf." en="Free to use and open source; a commercial licence is available for integration into your own products. Scope: paraxial calculation, one wavelength per run." /></p>
            </div>
            <figure className="s-spot__visual s-screen">
              <img src="/bilder/modeforge-workbench.webp" alt={l === 'en' ? 'ModeForge workbench: beam envelope, pulse figures and aperture margin per component' : 'ModeForge-Arbeitsfläche: Strahlverlauf, Pulswerte und Aperturreserve je Bauteil'} width={1600} height={972} loading="lazy" />
              <figcaption><T de="Die ModeForge-Arbeitsfläche: Strahlverlauf, Pulswerte und Aperturreserve je Bauteil." en="The ModeForge workbench: beam envelope, pulse figures and aperture margin per component." /></figcaption>
            </figure>
          </div>
        </section>

        {/* ── Grundsatz ────────────────────────────────────────────────── */}
        <section className="s-band">
          <div className="s-wrap">
            <h2><T de="Belegt oder begründet abgelehnt." en="Backed up, or declined with a reason." /></h2>
            <div className="s-band__grid">
              <div><span className="s-band__icon" aria-hidden="true"><Microscope {...ic} /></span><h3><T de="Geprüft, bevor es zählt" en="Checked before it counts" /></h3><p><T de="Codeänderungen bestehen Ihre Tests, Entwürfe lassen sich exakt wiederholen, Messwerte bestehen ihre Prüfungen." en="Code changes pass your tests, designs repeat exactly, measurements pass their checks." /></p></div>
              <div><span className="s-band__icon" aria-hidden="true"><FlaskConical {...ic} /></span><h3><T de="Grenzen benannt" en="Limits stated" /></h3><p><T de="Wenn ein Ergebnis nicht trägt, sagt die Software, warum, statt eine Zahl zu raten." en="If a result does not hold, the software says why instead of guessing a number." /></p></div>
              <div><span className="s-band__icon" aria-hidden="true"><HardDrive {...ic} /></span><h3><T de="Ihre Daten, Ihr Rechner" en="Your data, your machine" /></h3><p><T de="Alle drei Werkzeuge lassen sich so betreiben, dass Ihre Daten im Haus bleiben." en="All three tools can be run so that your data stays on site." /></p></div>
            </div>
          </div>
        </section>

        {/* ── Individuelle Lösungen ────────────────────────────────────── */}
        <section id="loesungen" className="s-sec">
          <div className="s-wrap">
            <div className="s-head">
              <h2><T de="Individuelle Lösungen" en="Custom solutions" /></h2>
              <p><T de="Nicht jede Aufgabe passt in ein fertiges Produkt. Wir entwickeln Rechen- und KI-Werkzeuge für Ihre Fragestellung, mit derselben Prüfdisziplin: Ergebnisse mit Beleg, benannte Grenzen, Freigaben durch Menschen." en="Not every problem fits a ready-made product. We build computational and AI tools for your question, with the same discipline: results with evidence, stated limits, approval by people." /></p>
            </div>
            <div className="s-cards">
              <div className="s-card"><span className="s-card__icon" aria-hidden="true"><Atom {...ic} /></span><h3><T de="Simulation und Berechnung nach Maß" en="Simulation and computation, made to measure" /></h3><p><T de="Für Optik, Photonik, Beschichtungen und Strahlführung: vom belastbaren Rechenskript bis zur fertigen Anwendung." en="For optics, photonics, coatings and beam delivery: from a reliable calculation script to a finished application." /></p></div>
              <div className="s-card"><span className="s-card__icon" aria-hidden="true"><ScanLine {...ic} /></span><h3><T de="Messdaten auswerten" en="Measurement data analysis" /></h3><p><T de="Aus Kamerabildern, Spektren und Messreihen werden nachvollziehbare Kennzahlen, reproduzierbar und dokumentiert." en="Camera images, spectra and measurement series become traceable figures, reproducible and documented." /></p></div>
              <div className="s-card"><span className="s-card__icon" aria-hidden="true"><Bot {...ic} /></span><h3><T de="KI in Ihre Software bringen" en="AI inside your software" /></h3><p><T de="Sprachmodelle und Schnittstellen für KI-Agenten in bestehenden Werkzeugen, auf Wunsch vollständig lokal." en="Language models and AI-agent interfaces in your existing tools, fully local if you need it." /></p></div>
              <div className="s-card"><span className="s-card__icon" aria-hidden="true"><Workflow {...ic} /></span><h3><T de="KI-gestützte Entwicklung einführen" en="Introducing AI-assisted development" /></h3><p><T de="Mit der Agent Worker Bridge richten wir kontrollierte KI-Abläufe für Ihr Entwicklungsteam ein, mit Kostengrenzen und klaren Freigaben." en="Using the Agent Worker Bridge, we set up controlled AI workflows for your development team, with cost limits and clear approvals." /></p></div>
            </div>
            <ol className="s-steps" aria-label={l === 'en' ? 'How a project works' : 'So läuft ein Projekt ab'}>
              <li><span className="s-steps__n">1</span><h4><T de="Gespräch" en="Conversation" /></h4><p><T de="Sie schildern die Aufgabe, wir stellen die richtigen Fragen." en="You describe the problem, we ask the right questions." /></p></li>
              <li><span className="s-steps__n">2</span><h4><T de="Machbarkeit" en="Feasibility" /></h4><p><T de="Wir sagen offen, was geht, was nicht und was es kostet." en="We tell you openly what works, what does not and what it costs." /></p></li>
              <li><span className="s-steps__n">3</span><h4><T de="Prototyp" en="Prototype" /></h4><p><T de="Ein erster lauffähiger Stand, geprüft an Ihren Daten." en="A first working version, tested on your data." /></p></li>
              <li><span className="s-steps__n">4</span><h4><T de="Umsetzung und Betreuung" en="Delivery and support" /></h4><p><T de="Fertige Lösung, Übergabe und Pflege nach Absprache." en="Finished solution, handover and maintenance as agreed." /></p></li>
            </ol>
            <div className="s-actions s-actions--center">
              <a className="btn btn--primary" href="#kontakt" data-topic="loesung"><T de="Aufgabe schildern" en="Describe your problem" /></a>
            </div>
          </div>
        </section>

        {/* ── Forschung ────────────────────────────────────────────────── */}
        <section id="forschung" className="s-sec s-sec--fog">
          <div className="s-wrap s-research">
            <div>
              <h2><T de="Forschung und Zusammenarbeit" en="Research and collaboration" /></h2>
              <p className="s-text"><T de="Rho-Labs betreibt eigene Forschung und Entwicklung. Unser Vorhaben zur Berechnung und Optimierung optischer Mehrschichtsysteme hat die Bescheinigungsstelle Forschungszulage im Oktober 2026 als FuE bescheinigt. Es läuft bis Ende 2027." en="Rho-Labs carries out its own research and development. Our project on computing and optimising optical multilayer systems was certified as R&D by the German Research Allowance Certification Office (BSFZ) in October 2026. It runs until the end of 2027." /></p>
              <p className="s-text"><T de="Wir arbeiten gern mit Hochschulen, Forschungsinstituten und Unternehmen zusammen: in gemeinsamen Vorhaben, bei der Prüfung an realen Messdaten und in der Entwicklung neuer Verfahren." en="We are glad to work with universities, research institutes and companies: in joint projects, in validation against real measurement data and in developing new methods." /></p>
              <ul className="s-chips">
                <li><GraduationCap size={16} strokeWidth={1.8} aria-hidden="true" /><T de="Hochschulen" en="Universities" /></li>
                <li><Microscope size={16} strokeWidth={1.8} aria-hidden="true" /><T de="Forschungsinstitute" en="Research institutes" /></li>
                <li><Layers size={16} strokeWidth={1.8} aria-hidden="true" /><T de="Unternehmen" en="Companies" /></li>
              </ul>
              <div className="s-actions">
                <a className="btn btn--ghost" href="#kontakt" data-topic="forschung"><T de="Zusammenarbeit anfragen" en="Propose a collaboration" /></a>
              </div>
            </div>
            <div className="s-seal">
              <BsfzSiegel breite={132} />
              <p><T de="Das BSFZ-Siegel bescheinigt Unternehmen, die mindestens einen positiven Bescheid der Bescheinigungsstelle Forschungszulage erhalten haben, ihre FuE-Tätigkeit." en="The BSFZ seal certifies the R&D activity of companies that have received at least one positive decision from the German Research Allowance Certification Office." /></p>
            </div>
          </div>
        </section>

        {/* ── Weitere Projekte ─────────────────────────────────────────── */}
        <section className="s-sec s-sec--tight">
          <div className="s-wrap">
            <div className="s-head s-head--row">
              <h2><T de="Außerdem aus dem Labor" en="Also from the lab" /></h2>
            </div>
            <div className="s-more">
              <Link className="s-more__item" to="/kognitives-training/"><h3><T de="Kognitives Training" en="Cognitive Training" /></h3><p><T de="Übungen für Gedächtnis, Aufmerksamkeit und Handlungssteuerung" en="Exercises for memory, attention and executive function" /></p><Pill ton="gruen"><T de="Erhältlich" en="Available" /></Pill></Link>
              <div className="s-more__item"><h3>RhoOptix</h3><p><T de="Optische Systeme simulieren und analysieren" en="Optical system simulation and analysis" /></p><Pill ton="grau"><T de="In Entwicklung" en="In development" /></Pill></div>
              <a className="s-more__item" href="https://klimalabor.rholabs.de/index.html" target="_blank" rel="noopener noreferrer"><h3>Klimalabor<ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" /><span className="sr-only">{l === 'en' ? ' (opens in a new tab)' : ' (öffnet in neuem Tab)'}</span></h3><p><T de="Klimamodelle zum Nachvollziehen, mit der Leibniz Universität Hannover" en="Climate models to explore, with Leibniz University Hannover" /></p><Pill ton="blau"><T de="Lernwerkzeug" en="Teaching tool" /></Pill></a>
            </div>
          </div>
        </section>

        {/* ── Kontakt ──────────────────────────────────────────────────── */}
        <section id="kontakt" className="s-sec s-sec--contact">
          <div className="s-wrap">
            <div className="s-contact">
              <div className="s-contact__info">
                <h2><T de="Sprechen Sie uns an" en="Get in touch" /></h2>
                <p><T de="Schildern Sie kurz Ihr Anliegen, ob Produkt, individuelle Lösung oder Zusammenarbeit. Wir antworten in der Regel innerhalb von 24 Stunden." en="Tell us briefly what you need, whether a product, a custom solution or a collaboration. We usually reply within 24 hours." /></p>
                <ul className="s-contact__lines">
                  <li><Mail size={18} strokeWidth={1.8} aria-hidden="true" /><a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a></li>
                  <li><Phone size={18} strokeWidth={1.8} aria-hidden="true" /><span>{KONTAKT_TELEFON}</span></li>
                  <li><MapPin size={18} strokeWidth={1.8} aria-hidden="true" /><span>Feldstraße 15, 99848 Wutha-Farnroda</span></li>
                </ul>
              </div>
              <form className="s-form" id="kontaktformular" noValidate>
                <div className="s-field">
                  <label htmlFor="k-anliegen"><T de="Worum geht es?" en="What is it about?" /></label>
                  <select id="k-anliegen" name="anliegen" defaultValue="loesung">
                    {ANLIEGEN.map(([v, de, en]) => <option key={v} value={v} data-de={de} data-en={en}>{l === 'en' ? en : de}</option>)}
                  </select>
                </div>
                <div className="s-row2">
                  <div className="s-field"><label htmlFor="k-name">Name</label><input id="k-name" name="name" type="text" required autoComplete="name" maxLength={80} /></div>
                  <div className="s-field"><label htmlFor="k-org"><T de="Organisation" en="Organisation" /> <span className="s-opt"><T de="(freiwillig)" en="(optional)" /></span></label><input id="k-org" name="org" type="text" autoComplete="organization" maxLength={120} /></div>
                </div>
                <div className="s-field"><label htmlFor="k-email"><T de="E-Mail-Adresse" en="Email address" /></label><input id="k-email" name="email" type="email" required autoComplete="email" maxLength={120} placeholder={l === 'en' ? 'name@example.com' : 'name@beispiel.de'} data-ph-de="name@beispiel.de" data-ph-en="name@example.com" /></div>
                <div className="s-field"><label htmlFor="k-msg"><T de="Ihre Nachricht" en="Your message" /></label><textarea id="k-msg" name="nachricht" required rows={6} maxLength={4000} placeholder={l === 'en' ? 'What do you want to achieve, and by when?' : 'Was möchten Sie erreichen, und bis wann?'} data-ph-de="Was möchten Sie erreichen, und bis wann?" data-ph-en="What do you want to achieve, and by when?" /></div>
                <div className="s-hp" aria-hidden="true"><label htmlFor="k-web">Webseite</label><input id="k-web" name="web" type="text" tabIndex={-1} autoComplete="off" /></div>
                <p className="s-form__note"><T de={<>Das Formular öffnet Ihr E-Mail-Programm mit einer fertigen Nachricht an {CONTACT_EMAIL}; gespeichert wird hier nichts. Mehr dazu in der <Link to="/datenschutz/">Datenschutzerklärung</Link>.</>} en={<>The form opens your email program with a prepared message to {CONTACT_EMAIL}; nothing is stored here. See our <Link to="/datenschutz/">privacy policy</Link> (German).</>} /></p>
                <button className="btn btn--primary" type="submit"><T de="Anfrage senden" en="Send enquiry" /></button>
                <p className="s-form__status" id="k-status" role="status" aria-live="polite" />
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
