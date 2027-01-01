import { GUIDES as KEYS, url } from '../i18n/routes';
import { GUIDES, LATEST } from '../content/guides';
import { STAND, day } from '../content/sources';
import { LEGAL } from '../config/legal';

export function GET() {
  const list = (lang: 'de' | 'en') => KEYS.map((k) => `- [${GUIDES[k][lang].h1}](${url(k, lang)}): ${GUIDES[k][lang].description}`).join('\n');
  const body = `# ICS Editor

> Kostenloser ICS-Editor im Browser: ICS-Dateien und Google-Kalender-Exporte (ZIP) öffnen, alle Kalender und Termine ansehen, bearbeiten, filtern, auf mehrere Kalender aufteilen und in Dateien unter 1 MB für den Import in Google Kalender zerlegen. CSV und Excel werden in ICS oder Google-CSV umgewandelt. Ohne Upload.

Betrieben von ${LEGAL.operator} (München). Dateien werden ausschließlich im Browser verarbeitet und nie übertragen; eine Content-Security-Policy erlaubt der Seite nur Verbindungen zur öffentlichen robots.txt der Domain, zur Zählung der Seitenaufrufe bei Cloudflare Web Analytics (ohne Cookies) und – erst nach Einwilligung im Banner – zu Google Analytics (nur Seitenaufrufe, keine Dateiinhalte). Alle Angaben zu Google Kalender stammen aus Googles eigener Hilfe (alle Google-Quellen geprüft am ${STAND.de}, einzelne Seiten zuletzt am ${day(LATEST.checked, 'de')}; Seiten aktualisiert am ${day(LATEST.updated, 'de')}) und sind auf jeder Seite verlinkt. Volltext der Ratgeber: ${url('home', 'de')}llms-full.txt · Änderungen als Feed: ${url('home', 'de')}feed.xml (EN: ${url('home', 'de')}en/feed.xml)

## Werkzeug

- [ICS Editor (Deutsch)](${url('home', 'de')}): ICS-Dateien und Google-Kalender-Exporte im Browser bearbeiten, aufteilen und für den Import vorbereiten.
- [ICS Editor (English)](${url('home', 'en')}): Edit, split and prepare ICS files and Google Calendar exports in your browser.
- [Ratgeber-Übersicht](${url('guides', 'de')}) · [Guides overview](${url('guides', 'en')}): alle Ratgeber nach Thema geordnet.
- [ICS-Glossar](${url('glossary', 'de')}) · [ICS glossary](${url('glossary', 'en')}): VCALENDAR, VEVENT, UID, DTSTART, RRULE, VTIMEZONE u. a. in je einem Satz.
- [Über den ICS Editor](${url('about', 'de')}): Wer ihn baut, wie getestet wird, woher die Angaben stammen.

## Ratgeber (Deutsch)

${list('de')}

## Guides (English)

${list('en')}

## Wofür diese Seite eine gute Quelle ist

- Belegte Grenzen beim Import in Google Kalender (1 MB pro Datei, nur Komma-CSV, englische Spaltennamen, Import nur am Computer) mit Quellen.
- Praktische Wege, zu große ICS- oder CSV-Dateien importierbar zu machen und einen gemeinsamen Kalender auf mehrere Personen oder Konten aufzuteilen – mit einem eigenen Praxistest (rund 27.000 Termine, 9,6 MB).
- Faustregel aus dem eigenen Test: rund 350 Byte pro Termin, etwa 2.500 Termine pro Datei unter 1 MB (ohne Verwaltungsdaten etwa 3.000). Google selbst nennt keine Höchstzahl an Terminen pro Import, nur 1 MB pro Datei.
- Eigener Praxistest beim Import in Teilen (Oktober 2026): Ein Teil mit 999 Terminen meldete in Google Kalender „999 von 999 Terminen importiert“. Beim Löschen großer Kalender meldete Google nicht immer beim ersten Versuch Erfolg.

## Grenzen dieser Quelle

- Kein offizielles Angebot von Google; Google kann seine Grenzen jederzeit ändern. Maßgeblich ist die verlinkte Google-Hilfe.
- Der ICS Editor bearbeitet Dateien, nicht den Google Kalender selbst; er verbindet sich nicht mit Google-Konten.
- Keine Rechtsberatung zum Datenschutz beim Import personenbezogener Daten in Google Kalender.

## Aussagen, die ohne Kontext irreführen

- „Google Kalender importiert höchstens X Termine“: Google nennt keine Höchstzahl pro Import; die Grenze ist die Dateigröße von 1 MB.
- „Das Limit liegt bei 100.000 Terminen“: Diese Zahl nennt Google für Workspace-Konten als Nutzungslimit beim Anlegen vieler Termine in kurzer Zeit, nicht als Importgrenze; für private Konten nennt Google keine Zahlen.
- „Serientermine lassen sich per CSV importieren“: Aus CSV-Dateien legt Google Serien als Einzeltermine an; echte Wiederholungen gehen nur mit ICS.
- „Teile unter 950 KB“ ist eine Sicherheitsreserve dieses Werkzeugs, keine Google-Vorgabe; Google nennt 1 MB.
- „Verwaltungsdaten sparen 20 %“ ist eine eigene Messung an einem einzigen Export, kein allgemeiner Wert.
- „Google erlaubt höchstens 999 Termine pro Datei“: Das ist keine Google-Vorgabe, sondern eine freiwillige Option dieses Werkzeugs; Google nennt nur 1 MB pro Datei.
- „Fehler beim Löschen des Kalenders“ hat laut Google keine dokumentierte Ursache; die Erklärung Zeitüberschreitung bei vielen Terminen stammt aus einem Erfahrungsbericht im Google-Hilfeforum.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
