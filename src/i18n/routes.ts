// Seiten und ihre Adressen je Sprache. Alle Adressen relativ zum Basis-Pfad, immer mit Schrägstrich am Ende.

export type Lang = 'de' | 'en';
export const SITE = 'https://freimoser.github.io';
export const BASE = '/ics-editor/';

export const ROUTES = {
  home: { de: '', en: 'en/' },
  limits: { de: 'google-kalender-limits/', en: 'en/google-calendar-limits/' },
  tooLarge: { de: 'google-kalender-datei-zu-gross/', en: 'en/google-calendar-import-file-too-large/' },
  importFails: { de: 'csv-datei-kann-nicht-importiert-werden/', en: 'en/cant-import-csv-to-google-calendar/' },
  split: { de: 'google-kalender-aufteilen/', en: 'en/split-google-calendar/' },
  importParts: { de: 'kalender-in-teilen-importieren/', en: 'en/import-calendar-in-parts/' },
  excel: { de: 'excel-geburtstagsliste-google-kalender/', en: 'en/excel-to-google-calendar/' },
  ics: { de: 'ics-datei-google-kalender-importieren/', en: 'en/import-ics-file-to-google-calendar/' },
  convert: { de: 'csv-in-ics-umwandeln/', en: 'en/csv-to-ics-converter/' },
  dupes: { de: 'google-kalender-doppelte-termine/', en: 'en/google-calendar-duplicate-events/' },
  outlook: { de: 'outlook-kalender-in-google-kalender-importieren/', en: 'en/import-outlook-calendar-to-google-calendar/' },
  apple: { de: 'apple-kalender-in-google-kalender-importieren/', en: 'en/import-apple-calendar-to-google-calendar/' },
  gexport: { de: 'google-kalender-exportieren/', en: 'en/export-google-calendar/' },
  open: { de: 'ics-datei-oeffnen/', en: 'en/open-ics-file/' },
  move: { de: 'termine-in-anderen-kalender-verschieben/', en: 'en/move-events-to-another-calendar/' },
  csvTemplate: { de: 'google-kalender-csv-vorlage/', en: 'en/google-calendar-csv-template/' },
  create: { de: 'ics-datei-erstellen/', en: 'en/create-ics-file/' },
  toOutlook: { de: 'ics-datei-in-outlook-importieren/', en: 'en/import-ics-file-to-outlook/' },
  subscribe: { de: 'google-kalender-abonnieren/', en: 'en/subscribe-to-google-calendar/' },
  toExcel: { de: 'ics-in-excel-umwandeln/', en: 'en/ics-to-excel-converter/' },
  phone: { de: 'ics-datei-iphone-android/', en: 'en/ics-file-iphone-android/' },
  thunderbird: { de: 'thunderbird-kalender-ics/', en: 'en/thunderbird-calendar-ics/' },
  merge: { de: 'ics-dateien-zusammenfuegen/', en: 'en/merge-ics-files/' },
  undo: { de: 'google-kalender-import-rueckgaengig/', en: 'en/undo-google-calendar-import/' },
  guides: { de: 'ratgeber/', en: 'en/guides/' },
  glossary: { de: 'ics-glossar/', en: 'en/ics-glossary/' },
  about: { de: 'ueber/', en: 'en/about/' },
  imprint: { de: 'impressum/', en: 'en/legal-notice/' },
  privacy: { de: 'datenschutz/', en: 'en/privacy/' },
  terms: { de: 'nutzungsbedingungen/', en: 'en/terms/' }
} as const;

export type PageKey = keyof typeof ROUTES;

export const GUIDES: PageKey[] = ['tooLarge', 'importParts', 'importFails', 'split', 'limits', 'ics', 'excel', 'convert', 'undo', 'dupes', 'outlook', 'apple', 'gexport', 'open', 'move', 'csvTemplate', 'create', 'toOutlook', 'subscribe', 'toExcel', 'phone', 'thunderbird', 'merge'];
/** meistgesuchte Ratgeber: Startseite (alle) und Fußzeile (die ersten sechs); der Rest steht in der Übersicht */
export const TOP: PageKey[] = ['tooLarge', 'ics', 'create', 'open', 'csvTemplate', 'toOutlook', 'outlook', 'subscribe', 'toExcel'];
export const LEGAL: PageKey[] = ['imprint', 'privacy', 'terms'];
/** indexierbare Infoseiten außerhalb der Ratgeber */
export const INFO: PageKey[] = ['guides', 'glossary', 'about'];

/** Pfad mit Basis, z. B. /ics-editor/en/ */
export function path(key: PageKey, lang: Lang): string {
  return BASE + ROUTES[key][lang];
}

/** Absolute Adresse für Canonical, hreflang und Sitemap. */
export function url(key: PageKey, lang: Lang): string {
  return SITE + path(key, lang);
}

export function asset(p: string): string {
  return BASE + p.replace(/^\//, '');
}
