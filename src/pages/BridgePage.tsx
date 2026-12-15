import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import Seo from '../components/Seo';
import inhaltRoh from '../content/bridge.html?raw';
import struktur from '../content/struktur.html?raw';
import { SITE_URL } from '../constants';
import { SPRACH_EREIGNIS, aktuelleSprache, spracheVonPfad, type Sprache } from '../sprache';
import { nurSprache } from '../nurSprache';
import '../styles/neu.css';
import '../styles/struktur.css';

const TITEL = {
  de: 'Agent Worker Bridge: KI-Teams für Claude Code und Codex',
  en: 'Agent Worker Bridge: AI teams for Claude Code and Codex',
};

const produkt = (l: Sprache) => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': SITE_URL + '/#agent-worker-bridge',
  name: 'Agent Worker Bridge',
  applicationCategory: 'DeveloperApplication',
  inLanguage: ['de', 'en'],
  description: l === 'en'
    ? 'Extension for Claude Code and Codex, connected via MCP: your AI assistant leads a team of models from different vendors and local models, with budgets, reviews and your approval.'
    : 'Erweiterung für Claude Code und Codex, eingebunden per MCP: Der KI-Assistent leitet ein Team aus Modellen verschiedener Hersteller und lokalen Modellen, mit Budget, Prüfung und Freigabe.',
  url: l === 'en' ? `${SITE_URL}/en/bridge/` : `${SITE_URL}/bridge/`,
  publisher: { '@id': SITE_URL + '/#organization' },
});

const KURZFILM = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Was ist die Agent Worker Bridge?',
  description: 'Kurzfilm: Ihr KI-Assistent leitet ein Team aus Modellen verschiedener Hersteller und lokalen Modellen. Deutsch mit Untertiteln.',
  thumbnailUrl: `${SITE_URL}/media/bridge-kurzfilm-poster.webp`,
  contentUrl: `${SITE_URL}/media/bridge-kurzfilm.mp4`,
  uploadDate: '2026-12-14',
  duration: 'PT1M23S',
  inLanguage: 'de',
  publisher: { '@id': SITE_URL + '/#organization' },
};

const BESCHREIBUNG = {
  de: 'Ihr KI-Assistent in Claude Code oder Codex leitet ein Team aus Modellen vieler Hersteller und lokalen Modellen: mit Budget, Prüfung und Ihrer Freigabe.',
  en: 'Your AI assistant in Claude Code or Codex leads a team of models from many vendors and local models, with budgets, reviews and your approval.',
};

/* Das Strukturbild steht im Kopf der Seite (Platzhalter in bridge.html). */
const inhalt = inhaltRoh.replace('<!--STRUKTUR-->', struktur);

/* Jede Fassung enthält nur ihre Sprache (Suchmaschinen sehen einsprachigen Text).
   Englisch: interne Links zeigen auf die /en/-Seiten, Beschriftungen für Screenreader sind übersetzt. */
const inhaltDe = nurSprache(inhalt, 'de');
const inhaltEn = nurSprache(inhalt, 'en')
  .replace(/href="\/(?=[?#"]|bridge\/|modeforge\/)/g, 'href="/en/')
  .replace('aria-label="Vereinfachte Darstellung eines Auftrags mit drei parallelen Arbeitspaketen"', 'aria-label="Simplified view of a job with three parallel work packages"');

const KURZFILM_EN = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'What is the Agent Worker Bridge?',
  description: 'Short film: your AI assistant leads a team of models from different vendors and local models. English with subtitles.',
  thumbnailUrl: `${SITE_URL}/media/bridge-kurzfilm-en-poster.webp`,
  contentUrl: `${SITE_URL}/media/bridge-kurzfilm-en.mp4`,
  uploadDate: '2026-12-15',
  duration: 'PT1M32S',
  inLanguage: 'en',
  publisher: { '@id': SITE_URL + '/#organization' },
};

/* Produktseite der Agent Worker Bridge, Inhalt aus src/content/bridge.html.
   Öffentlich nur der Kurzfilm; der ausführliche Film wird nur in persönlichen
   Vorführungen gezeigt (Entscheidung 15.12.2026). */
export default function BridgePage() {
  const l = spracheVonPfad(useLocation().pathname);
  useEffect(() => {
    const onSprache = (e: Event) => { document.title = TITEL[(e as CustomEvent<Sprache>).detail]; };
    document.title = TITEL[aktuelleSprache()];
    window.addEventListener(SPRACH_EREIGNIS, onSprache);

    return () => {
      window.removeEventListener(SPRACH_EREIGNIS, onSprache);
    };
  }, []);

  return (
    <>
      <Seo
        path={l === 'en' ? '/en/bridge/' : '/bridge/'}
        title={TITEL[l]}
        description={BESCHREIBUNG[l]}
        image="/media/og-bridge.jpg"
        lang={l}
        alternates={{ de: '/bridge/', en: '/en/bridge/' }}
      />
      <Head>
        <script type="application/ld+json">{JSON.stringify(l === 'en' ? [produkt(l), KURZFILM_EN] : [produkt(l), KURZFILM])}</script>
      </Head>
      <div className="p-bridge" dangerouslySetInnerHTML={{ __html: l === 'en' ? inhaltEn : inhaltDe }} />
    </>
  );
}
