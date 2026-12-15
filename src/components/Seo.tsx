import { Head } from 'vite-react-ssg';
import { SITE_URL } from '../constants';
import type { Sprache } from '../sprache';

interface SeoProps {
  title: string;
  description: string;
  /** Pfad ohne Domain, z.B. "/kognitives-training". */
  path: string;
  /** Seiten ohne eigenständigen Wert für die Suche ausnehmen. */
  noindex?: boolean;
  /** Fehlerseiten haben keine kanonische Adresse. */
  canonical?: boolean;
  /** Vorschaubild für Links (Pfad unter public/, 1200×630 JPEG). Ohne Angabe das Logo. */
  image?: string;
  /** Sprache dieser Fassung (nur zweisprachige Seiten). Setzt lang/data-lang am <html>-Element. */
  lang?: Sprache;
  /** Adressen beider Sprachfassungen, für hreflang. */
  alternates?: { de: string; en: string };
}

/**
 * Titel, Beschreibung und kanonische Adresse je Seite.
 *
 * Wird beim Vorrendern in das ausgelieferte HTML geschrieben, steht also
 * auch ohne JavaScript im Quelltext.
 */
const absolut = (pfad: string) => {
  const a = new URL(pfad, SITE_URL);
  a.pathname = `${a.pathname.replace(/\/+$/, '')}/`;
  return a.href;
};

export default function Seo({ title, description, path, noindex, canonical = true, image: bild, lang, alternates }: SeoProps) {
  const url = absolut(path);
  const image = `${SITE_URL}${bild ?? '/logo.png'}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={url} />}
      {noindex && <meta name="robots" content="noindex, follow" />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Rho-Labs" />
      {lang && <html lang={lang} data-lang={lang} />}
      <meta property="og:locale" content={lang === 'en' ? 'en_GB' : 'de_DE'} />
      {alternates
        ? [
            <meta key="og-alt" property="og:locale:alternate" content={lang === 'en' ? 'de_DE' : 'en_GB'} />,
            <link key="hl-de" rel="alternate" hrefLang="de" href={absolut(alternates.de)} />,
            <link key="hl-en" rel="alternate" hrefLang="en" href={absolut(alternates.en)} />,
            <link key="hl-x" rel="alternate" hrefLang="x-default" href={absolut(alternates.de)} />,
          ]
        : null}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content={bild ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}
