// Ratgeber-Inhalte, Deutsch und Englisch gleichwertig.
// Jede Seite: direkte Antwort im ersten Satz → Schritt für Schritt → FAQ → Werkzeug → Quellen.
// Verweise: {seite|Ankertext} wird zu einem internen Link, {tool|Ankertext} zum Werkzeug.
// Fakten nur aus src/content/sources.ts (Stand 7.10.2026).

import type { SourceKey } from './sources';
import { PAGE_UPDATED, STAND } from './sources.ts';

export interface Faq { q: string; a: string }
export interface Step { name: string; text: string }
export interface Section { h2: string; html: string }
export interface Guide {
  title: string;
  description: string;
  h1: string;
  crumb: string;
  teaser: string;
  answer: string;
  stepsTitle: string;
  steps: Step[];
  sections: Section[];
  faq: Faq[];
  cta: string;
}
export interface FigureDef { name: string; de: string; en: string }
export interface GuideDef {
  type: 'howto' | 'article';
  /** Erstveröffentlichung und letzte inhaltliche Änderung dieser Seite (ISO-Datum) – nur ändern, wenn sich hier wirklich etwas geändert hat */
  published: string;
  updated: string;
  /** Datum, an dem die Quellen dieser Seite zuletzt geprüft wurden – ohne Angabe gilt das spätere von STAND und published */
  checked?: string;
  /** Eigene Prüfung: was mit welchen erfundenen Daten getestet wurde (HTML je Sprache) und die Testdateien im öffentlichen Repository */
  tested?: { de: string; en: string; files: string[] };
  /** Bildschirmfotos aus public/img (Name ohne Sprache), mit Bildunterschrift je Sprache */
  figures: FigureDef[];
  sources: SourceKey[];
  related: string[];
  de: Guide;
  en: Guide;
}

/** Steht sichtbar auf der Startseite und im Import-Ratgeber; als FAQPage-Markup nur auf der Startseite (Google: wiederholte FAQs nur einmal auszeichnen). */
export const PHONE_FAQ_DE: Faq = { q: 'Kann ich die Datei am Handy importieren?', a: 'Nein. Google Kalender erlaubt den Import nur am Computer, nicht am Handy oder Tablet. Vorbereiten kannst du die Datei mit dem Werkzeug aber auch am Handy.' };
export const PHONE_FAQ_EN: Faq = { q: 'Can I import the file on my phone?', a: 'No. Google Calendar only lets you import on a computer, not on a phone or tablet. You can still prepare the file with the tool on your phone.' };

export const GUIDES: Record<string, GuideDef> = {
  // ------------------------------------------------------------------ Datei zu groß
  tooLarge: {
    type: 'howto',
    published: '2026-10-08',
    updated: '2026-11-25',
    figures: [{ name: 'range', de: 'Erst verkleinern: Mit dem Zeitraum „Ab 2024“ schrumpft der Beispielkalender auf 5.806 Termine. Das Fenster zeigt sofort, wie viele Dateien unter 1 MB es werden.', en: 'Shrink first: with the date range starting in 2024, the example calendar drops to 5,806 events, and the window shows straight away how many files under 1 MB that makes.' }, { name: 'clean', de: 'Noch kleiner: Unter „Mehr Optionen“ lässt du technische Zusatzdaten, abgesagte Termine oder Beschreibungen weg. Größe und Dateianzahl ändern sich sofort.', en: 'Even smaller: under “More options” you leave out technical extras, cancelled events or descriptions. Size and file count update instantly.' }, { name: 'export', de: 'Dann aufteilen: Jede Datei bleibt unter 1 MB und zeigt ihren Zeitraum. So weißt du beim Import, welcher Teil schon drin ist.', en: 'Then split: every file stays under 1 MB and shows its date range, so while importing you know which part is already in.' }],
    tested: { de: '<p>Automatischer Test mit einem erfundenen Praxiskalender von über 3 MB und mehr als 20.000 Terminen: Das Werkzeug teilt ihn in Dateien unter 950 KB, jede Datei wird mit einem unabhängigen iCalendar-Leser (ical.js) gelesen, und zusammen enthalten die Teile wieder jeden Termin genau einmal. Die Größe jeder Datei stimmt aufs Byte mit der Anzeige überein. Dazu kommt der oben beschriebene Praxistest mit einem echten, anonym ausgewerteten Export.</p>', en: '<p>Automated test with an invented practice calendar of over 3 MB and more than 20,000 events: the tool splits it into files under 950 KB, every file is read with an independent iCalendar reader (ical.js), and together the parts contain every event again, with none missing and none twice. Each file’s size matches the display to the byte. On top of that comes the real-world test with a real, anonymously analysed export described above.</p>', files: ['tests/unit/ics.test.ts'] },
    sources: ['problems', 'import'],
    related: ['importParts', 'split', 'limits', 'undo'],
    de: {
      title: 'Google Kalender Datei zu groß? So klappt der Import',
      description: 'Google Kalender importiert nur Dateien bis 1 MB. So verkleinerst oder teilst du deine CSV- oder ICS-Datei, kostenlos und ohne Upload.',
      h1: 'Google Kalender: Datei zu groß? So klappt der Import trotzdem',
      crumb: 'Datei zu groß',
      teaser: '„Google Calendar is temporarily unavailable“: was hilft',
      answer: '<strong>Google Kalender importiert nur Dateien bis 1 MB.</strong> Ist deine CSV- oder ICS-Datei größer, erscheint meist die Meldung „Google Calendar is temporarily unavailable“. Dann verkleinerst du die CSV-Datei auf den Zeitraum, den du brauchst, oder teilst sie so, dass jeder Teil unter 1 MB bleibt.',
      stepsTitle: 'Schritt für Schritt: CSV-Datei verkleinern oder teilen',
      steps: [
        { name: 'Datei im Werkzeug öffnen', text: 'Ziehe deine CSV-, Excel- oder ICS-Datei (auch den ZIP-Export von Google) in das Werkzeug. Du siehst sofort, wie groß sie ist, wie viele Termine sie enthält und ob sie über 1 MB liegt.' },
        { name: 'Verkleinern', text: 'Hake nur die Jahre an, die du brauchst, zum Beispiel 2024 bis 2026. Abgesagte Termine, Beschreibungen und reine Verwaltungsdaten kannst du weglassen.' },
        { name: 'Auf die Ampel schauen', text: 'Sie zeigt bei jeder Änderung byte-genau, ob alles in eine Datei passt oder in wie viele Teile aufgeteilt wird.' },
        { name: 'Teile herunterladen', text: 'Jeder Teil ist kleiner als 950 KB und für sich vollständig importierbar. Serientermine bleiben dabei mit ihren Ausnahmen zusammen.' },
        { name: 'Am Computer importieren', text: 'In Google Kalender zuerst einen neuen Kalender anlegen, dann jeden Teil einzeln importieren: Einstellungen → Importieren & Exportieren. Wie du die Teile nacheinander importierst und das Ergebnis prüfst, zeigt der Ratgeber „Kalender in Teilen importieren“.' }
      ],
      sections: [
        { h2: 'Was die Meldung „Google Calendar is temporarily unavailable“ bedeutet', html: '<p>Laut Google tritt diese Meldung beim Import meist auf, wenn die Datei zu groß ist. Google Kalender verarbeitet Dateien bis 1 MB. Als Lösung nennt Google, einen kürzeren Zeitraum aus dem ursprünglichen Programm zu exportieren oder die Datei in kleinere Dateien aufzuteilen. Dafür müsste man laut Google den CSV- oder ICS-Code von Hand bearbeiten.</p><p>Das {tool|Werkzeug zum Aufteilen} filtert, teilt und prüft die Datei, ohne dass du eine Zeile Code anfasst. Welche weiteren Grenzen es gibt, steht in der Übersicht {limits|Google Kalender Limits}.</p>' },
        { h2: 'CSV-Datei verkleinern: Was wirklich Platz spart', html: '<table><thead><tr><th>Maßnahme</th><th>Wirkung</th></tr></thead><tbody><tr><td>Zeitraum begrenzen (z. B. nur die letzten drei Jahre)</td><td>meist die größte Ersparnis, weil alte Termine wegfallen</td></tr><tr><td>Beschreibungen weglassen</td><td>stark, wenn viele Termine Notizen haben</td></tr><tr><td>Verwaltungsdaten weglassen (Erstellt-/Geändert-Stempel in ICS)</td><td>in unserem Test mit einem echten Google-Export 1,9 von 9,6 MB (rund 20 %)</td></tr><tr><td>Abgesagte und {dupes|doppelte Termine} entfernen</td><td>klein, aber sauberer Kalender</td></tr></tbody></table><p>Reicht das nicht, wird aufgeteilt. Das Werkzeug teilt chronologisch, sodass jeder Teil einen klaren Zeitraum hat.</p>' },
        { h2: 'Praxisbeispiel: ein echter Google-Export mit 9,6 MB', html: '<p>Getestet haben wir den ICS Editor unter anderem mit dem echten Google-Kalender-Export einer Tierarztpraxis (ausgewertet nur lokal, ohne Namen). Die Zahlen:</p><div class="table-wrap"><table><thead><tr><th>Schritt</th><th>Termine</th><th>Größe</th><th>Dateien für Google</th></tr></thead><tbody><tr><td>Datei unverändert</td><td>rund 27.000</td><td>9,6 MB</td><td>11</td></tr><tr><td>Verwaltungsdaten weggelassen</td><td>rund 27.000</td><td>7,7 MB</td><td>9</td></tr><tr><td>nur 2024–2026</td><td>rund 3.600</td><td>1,5 MB</td><td>2</td></tr><tr><td>nur 2024–2026, ohne Verwaltungsdaten</td><td>rund 3.600</td><td>1,2 MB</td><td>2</td></tr></tbody></table></div><p>Jede der Dateien war kleiner als 950 KB; beim Zurücklesen fehlte kein einziger Termin. Eigener Test, Oktober 2026.</p>' },
        { h2: 'Warum Teile unter 950 KB und nicht genau 1 MB?', html: '<p>„1 MB“ kann 1.000.000 oder 1.048.576 Byte bedeuten. Mit 950.000 Byte bleibt jeder Teil in beiden Fällen sicher darunter. Die angezeigte Größe ist byte-genau die Größe der Datei, die du herunterlädst.</p>' }
      ],
      faq: [
        { q: 'In welcher Reihenfolge importiere ich die Teile?', a: 'Die Reihenfolge ist egal: Jeder Teil ist für sich vollständig, Serien liegen mit ihren Ausnahmen immer im selben Teil. Das Werkzeug nummeriert die Teile chronologisch. Hake sie beim Import der Reihe nach ab, damit kein Teil doppelt importiert wird.' },
        { q: 'Welche Grenzen gibt es außer der Dateigröße?', a: 'Formatregeln für CSV, den Import nur am Computer und Nutzungslimits für sehr viele neue Termine. Alle Grenzen stehen in der Übersicht „Google Kalender Limits“.' },
        { q: 'Kann ich alle Teile als ZIP-Datei importieren?', a: 'Nein. Eine ZIP-Datei musst du zuerst entpacken und dann jede Datei einzeln importieren.' },
        { q: 'Wird meine Datei beim Aufteilen hochgeladen?', a: 'Nein. Das Werkzeug läuft vollständig in deinem Browser. Deine Datei wird nie übertragen, auch nicht an Google Analytics (das ohnehin nur mit deiner Einwilligung läuft). Es gibt keinen Server, der Dateien annimmt.' }
      ],
      cta: 'Datei direkt hier verkleinern oder aufteilen'
    },
    en: {
      title: 'Google Calendar Import File Too Large? Here’s the Fix',
      description: 'Google Calendar only imports files up to 1 MB. Here’s how to shrink or split your CSV or ICS file for free, without uploading anything.',
      h1: 'Google Calendar import file too large? Here’s how to import it anyway',
      crumb: 'File too large',
      teaser: '“Google Calendar is temporarily unavailable”: what helps',
      answer: '<strong>Google Calendar only imports files up to 1 MB.</strong> If your CSV or ICS file is larger, you usually see the message “Google Calendar is temporarily unavailable”. Shrink the file by keeping only the date range you need, or split the CSV file so that every part stays under 1 MB.',
      stepsTitle: 'Step by step: shrink or split a CSV file',
      steps: [
        { name: 'Open the file in the tool', text: 'Drop your CSV, Excel or ICS file (or Google’s ZIP export) into the tool. You instantly see its size, how many events it contains and whether it is over 1 MB.' },
        { name: 'Shrink it', text: 'Tick only the years you really need, for example 2024 to 2026. You can leave out cancelled events, descriptions and pure housekeeping data.' },
        { name: 'Check the traffic light', text: 'With every change it shows, to the byte, whether everything fits in one file or how many parts are needed.' },
        { name: 'Download the parts', text: 'Each part is smaller than 950 KB and can be imported on its own. Recurring events stay together with their exceptions.' },
        { name: 'Import on a computer', text: 'In Google Calendar, create a new calendar first, then import each part separately: Settings → Import & export. How to import the parts one after another and check the result is shown in the guide “Import a calendar in parts”.' }
      ],
      sections: [
        { h2: 'What “Google Calendar is temporarily unavailable” means', html: '<p>According to Google, this message usually appears when the import file is too large. Google Calendar works with files of 1 MB or smaller. Google suggests exporting a shorter date range from the original application or splitting the file into smaller files, which in Google’s words requires manually editing the CSV or ICS code.</p><p>The {tool|calendar splitting tool} does that part for you: it filters, splits and checks without you touching any code. For all other limits, see {limits|Google Calendar limits}.</p>' },
        { h2: 'How to shrink a CSV file: what really saves space', html: '<table><thead><tr><th>Measure</th><th>Effect</th></tr></thead><tbody><tr><td>Limit the date range (e.g. only the last three years)</td><td>usually the biggest saving, because old events disappear</td></tr><tr><td>Leave out descriptions</td><td>large if many events have notes</td></tr><tr><td>Drop housekeeping data (created/modified stamps in ICS)</td><td>in our test with a real Google export, 1.9 of 9.6 MB (about 20%)</td></tr><tr><td>Remove cancelled and {dupes|duplicate events}</td><td>small, but a cleaner calendar</td></tr></tbody></table><p>If that isn’t enough, the file is split. The tool splits chronologically, so every part covers a clear date range.</p>' },
        { h2: 'Real-world example: a 9.6 MB Google export', html: '<p>Among other files, we tested the ICS Editor with the real Google Calendar export of a veterinary practice (analysed locally only, without names). The numbers:</p><div class="table-wrap"><table><thead><tr><th>Step</th><th>Events</th><th>Size</th><th>Files for Google</th></tr></thead><tbody><tr><td>File unchanged</td><td>about 27,000</td><td>9.6 MB</td><td>11</td></tr><tr><td>Housekeeping data removed</td><td>about 27,000</td><td>7.7 MB</td><td>9</td></tr><tr><td>Only 2024–2026</td><td>about 3,600</td><td>1.5 MB</td><td>2</td></tr><tr><td>Only 2024–2026, no housekeeping data</td><td>about 3,600</td><td>1.2 MB</td><td>2</td></tr></tbody></table></div><p>Every file was smaller than 950 KB; reading them back, not a single event was missing. Own test, October 2026.</p>' },
        { h2: 'Why parts under 950 KB and not exactly 1 MB?', html: '<p>“1 MB” can mean 1,000,000 or 1,048,576 bytes. At 950,000 bytes every part stays safely below either. The size shown is exactly the size of the file you download.</p>' }
      ],
      faq: [
        { q: 'In which order do I import the parts?', a: 'The order doesn’t matter: every part is complete on its own, and series always stay in the same part as their exceptions. The tool numbers the parts chronologically. Tick them off as you import so no part is imported twice.' },
        { q: 'Which limits are there besides file size?', a: 'Format rules for CSV, import on a computer only, and usage limits for very many new events. All limits are listed in the “Google Calendar limits” overview.' },
        { q: 'Can I import all parts as one ZIP file?', a: 'No. You need to unzip it first and import each file separately.' },
        { q: 'Is my file uploaded when I split it?', a: 'No. The tool runs entirely in your browser. Your file is never sent anywhere, not even to Google Analytics (which only runs with your consent). There is no server that accepts files.' }
      ],
      cta: 'Shrink or split your file right here'
    }
  },

  // ------------------------------------------------------------------ Doppelte Termine
  dupes: {
    type: 'howto',
    published: '2026-10-26',
    updated: '2026-11-25',
    checked: '2026-11-25',
    figures: [{ name: 'dupes', de: 'Duplikate beim Export weglassen: Das Werkzeug zählt Termine mit gleichem Titel, Beginn und Ende (hier 11 in einer Beispieldatei) und behält von jedem genau einen.', en: 'Leave duplicates out on export: the tool counts events with the same title, start and end (11 in this example file) and keeps exactly one of each.' }, { name: 'overview', de: 'Schon vor dem Export sichtbar: Die Datei-Info nennt je Kalender, wie viele Termine doppelt sind.', en: 'Visible before you export: file info shows how many events are duplicated in each calendar.' }],
    tested: { de: '<p>Automatischer Test mit einer erfundenen Datei: zehn Termine, drei davon ein zweites Mal mit anderer Kennung (wie nach einem doppelten Import), ein ähnlicher Termin zu anderer Uhrzeit und eine Serie samt Einzeltermin zur selben Zeit. Ergebnis: Das Werkzeug zählt genau 3 Duplikate, lässt beim Export genau diese 3 weg und behält den ähnlichen Termin, die Serie und den Einzeltermin.</p>', en: '<p>Automated test with an invented file: ten events, three of them a second time with a different ID (as after a double import), a similar event at a different time, and a series plus a single event at the same time. Result: the tool counts exactly 3 duplicates, leaves exactly those 3 out on export, and keeps the similar event, the series and the single event.</p>', files: ['tests/unit/dupes.test.ts'] },
    sources: ['problems', 'gexport', 'import', 'delete', 'subscribe'],
    related: ['subscribe', 'undo', 'gexport', 'importParts', 'outlook'],
    de: {
      title: 'Doppelte Termine in Google Kalender löschen und vermeiden',
      description: 'Doppelte Termine in Google Kalender löschen: Ursache finden, Kalender exportieren, Duplikate automatisch entfernen und sauber neu importieren.',
      h1: 'Doppelte Termine in Google Kalender löschen und vermeiden',
      crumb: 'Doppelte Termine',
      teaser: 'Ursache finden und Duplikate entfernen',
      answer: '<strong>Prüfe zuerst, ob die Termine wirklich doppelt im selben Kalender stehen, denn oft ist derselbe Kalender nur zweimal eingebunden und es reicht, einen auszublenden.</strong> Stehen sie doppelt im selben Kalender, exportierst du ihn, entfernst die Duplikate im ICS Editor und importierst die bereinigte Datei in einen neuen, leeren Kalender. Google Kalender selbst hat laut seiner Hilfe keine Funktion zum Entfernen von Duplikaten.',
      stepsTitle: 'Schritt für Schritt: Duplikate aus einem Google-Kalender entfernen',
      steps: [
        { name: 'Kalender exportieren', text: 'In Google Kalender am Computer: Zahnrad → „Einstellungen“ → „Importieren & Exportieren“ → „Exportieren“. Du erhältst eine ZIP-Datei mit einer ICS-Datei pro Kalender.' },
        { name: 'ZIP im ICS Editor öffnen', text: 'Die ZIP-Datei in den ICS Editor ziehen. In der Datei-Info steht unter „Doppelt“, wie viele Termine mehrfach vorkommen. Die Datei bleibt auf deinem Gerät.' },
        { name: 'Duplikate beim Export weglassen', text: '„Exportieren & konvertieren“ öffnen, unter „Mehr Optionen“ → „Weglassen“ den Haken bei „Doppelte Termine“ setzen. Von jedem Duplikat bleibt genau ein Termin übrig.' },
        { name: 'In neuen Kalender importieren', text: 'In Google Kalender einen neuen, leeren Kalender anlegen und die bereinigte Datei dort einmal importieren, Dateien über 1 MB in Teilen.' },
        { name: 'Alten Kalender löschen', text: 'Passt das Ergebnis, den alten Kalender löschen. Beim Hauptkalender geht das nicht, dort lassen sich nur alle Termine auf einmal löschen.' }
      ],
      sections: [
        { h2: 'Erst die Ursache prüfen: wirklich doppelt?', html: '<div class="table-wrap"><table><thead><tr><th>Was du siehst</th><th>Wahrscheinliche Ursache</th><th>Was hilft</th></tr></thead><tbody><tr><td>Jeder Termin zweimal, in zwei Farben</td><td>Dieselben Termine liegen in zwei Kalendern, etwa einmal importiert und zusätzlich {outlook|per Link abonniert}</td><td>Einen der beiden Kalender links ausblenden oder löschen</td></tr><tr><td>Doppelt nur am Handy, am Computer nicht</td><td>Das Konto ist am Handy zweimal eingerichtet oder zusätzlich über eine Sync-App verbunden</td><td>In den Kalender-Einstellungen des Handys einen der Einträge abschalten</td></tr><tr><td>Doppelt in derselben Farbe, im selben Kalender</td><td>Die importierte Datei enthielt Duplikate, oder zwei Dateien mit denselben Terminen wurden importiert</td><td>Aufräumen wie oben in den Schritten</td></tr><tr><td>„Processed zero events“ beim zweiten Versuch</td><td>Laut Google wurde mehr als einmal auf „Importieren“ geklickt; die Termine sind schon da</td><td>Kalender prüfen, nicht erneut importieren</td></tr></tbody></table></div><p>Am Computer siehst du links unter „Meine Kalender“ und „Weitere Kalender“, wie viele Kalender eingebunden sind. Ein Haken weniger zeigt sofort, ob die Duplikate aus einem zweiten Kalender kommen.</p>' },
        { h2: 'Duplikate vor dem Import vermeiden', html: '<ol><li>Jede Datei vor dem Import im {tool|ICS Editor} öffnen. Steht bei „Doppelt“ eine Zahl über null, beim Export „Doppelte Termine“ weglassen.</li><li>Immer in einen neuen, leeren Kalender importieren. Geht etwas schief, löschst du ihn komplett ({undo|so geht das}).</li><li>Nur einmal auf „Importieren“ klicken und große Dateien {importParts|in Teilen} der Reihe nach importieren. Führe dabei eine Liste, welche Teile schon drin sind.</li><li>Nicht denselben Kalender importieren und zusätzlich abonnieren.</li></ol>' },
        { h2: 'Einzelne Duplikate von Hand löschen', html: '<p>Sind es nur wenige, geht es ohne Export: In Google Kalender oben über die Suche den Titel des Termins suchen, das Duplikat öffnen und über den Papierkorb löschen. Bei Serien fragt Google, ob nur dieser oder alle Termine gelöscht werden sollen. Ab einigen Dutzend Duplikaten ist der Weg über Export und ICS Editor schneller.</p>' },
        { h2: 'Was als doppelt gilt', html: '<div class="table-wrap"><table><thead><tr><th>Fall</th><th>Gilt als doppelt?</th></tr></thead><tbody><tr><td>Gleicher Titel, gleicher Beginn, gleiches Ende im selben Kalender</td><td>Ja, einer bleibt</td></tr><tr><td>Gleicher Termin in zwei verschiedenen Kalendern</td><td>Nein, jeder Kalender behält seinen</td></tr><tr><td>Gleicher Titel, aber andere Uhrzeit</td><td>Nein</td></tr><tr><td>Serientermine und ihre Ausnahmen</td><td>Nein, Serien bleiben vollständig</td></tr></tbody></table></div><p>So verschwinden keine Termine, die nur ähnlich aussehen. Ob du doppelte Termine weglässt, entscheidest du beim Export. Ohne Haken bleibt die Datei unverändert.</p>' }
      ],
      faq: [
        { q: 'Hat Google Kalender eine Funktion zum Entfernen doppelter Termine?', a: 'In der Google-Hilfe zum Import und zu Importproblemen ist keine solche Funktion beschrieben. Du kannst Duplikate einzeln löschen oder den Kalender exportieren, im ICS Editor bereinigen und neu importieren.' },
        { q: 'Warum sind meine Termine nur am Handy doppelt?', a: 'Meist ist dasselbe Konto am Handy zweimal eingebunden oder zusätzlich über eine Sync-App verbunden. Die Termine stehen dann nur einmal in Google Kalender, werden aber zweimal angezeigt. Schalte in den Kalender-Einstellungen des Handys einen der Einträge ab.' },
        { q: 'Warum meldet Google beim zweiten Import „Processed zero events“?', a: 'Laut Google passiert das, wenn man mehr als einmal auf „Importieren“ klickt: Die Termine wurden beim ersten Klick schon importiert, beim zweiten gibt es nichts Neues. Prüfe deinen Kalender, meist sind die Termine schon da.' },
        { q: 'Werden beim Entfernen von Duplikaten auch Serientermine gelöscht?', a: 'Nein. Der ICS Editor vergleicht nur einzelne Termine. Serien bleiben mit allen Ausnahmen vollständig erhalten.' },
        { q: 'Wird meine Datei dafür hochgeladen?', a: 'Nein. Der ICS Editor arbeitet ausschließlich in deinem Browser. Deine Datei wird nie übertragen, auch nicht an Google Analytics (das ohnehin nur mit deiner Einwilligung läuft).' }
      ],
      cta: 'Duplikate jetzt finden und entfernen'
    },
    en: {
      title: 'Delete Duplicate Events in Google Calendar (and Prevent)',
      description: 'Delete duplicate events in Google Calendar: find the cause, export the calendar, remove duplicates automatically and re-import cleanly.',
      h1: 'Delete and prevent duplicate events in Google Calendar',
      crumb: 'Duplicate events',
      teaser: 'Find the cause and remove duplicates',
      answer: '<strong>First check whether the events are really duplicated in the same calendar; often the same calendar is simply added twice, and hiding one is enough.</strong> If they are duplicated in the same calendar, export it, remove the duplicates in the ICS Editor and import the cleaned file into a new, empty calendar. According to its help pages, Google Calendar itself has no feature for removing duplicates.',
      stepsTitle: 'Step by step: remove duplicates from a Google calendar',
      steps: [
        { name: 'Export the calendar', text: 'In Google Calendar on a computer: gear icon → “Settings” → “Import & export” → “Export”. You get a ZIP file with one ICS file per calendar.' },
        { name: 'Open the ZIP in the ICS Editor', text: 'Drop the ZIP file into the ICS Editor. The file info shows under “Duplicates” how many events appear more than once. The file stays on your device.' },
        { name: 'Leave duplicates out on export', text: 'Open “Export & convert”, then under “More options” → “Leave out” tick “Duplicate events”. Exactly one event of each duplicate remains.' },
        { name: 'Import into a new calendar', text: 'Create a new, empty calendar in Google Calendar and import the cleaned file into it once (files over 1 MB in parts).' },
        { name: 'Delete the old calendar', text: 'If the result looks right, delete the old calendar. This doesn’t work for the primary calendar; there you can only delete all events at once.' }
      ],
      sections: [
        { h2: 'Check the cause first: really duplicated?', html: '<div class="table-wrap"><table><thead><tr><th>What you see</th><th>Likely cause</th><th>What helps</th></tr></thead><tbody><tr><td>Every event twice, in two colours</td><td>The same events are in two calendars, e.g. imported once and also {outlook|subscribed by link}</td><td>Hide or delete one of the two calendars on the left</td></tr><tr><td>Duplicated only on the phone, not on the computer</td><td>The account is set up twice on the phone or also connected via a sync app</td><td>Turn off one of the entries in the phone’s calendar settings</td></tr><tr><td>Duplicated in the same colour, same calendar</td><td>The imported file contained duplicates, or two files with the same events were imported</td><td>Clean up as in the steps above</td></tr><tr><td>“Processed zero events” on the second try</td><td>According to Google, “Import” was clicked more than once, so the events are already there</td><td>Check the calendar, don’t import again</td></tr></tbody></table></div><p>On a computer, the left side lists your calendars under “My calendars” and “Other calendars”. Unticking one shows straight away whether the duplicates come from a second calendar.</p>' },
        { h2: 'Prevent duplicates before importing', html: '<ol><li>Open every file in the {tool|ICS Editor} before importing. If “Duplicates” shows more than zero, leave out “Duplicate events” on export.</li><li>Always import into a new, empty calendar. If something goes wrong, delete it completely ({undo|here’s how}).</li><li>Click “Import” only once and import large files {importParts|in parts} one after another, keeping a list of the parts already done.</li><li>Don’t import a calendar and subscribe to it as well.</li></ol>' },
        { h2: 'Delete single duplicates by hand', html: '<p>If there are only a few, you don’t need an export: search for the event title with the search at the top of Google Calendar, open the duplicate and delete it with the bin icon. For recurring events, Google asks whether to delete only this one or all events. From a few dozen duplicates on, export and the ICS Editor are faster.</p>' },
        { h2: 'What counts as a duplicate and what doesn’t', html: '<div class="table-wrap"><table><thead><tr><th>Case</th><th>Duplicate?</th></tr></thead><tbody><tr><td>Same title, same start, same end in the same calendar</td><td>Yes, one remains</td></tr><tr><td>Same event in two different calendars</td><td>No, each calendar keeps its own</td></tr><tr><td>Same title, but a different time</td><td>No</td></tr><tr><td>Recurring events and their exceptions</td><td>No, series stay complete</td></tr></tbody></table></div><p>Events that only look similar stay in the file. You decide on export whether to leave out duplicates; without the tick, the file stays unchanged.</p>' }
      ],
      faq: [
        { q: 'Does Google Calendar have a feature to remove duplicate events?', a: 'Google’s help pages on importing and on import problems don’t describe such a feature. You can delete duplicates one by one, or export the calendar, clean it in the ICS Editor and import it again.' },
        { q: 'Why are my events duplicated only on my phone?', a: 'Usually the same account is added twice on the phone or also connected via a sync app. The events are in Google Calendar only once but are shown twice. Turn off one of the entries in the phone’s calendar settings.' },
        { q: 'Why does Google say “Processed zero events” on a second import?', a: 'According to Google, this happens when you click “Import” more than once: the events were already imported with the first click, so there’s nothing new the second time. Check your calendar: the events are usually already there.' },
        { q: 'Are recurring events deleted when removing duplicates?', a: 'No. The ICS Editor only compares single events. Series stay complete with all their exceptions.' },
        { q: 'Is my file uploaded for this?', a: 'No. The ICS Editor works entirely in your browser. Your file is never sent anywhere, not even to Google Analytics, which only runs with your consent.' }
      ],
      cta: 'Find duplicate events now'
    }
  },

  // ------------------------------------------------------------------ Outlook
  outlook: {
    type: 'howto',
    published: '2026-10-26',
    updated: '2026-11-25',
    checked: '2026-11-25',
    figures: [{ name: 'editor', de: 'So sieht eine geöffnete Kalenderdatei im ICS Editor aus: Bevor du sie in Google importierst, prüfst du Termine, Zeitraum und Größe (Beispieldaten).', en: 'This is what an opened calendar file looks like in the ICS Editor: before importing it into Google, you check events, date range and size (example data).' }, { name: 'range', de: 'Passt ein großer Outlook-Kalender nicht in eine Datei, bringen ein kürzerer Zeitraum und das automatische Aufteilen jeden Teil unter 1 MB.', en: 'A large Outlook calendar won’t fit in one file? A shorter date range and automatic splitting get every part under 1 MB.' }],
    tested: { de: '<p>Mit einer echten Outlook-Datei haben wir noch nicht getestet. Die Schritte in Outlook stammen aus der Microsoft-Hilfe, die wir am 25. November 2026 nachgelesen haben. Geprüft ist, was jede ICS-Datei betrifft: Das Werkzeug liest Dateien nach RFC 5545 vollständig, teilt sie verlustfrei unter 1 MB und jede geschriebene Datei wird mit einem unabhängigen iCalendar-Leser gegengelesen. Hast du eine Outlook-Datei, die nicht klappt? Schreib uns ({about|Über den ICS Editor}).</p>', en: '<p>We haven’t tested with a real Outlook file yet. The Outlook steps come from Microsoft’s help, which we read on 25 November 2026. What is tested applies to any ICS file: the tool reads files following RFC 5545 completely, splits them under 1 MB without loss, and every file it writes is read back with an independent iCalendar reader. Got an Outlook file that doesn’t work? Let us know via {about|About the ICS Editor}.</p>', files: ['tests/unit/ics.test.ts'] },
    sources: ['outlook', 'outlookPublish', 'subscribe', 'import', 'problems'],
    related: ['subscribe', 'toOutlook', 'ics', 'tooLarge', 'importParts', 'dupes'],
    de: {
      title: 'Outlook-Kalender in Google Kalender: Import oder Abo',
      description: 'Outlook-Kalender in Google Kalender: einmal als ICS importieren oder per ICS-Link dauerhaft abonnieren. Für klassisches und neues Outlook und Outlook.com.',
      h1: 'Outlook-Kalender in Google Kalender importieren oder abonnieren',
      crumb: 'Outlook → Google',
      teaser: 'Einmal umziehen oder dauerhaft verbinden',
      answer: '<strong>Für einen Umzug importierst du eine ICS-Datei, zum Weiternutzen beider Kalender abonnierst du einen ICS-Link.</strong> Die Datei speicherst du im klassischen Outlook über „Datei“ → „Kalender speichern“; laut Microsoft ist sie eine Momentaufnahme und darf für Google höchstens 1 MB groß sein. Den Link erzeugst du im neuen Outlook oder in Outlook.com über „Kalender veröffentlichen“ und fügst ihn in Google unter „Weitere Kalender“ → „Per URL“ hinzu. Spätere Änderungen kommen dann von selbst an.',
      stepsTitle: 'Schritt für Schritt: einmaliger Umzug aus dem klassischen Outlook',
      steps: [
        { name: 'Kalender in Outlook speichern', text: 'Im klassischen Outlook (Microsoft 365, 2024, 2021) den Kalender öffnen und auswählen, dann „Datei“ → „Kalender speichern“.' },
        { name: 'Zeitraum und Details wählen', text: 'Über „Weitere Optionen“ den Datumsbereich (oder den gesamten Kalender) und die Detailstufe wählen. Microsoft weist darauf hin, dass ein großer Zeitraum eine große Datei erzeugt.' },
        { name: 'Datei im ICS Editor prüfen', text: 'Die ICS-Datei in den ICS Editor ziehen. Du siehst Termine, Zeitraum und Größe und ob die Datei unter 1 MB bleibt. Nichts wird hochgeladen.' },
        { name: 'Bei Bedarf aufteilen', text: 'Ist sie größer, unter „Exportieren & konvertieren“ einen kürzeren Zeitraum wählen oder automatisch in Teile unter 1 MB aufteilen lassen.' },
        { name: 'In Google importieren', text: 'In Google Kalender einen neuen, leeren Kalender anlegen (etwa „Outlook“) und die Datei am Computer dort importieren. Wie das im Einzelnen geht, zeigt der Ratgeber zum ICS-Import.' }
      ],
      sections: [
        { h2: 'Import oder Abo: was passt zu dir?', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Einmal importieren</th><th>Per ICS-Link abonnieren</th></tr></thead><tbody><tr><td>Wofür</td><td>Umzug: Outlook wird danach nicht mehr genutzt</td><td>Beide Kalender bleiben in Gebrauch</td></tr><tr><td>Spätere Änderungen in Outlook</td><td>kommen nicht an (laut Microsoft eine Momentaufnahme)</td><td>kommen an; laut Microsoft erhalten Abonnenten Änderungen automatisch, aber nicht sofort</td></tr><tr><td>In Google bearbeitbar</td><td>ja, die Termine gehören dann dir</td><td>nein, laut Microsoft sind veröffentlichte Kalender schreibgeschützt</td></tr><tr><td>Größenlimit</td><td>1 MB pro Import-Datei, sonst {tooLarge|aufteilen}</td><td>keines aus der Google-Hilfe bekannt</td></tr><tr><td>Geht mit</td><td>klassischem Outlook (Microsoft 365, 2024, 2021)</td><td>neuem Outlook, Outlook im Web, Outlook.com</td></tr></tbody></table></div><p>Faustregel: Ziehst du um, importierst du. Arbeitest du weiter in Outlook und willst die Termine nur in Google sehen, abonnierst du.</p>' },
        { h2: 'Neues Outlook und Outlook.com: Kalender per Link abonnieren', html: '<ol><li><strong>In Outlook veröffentlichen:</strong> Laut Microsoft unter „Einstellungen“ → „Kalender“ → „Freigegebene Kalender“ → „Kalender veröffentlichen“ den Kalender und die Detailstufe wählen und auf „Veröffentlichen“ klicken.</li><li><strong>ICS-Link kopieren:</strong> Outlook zeigt danach einen HTML- und einen ICS-Link. Für Google brauchst du den ICS-Link; der HTML-Link öffnet den Kalender nur im Browser.</li><li><strong>In Google abonnieren:</strong> Laut Google am Computer links neben „Weitere Kalender“ auf das Plus → „Per URL“ klicken, den Link einfügen und „Kalender hinzufügen“ wählen. In der Google-Kalender-App am Handy geht das nicht.</li><li><strong>Später beenden:</strong> In Outlook unter „Kalender veröffentlichen“ auf „Veröffentlichung aufheben“ klicken; danach kommen keine Änderungen mehr an.</li></ol><p>Wichtig: Wer den ICS-Link kennt, kann den Kalender lesen. Wähle deshalb nur die Detailstufe, die du teilen willst, etwa „Kann sehen, wann ich beschäftigt bin“ statt aller Details.</p>' },
        { h2: 'Was beim Umzug von Outlook mitkommt', html: '<div class="table-wrap"><table><thead><tr><th>Inhalt</th><th>Kommt mit?</th></tr></thead><tbody><tr><td>Termine mit Titel, Zeit, Ort und Beschreibung</td><td>Ja, je nach gewählter Detailstufe in Outlook</td></tr><tr><td>Serientermine</td><td>Ja, so wie Outlook sie speichert. Laut Google exportieren manche Programme Serien als Einzeltermine, die dann auch so ankommen</td></tr><tr><td>Gäste und Konferenzdaten</td><td>Nein, Google importiert sie laut seiner Hilfe nicht</td></tr><tr><td>Spätere Änderungen in Outlook</td><td>Nein, der Export ist laut Microsoft eine Momentaufnahme</td></tr></tbody></table></div><p>Gäste und Teilnehmerantworten bleiben also in Outlook. Prüfe vor dem Löschen des Outlook-Kalenders, ob in Google alle Termine angekommen sind.</p>' },
        { h2: 'Große Outlook-Kalender: unter 1 MB bringen', html: '<p>Google Kalender nimmt pro Import-Datei höchstens 1 MB an. Ein Outlook-Kalender mit vielen Jahren und Beschreibungen ist schnell größer. Zwei Wege helfen:</p><ol><li>Schon in Outlook einen kürzeren Datumsbereich wählen, etwa nur die letzten zwei Jahre und die Zukunft.</li><li>Im {tool|ICS Editor} die ganze Datei öffnen und {tooLarge|automatisch in Teile unter 1 MB aufteilen}. Serien bleiben dabei mit ihren Ausnahmen zusammen. Wie das Importieren der Teile in der Praxis aussieht, zeigt {importParts|Kalender in Teilen importieren}.</li></ol>' },
        { h2: 'Wenn nach dem Import etwas nicht stimmt', html: '<ul><li><strong>Termine zur falschen Uhrzeit:</strong> Google empfiehlt, die Zeitzone in Google Kalender mit der in Outlook abzugleichen und neu zu exportieren und zu importieren.</li><li><strong>Termine doppelt:</strong> Meist wurde zweimal importiert. Mehr dazu: {dupes|doppelte Termine entfernen}.</li><li><strong>Alles falsch:</strong> Den neu angelegten Kalender löschen und von vorn beginnen ({undo|so geht das}).</li></ul>' }
      ],
      faq: [
        { q: 'Werden Änderungen in Outlook automatisch in Google Kalender übernommen?', a: 'Beim Import nicht: Laut Microsoft ist der Export eine Momentaufnahme. Willst du Änderungen übernehmen, veröffentliche den Kalender in Outlook als ICS-Link und abonniere ihn in Google Kalender. Änderungen erscheinen dann automatisch, aber mit Verzögerung.' },
        { q: 'Wo finde ich „Kalender speichern“ im neuen Outlook?', a: 'Die Microsoft-Anleitung für „Datei“ → „Kalender speichern“ gilt für das klassische Outlook (Microsoft 365, 2024, 2021). Im neuen Outlook und in Outlook.com ist der von Microsoft beschriebene Weg nach Google das Veröffentlichen als ICS-Link.' },
        { q: 'Warum lässt sich meine Outlook-Datei nicht in Google importieren?', a: 'Häufigster Grund ist die Größe: Google nimmt höchstens 1 MB pro Datei an und meldet sonst „Google Calendar is temporarily unavailable“. Wähle in Outlook einen kürzeren Zeitraum oder teile die Datei im ICS Editor auf.' },
        { q: 'Kann ich den Outlook-Kalender am Handy in Google importieren?', a: 'Nein. Google Kalender erlaubt den Import nur am Computer. Vorbereiten kannst du die Datei aber auch am Handy.' },
        { q: 'Wird meine Outlook-Datei dabei hochgeladen?', a: 'Nicht zum ICS Editor: Er arbeitet ausschließlich in deinem Browser. Erst beim Import in Google Kalender geht die Datei an Google.' }
      ],
      cta: 'Outlook-Datei jetzt prüfen'
    },
    en: {
      title: 'Outlook Calendar to Google Calendar: Import or Subscribe',
      description: 'Get an Outlook calendar into Google Calendar: import it once as ICS or subscribe via an ICS link. For classic Outlook, new Outlook and Outlook.com.',
      h1: 'Import or subscribe to an Outlook calendar in Google Calendar',
      crumb: 'Outlook → Google',
      teaser: 'Move once or stay connected',
      answer: '<strong>To move over, import an ICS file; to keep using both calendars, subscribe to an ICS link.</strong> You save the file in classic Outlook via “File” → “Save Calendar”; according to Microsoft it is a snapshot, and for Google it can be at most 1 MB. You create the link in new Outlook or Outlook.com via “Publish a calendar” and add it in Google under “Other calendars” → “From URL”. Later changes then arrive by themselves.',
      stepsTitle: 'Step by step: a one-off move from classic Outlook',
      steps: [
        { name: 'Save the calendar in Outlook', text: 'In classic Outlook (Microsoft 365, 2024, 2021), open and select the calendar, then choose “File” → “Save Calendar”.' },
        { name: 'Choose date range and detail', text: 'Under “More Options”, set the date range (or choose the whole calendar) and the level of detail. Microsoft notes that a large date range creates a large file.' },
        { name: 'Check the file in the ICS Editor', text: 'Drop the ICS file into the ICS Editor. You see the events, date range and size, and whether the file stays under 1 MB. Nothing is uploaded.' },
        { name: 'Split if needed', text: 'If it’s larger, choose a shorter date range under “Export & convert” or let the tool split it into parts under 1 MB automatically.' },
        { name: 'Import into Google', text: 'Create a new, empty calendar in Google Calendar (e.g. “Outlook”) and import the file into it on a computer. The ICS import guide shows each click.' }
      ],
      sections: [
        { h2: 'Import or subscribe: which fits?', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Import once</th><th>Subscribe via ICS link</th></tr></thead><tbody><tr><td>For</td><td>Moving: you stop using Outlook</td><td>Both calendars stay in use</td></tr><tr><td>Later changes in Outlook</td><td>don’t arrive (according to Microsoft, a snapshot)</td><td>arrive; according to Microsoft, subscribers get updates automatically, but not instantly</td></tr><tr><td>Editable in Google</td><td>yes, the events are yours</td><td>no; according to Microsoft, published calendars are read-only</td></tr><tr><td>Size limit</td><td>1 MB per import file, otherwise {tooLarge|split it}</td><td>none stated in Google’s help</td></tr><tr><td>Works with</td><td>classic Outlook (Microsoft 365, 2024, 2021)</td><td>new Outlook, Outlook on the web, Outlook.com</td></tr></tbody></table></div><p>If you’re moving over, import. If you still work in Outlook and just want to see the events in Google, subscribe.</p>' },
        { h2: 'New Outlook and Outlook.com: subscribe via link', html: '<ol><li><strong>Publish in Outlook:</strong> according to Microsoft, go to “Settings” → “Calendar” → “Shared calendars” → “Publish a calendar”, choose the calendar and the level of detail, and select “Publish”.</li><li><strong>Copy the ICS link:</strong> Outlook then shows an HTML and an ICS link. Google needs the ICS link; the HTML link only opens the calendar in a browser.</li><li><strong>Subscribe in Google:</strong> according to Google, on a computer click the plus next to “Other calendars” → “From URL”, paste the link and select “Add calendar”. This doesn’t work in the Google Calendar phone app.</li><li><strong>Stop later:</strong> in Outlook, select “Unpublish” under “Publish a calendar”; after that, no more changes arrive.</li></ol><p>Note: anyone who knows the ICS link can read the calendar. Only choose the level of detail you really want to share, such as “Can view when I’m busy” instead of all details.</p>' },
        { h2: 'What moves from Outlook and what doesn’t', html: '<div class="table-wrap"><table><thead><tr><th>Content</th><th>Included?</th></tr></thead><tbody><tr><td>Events with title, time, location and description</td><td>Yes, depending on the detail level chosen in Outlook</td></tr><tr><td>Recurring events</td><td>Yes, as Outlook saves them. According to Google, some apps export series as single events, which then arrive that way</td></tr><tr><td>Guests and conference data</td><td>No. According to Google’s help, they aren’t imported</td></tr><tr><td>Later changes in Outlook</td><td>No. According to Microsoft, the export is a snapshot</td></tr></tbody></table></div><p>So guests and responses stay in Outlook. Before deleting the Outlook calendar, check that every event arrived in Google.</p>' },
        { h2: 'Large Outlook calendars: get under 1 MB', html: '<p>Google Calendar accepts at most 1 MB per import file. An Outlook calendar with many years and descriptions quickly exceeds that. Two ways help:</p><ol><li><strong>In Outlook already</strong>, choose a shorter date range, such as the last two years plus the future.</li><li><strong>In the {tool|ICS Editor}</strong>, open the whole file and {tooLarge|split it into parts under 1 MB automatically}. Recurring events stay together with their exceptions. What importing the parts looks like in practice is shown in {importParts|import a calendar in parts}.</li></ol>' },
        { h2: 'If something is wrong after the import', html: '<ul><li><strong>Events at the wrong time:</strong> Google recommends matching the time zone in Google Calendar with the one in Outlook, then exporting and importing again.</li><li><strong>Duplicate events:</strong> usually the file was imported twice. More: {dupes|remove duplicate events}.</li><li><strong>Everything is wrong:</strong> delete the newly created calendar and start over ({undo|here’s how}).</li></ul>' }
      ],
      faq: [
        { q: 'Are changes in Outlook synced to Google Calendar automatically?', a: 'Not with an import: according to Microsoft, the export is a snapshot. To pick up changes, publish the calendar in Outlook as an ICS link and subscribe to it in Google Calendar. Changes then appear automatically, but with a delay.' },
        { q: 'Where is “Save Calendar” in new Outlook?', a: 'Microsoft’s “File” → “Save Calendar” steps apply to classic Outlook (Microsoft 365, 2024, 2021). In new Outlook and Outlook.com, the way to Google that Microsoft describes is publishing an ICS link.' },
        { q: 'Why won’t my Outlook file import into Google Calendar?', a: 'The most common reason is size: Google accepts at most 1 MB per file and otherwise reports “Google Calendar is temporarily unavailable”. Choose a shorter date range in Outlook or split the file in the ICS Editor.' },
        { q: 'Can I import my Outlook calendar into Google on my phone?', a: 'No. Google Calendar only allows importing on a computer. You can still prepare the file on your phone.' },
        { q: 'Is my Outlook file uploaded?', a: 'Not to the ICS Editor: it works entirely in your browser. Only when you import into Google Calendar does the file go to Google.' }
      ],
      cta: 'Check your Outlook file now'
    }
  },

  // ------------------------------------------------------------------ Apple Kalender
  apple: {
    type: 'howto',
    published: '2026-10-26',
    updated: '2026-11-25',
    checked: '2026-11-25',
    figures: [{ name: 'editor', de: 'Alle exportierten Apple-Kalender zusammen prüfen: Links steht jeder Kalender mit seiner Terminzahl, in der Mitte der Monat (Beispieldaten).', en: 'Check all exported Apple calendars together: each calendar is listed on the left with its event count, the month in the middle (example data).' }, { name: 'overview', de: 'Vor dem Import Uhrzeiten absichern: Die Datei-Info zeigt je Kalender die Zeitzone, den Zeitraum und die Größe.', en: 'Rule out wrong times before importing: file info shows the time zone, date range and size of each calendar.' }],
    tested: { de: '<p>Mit einem echten Export aus Apple Kalender haben wir noch nicht getestet. Die Schritte am Mac und auf iCloud.com stammen aus der Apple-Hilfe, die wir am 25. November 2026 nachgelesen haben. Geprüft ist, was jede ICS-Datei betrifft: Mehrere ICS-Dateien auf einmal werden zu getrennten Kalendern, große Dateien werden verlustfrei unter 1 MB geteilt, und jede geschriebene Datei wird mit einem unabhängigen iCalendar-Leser gegengelesen.</p>', en: '<p>We haven’t tested with a real Apple Calendar export yet. The steps on the Mac and on iCloud.com come from Apple’s help, which we read on 25 November 2026. What is tested applies to any ICS file: several ICS files at once become separate calendars, large files are split under 1 MB without loss, and every file written is read back with an independent iCalendar reader.</p>', files: ['tests/unit/ics.test.ts', 'tests/e2e/tool.spec.ts'] },
    sources: ['apple', 'icloudShare', 'subscribe', 'import', 'problems'],
    related: ['thunderbird', 'subscribe', 'outlook', 'ics', 'importParts', 'dupes'],
    de: {
      title: 'Apple Kalender in Google Kalender: Import oder Abo',
      description: 'Apple-Kalender in Google Kalender: vom Mac als ICS exportieren und importieren oder einen iCloud-Kalender per Link dauerhaft abonnieren.',
      h1: 'Apple Kalender in Google Kalender importieren oder abonnieren',
      crumb: 'Apple → Google',
      teaser: 'Mac-Kalender als ICS exportieren und importieren',
      answer: '<strong>Exportiere in der App „Kalender“ auf dem Mac jeden Kalender einzeln über „Ablage“ → „Exportieren“ → „Exportieren“ als ICS-Datei und importiere sie in Google Kalender am Computer.</strong> Das „Kalender-Archiv“ (.icbu) eignet sich dafür nicht: Google importiert nur ICS- und CSV-Dateien, jede höchstens 1 MB groß.',
      stepsTitle: 'Schritt für Schritt: vom Mac nach Google Kalender',
      steps: [
        { name: 'Kalender auswählen', text: 'Die App „Kalender“ auf dem Mac öffnen und in der Kalenderliste auf den Namen des Kalenders klicken. Fehlt die Liste: „Darstellung“ → „Kalenderliste einblenden“.' },
        { name: 'Als ICS exportieren', text: '„Ablage“ → „Exportieren“ → „Exportieren“ wählen, Speicherort festlegen und auf „Exportieren“ klicken. Laut Apple entsteht dabei immer eine Kalenderdatei (.ics), für jeden Kalender eine eigene.' },
        { name: 'Dateien im ICS Editor prüfen', text: 'Alle ICS-Dateien zusammen in den ICS Editor ziehen. Du siehst jeden Kalender mit Terminen, Zeitraum und Größe. Nichts wird hochgeladen.' },
        { name: 'Bei Bedarf aufteilen', text: 'Ist eine Datei größer als 1 MB, unter „Exportieren & konvertieren“ einen kürzeren Zeitraum wählen oder in Teile unter 1 MB aufteilen lassen.' },
        { name: 'Neue Kalender anlegen', text: 'In Google Kalender pro Apple-Kalender einen neuen, leeren Kalender anlegen. So bleiben Arbeit, Familie & Co. getrennt und jeder Import lässt sich wieder löschen.' },
        { name: 'In Google importieren', text: 'Am Computer: Zahnrad → „Einstellungen“ → „Importieren & Exportieren“ → Datei auswählen, Ziel-Kalender wählen, einmal auf „Importieren“ klicken. Für jede Datei wiederholen.' }
      ],
      sections: [
        { h2: 'ICS-Datei oder Kalender-Archiv?', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Exportieren (.ics)</th><th>Kalender-Archiv (.icbu)</th></tr></thead><tbody><tr><td>Menü in Apple Kalender</td><td>„Ablage“ → „Exportieren“ → „Exportieren“</td><td>„Ablage“ → „Exportieren“ → „Kalender-Archiv“</td></tr><tr><td>Inhalt</td><td>ein Kalender</td><td>alle Kalender auf einmal</td></tr><tr><td>Wofür gedacht</td><td>teilen, in andere Kalender übertragen</td><td>Sicherung und Wiederherstellung am Mac</td></tr><tr><td>In Google Kalender importierbar</td><td>Ja</td><td>Nein, Google nimmt nur ICS und CSV</td></tr></tbody></table></div><p>Für den Umzug nach Google brauchst du also die einzelnen ICS-Dateien. Bei vielen Kalendern ist das etwas Klickarbeit, aber jeder Kalender landet sauber in einem eigenen Google-Kalender.</p>' },
        { h2: 'iCloud-Kalender: erst wählen, dann exportieren', html: '<p>Laut Apple liegen Kalender eines Accounts wie iCloud oder Exchange ohnehin auf dem Server des Anbieters. Für den Export spielt das keine Rolle: Auch ein iCloud-Kalender wird in der App „Kalender“ ausgewählt und über „Ablage“ → „Exportieren“ als ICS-Datei gespeichert. Der Export ist eine Kopie: Spätere Änderungen in Apple Kalender kommen nicht automatisch in Google an.</p>' },
        { h2: 'Dauerhaft verbinden statt einmal importieren', html: '<p>Nutzt du Apple Kalender weiter und willst die Termine nur zusätzlich in Google sehen, ist ein Abo besser als ein Import:</p><ol><li><strong>Kalender öffentlich machen:</strong> Laut Apple auf iCloud.com im Kalender beim gewünschten Kalender die Freigabe öffnen, „Öffentlicher Kalender“ einschalten und auf „Kopieren“ klicken.</li><li><strong>In Google abonnieren:</strong> Laut Google am Computer neben „Weitere Kalender“ auf das Plus → „Per URL“ klicken, den Link einfügen und „Kalender hinzufügen“ wählen. Google kann nur öffentliche Kalender per Link abonnieren.</li><li><strong>Ergebnis:</strong> Der Kalender erscheint in Google unter „Weitere Kalender“. Änderungen aus Apple Kalender kommen von selbst an, aber nicht sofort; bearbeiten kannst du die Termine in Google nicht.</li></ol><p>Ein öffentlicher Kalender ist für jeden lesbar, der den Link kennt. Für private oder berufliche Termine ist der einmalige Import deshalb oft die bessere Wahl.</p><div class="table-wrap"><table><thead><tr><th></th><th>Import (.ics)</th><th>Öffentlicher iCloud-Link</th></tr></thead><tbody><tr><td>Spätere Änderungen</td><td>kommen nicht an</td><td>kommen an, mit Verzögerung</td></tr><tr><td>In Google bearbeitbar</td><td>ja</td><td>nein</td></tr><tr><td>Wer kann mitlesen</td><td>nur du</td><td>jeder mit dem Link</td></tr><tr><td>Größenlimit</td><td>1 MB pro Datei</td><td>keines aus der Google-Hilfe bekannt</td></tr></tbody></table></div>' },
        { h2: 'Große Kalender und Fehler beim Import', html: '<ul><li><strong>Datei größer als 1 MB:</strong> Google meldet dann „Google Calendar is temporarily unavailable“. Im {tool|ICS Editor} teilst du sie {tooLarge|automatisch in Teile unter 1 MB}.</li><li><strong>Falsche Uhrzeiten:</strong> Google empfiehlt, die Zeitzone in Google Kalender mit der des Ursprungsprogramms abzugleichen und neu zu exportieren und zu importieren.</li><li><strong>Termine doppelt:</strong> {dupes|So findest und entfernst du Duplikate.}</li><li><strong>Import ging schief:</strong> den neuen Kalender löschen und neu beginnen ({undo|so geht das}).</li></ul>' }
      ],
      faq: [
        { q: 'Kann ich alle Apple-Kalender auf einmal in Google importieren?', a: 'Nicht über das Kalender-Archiv: Es ist eine .icbu-Datei, Google importiert aber nur ICS und CSV. Exportiere jeden Kalender einzeln als ICS-Datei. Im ICS Editor kannst du dann alle Dateien zusammen öffnen und prüfen.' },
        { q: 'Werden Änderungen in Apple Kalender danach automatisch übernommen?', a: 'Beim Import nicht: Ein Export ist eine Kopie zum Zeitpunkt des Exports. Willst du Änderungen übernehmen, mach den iCloud-Kalender öffentlich und abonniere den Link in Google Kalender unter „Weitere Kalender“ → „Per URL“.' },
        { q: 'Geht das auch am iPhone?', a: 'Den Import in Google Kalender gibt es nur am Computer. Die Export-Schritte von Apple beschreiben die App „Kalender“ auf dem Mac.' },
        { q: 'Wird mein Kalender dabei hochgeladen?', a: 'Nicht zum ICS Editor: Er arbeitet ausschließlich in deinem Browser. Erst beim Import in Google Kalender geht die Datei an Google.' }
      ],
      cta: 'Apple-Kalender jetzt prüfen'
    },
    en: {
      title: 'Apple Calendar to Google Calendar: Import or Subscribe',
      description: 'Apple Calendar into Google Calendar: export from your Mac as ICS and import it, or subscribe to an iCloud calendar by link to stay in sync.',
      h1: 'Import or subscribe to Apple Calendar in Google Calendar',
      crumb: 'Apple → Google',
      teaser: 'Export Mac calendars as ICS and import them',
      answer: '<strong>In the Calendar app on your Mac, export each calendar separately via “File” → “Export” → “Export” as an ICS file and import it into Google Calendar on a computer.</strong> The “Calendar Archive” (.icbu) doesn’t work for this: Google only imports ICS and CSV files, each at most 1 MB.',
      stepsTitle: 'Step by step: from your Mac to Google Calendar',
      steps: [
        { name: 'Select the calendar', text: 'Open the Calendar app on your Mac and click the calendar’s name in the calendar list. If the list is hidden: “View” → “Show Calendar List”.' },
        { name: 'Export as ICS', text: 'Choose “File” → “Export” → “Export”, pick a location and click “Export”. According to Apple, this always creates a calendar (.ics) file, one per calendar.' },
        { name: 'Check the files in the ICS Editor', text: 'Drop all ICS files into the ICS Editor together. You see each calendar with its events, date range and size. Nothing is uploaded.' },
        { name: 'Split if needed', text: 'If a file is larger than 1 MB, choose a shorter date range under “Export & convert” or let the tool split it into parts under 1 MB.' },
        { name: 'Create new calendars', text: 'In Google Calendar, create a new, empty calendar for each Apple calendar. That keeps work, family and so on separate, and every import can be deleted again.' },
        { name: 'Import into Google', text: 'On a computer: gear icon → “Settings” → “Import & export” → select the file, choose the destination calendar, click “Import” once. Repeat for each file.' }
      ],
      sections: [
        { h2: 'ICS file or Calendar Archive?', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Export (.ics)</th><th>Calendar Archive (.icbu)</th></tr></thead><tbody><tr><td>Menu in Apple Calendar</td><td>“File” → “Export” → “Export”</td><td>“File” → “Export” → “Calendar Archive”</td></tr><tr><td>Contents</td><td>one calendar</td><td>all calendars at once</td></tr><tr><td>Meant for</td><td>sharing, moving to other calendars</td><td>backup and restore on the Mac</td></tr><tr><td>Importable into Google Calendar</td><td>Yes</td><td>No, Google only accepts ICS and CSV</td></tr></tbody></table></div><p>To move to Google, you need the individual ICS files. With many calendars that’s a few extra clicks, but every calendar ends up cleanly in its own Google calendar.</p>' },
        { h2: 'iCloud calendars: select first, then export', html: '<p>According to Apple, calendars of an account such as iCloud or Exchange are stored on the provider’s servers anyway. For exporting, that makes no difference: an iCloud calendar is also selected in the Calendar app and saved as an ICS file via “File” → “Export”. The export is a copy, so later changes in Apple Calendar don’t reach Google automatically.</p>' },
        { h2: 'Stay connected instead of importing once', html: '<p>If you keep using Apple Calendar and just want to see the events in Google too, a subscription beats an import:</p><ol><li><strong>Make the calendar public:</strong> according to Apple, on iCloud.com open the sharing options of the calendar, turn on “Public Calendar” and select “Copy”.</li><li><strong>Subscribe in Google:</strong> according to Google, on a computer click the plus next to “Other calendars” → “From URL”, paste the link and select “Add calendar”. Google can only subscribe to public calendars by link.</li><li><strong>Result:</strong> the calendar appears in Google under “Other calendars”. Changes from Apple Calendar arrive by themselves, but not instantly; you can’t edit the events in Google.</li></ol><p>A public calendar can be read by anyone who has the link. For private or work events, the one-off import is often the better choice.</p><div class="table-wrap"><table><thead><tr><th></th><th>Import (.ics)</th><th>Public iCloud link</th></tr></thead><tbody><tr><td>Later changes</td><td>don’t arrive</td><td>arrive, with a delay</td></tr><tr><td>Editable in Google</td><td>yes</td><td>no</td></tr><tr><td>Who can read it</td><td>only you</td><td>anyone with the link</td></tr><tr><td>Size limit</td><td>1 MB per file</td><td>none stated in Google’s help</td></tr></tbody></table></div>' },
        { h2: 'Large calendars and import errors', html: '<ul><li><strong>File larger than 1 MB:</strong> Google then reports “Google Calendar is temporarily unavailable”. In the {tool|ICS Editor} you {tooLarge|split it into parts under 1 MB automatically}.</li><li><strong>Wrong times:</strong> Google recommends matching the time zone in Google Calendar with the one in the original app, then exporting and importing again.</li><li><strong>Duplicate events:</strong> {dupes|here’s how to find and remove duplicates}.</li><li><strong>Import went wrong:</strong> delete the new calendar and start over ({undo|here’s how}).</li></ul>' }
      ],
      faq: [
        { q: 'Can I import all Apple calendars into Google at once?', a: 'Not via the Calendar Archive: it’s an .icbu file, but Google only imports ICS and CSV. Export each calendar separately as an ICS file. In the ICS Editor you can open and check all files together.' },
        { q: 'Are later changes in Apple Calendar synced automatically?', a: 'Not with an import: an export is a copy at the time of exporting. To pick up changes, make the iCloud calendar public and subscribe to its link in Google Calendar under “Other calendars” → “From URL”.' },
        { q: 'Does this work on an iPhone?', a: 'Importing into Google Calendar is only possible on a computer. Apple’s export steps describe the Calendar app on the Mac.' },
        { q: 'Is my calendar uploaded?', a: 'Not to the ICS Editor: it works entirely in your browser. Only when you import into Google Calendar does the file go to Google.' }
      ],
      cta: 'Check your Apple calendars now'
    }
  },

  // ------------------------------------------------------------------ Google Kalender exportieren
  gexport: {
    type: 'howto',
    published: '2026-11-05',
    updated: '2026-11-25',
    figures: [{ name: 'overview', de: 'Was im Google-Export steckt: Die Datei-Info zeigt jeden Kalender aus dem ZIP mit Terminen, Zeitraum und Größe.', en: 'What’s inside the Google export: file info shows every calendar from the ZIP with events, date range and size.' }, { name: 'csv', de: 'Für Excel: Beim Export „CSV für Excel“ wählen. Spaltennamen und Trennzeichen entsprechen dem Format aus Googles Hilfe.', en: 'For Excel: choose “CSV for Excel” on export. Column names and separator match the format in Google’s help.' }],
    tested: { de: '<p>Automatischer Test: Ein erfundener Google-Export als ZIP mit mehreren Kalenderdateien wird vollständig gelesen, jeder Kalender mit seinem Namen. Ein Browser-Test spielt dasselbe mit zwei Kalendern in der Oberfläche durch. Die Google-CSV wird gegen das Format aus Googles Hilfe geprüft: englische Spaltennamen, Komma als Trennzeichen.</p>', en: '<p>Automated test: an invented Google export as a ZIP with several calendar files is read completely, each calendar with its name. A browser test runs the same with two calendars in the interface. The Google CSV is checked against the format in Google’s help: English column names, commas as separators.</p>', files: ['tests/unit/ics.test.ts', 'tests/unit/table.test.ts', 'tests/e2e/tool.spec.ts'] },
    sources: ['gexport', 'import', 'excelCsv'],
    related: ['toExcel', 'toOutlook', 'open', 'split', 'importParts', 'move'],
    de: {
      title: 'Google Kalender exportieren: als ICS, CSV oder für Excel',
      description: 'Google Kalender exportieren: alle Kalender als ZIP oder einen einzeln als ICS. Und so wird daraus ohne Upload eine CSV-Datei für Excel.',
      h1: 'Google Kalender exportieren: als ICS-Datei, CSV oder für Excel',
      crumb: 'Exportieren',
      teaser: 'ZIP, einzelne ICS-Datei oder Tabelle für Excel',
      answer: '<strong>Google Kalender exportierst du am Computer über Einstellungen → „Importieren &amp; Exportieren“ → „Exportieren“.</strong> Du bekommst eine ZIP-Datei mit einer ICS-Datei pro Kalender; einen einzelnen Kalender exportierst du über „Einstellungen und Freigabe“ → „Kalender exportieren“. Eine Excel- oder CSV-Datei bietet Google nicht an. Die erzeugst du aus der ICS-Datei im ICS Editor.',
      stepsTitle: 'Schritt für Schritt: Google Kalender exportieren',
      steps: [
        { name: 'Google Kalender am Computer öffnen', text: 'Laut Google geht der Export nur in der Computer-Version, nicht in der App. Du brauchst außerdem die Berechtigung „Änderungen vornehmen und Freigabe verwalten“.' },
        { name: 'Alle Kalender exportieren', text: 'Rechts oben auf das Zahnrad → „Einstellungen“ → links „Importieren & Exportieren“ → unter „Exportieren“ auf „Exportieren“ klicken. Es wird eine ZIP-Datei heruntergeladen.' },
        { name: 'Oder einen Kalender einzeln', text: 'Links unter „Meine Kalender“ beim Kalender auf das Dreipunkt-Menü → „Einstellungen und Freigabe“ → „Kalender exportieren“. Du bekommst direkt eine ICS-Datei.' },
        { name: 'Im ICS Editor ansehen', text: 'ZIP oder ICS-Datei in den ICS Editor ziehen. Entpacken musst du nicht. Du siehst jeden Kalender mit Terminen, Zeitraum und Größe. Nichts wird hochgeladen.' },
        { name: 'Als ICS oder CSV speichern', text: 'Unter „Exportieren & konvertieren“ Zeitraum und Kalender wählen und als ICS oder als „CSV für Excel“ herunterladen. Große Dateien werden automatisch in Teile unter 1 MB geteilt.' }
      ],
      sections: [
        { h2: 'Welches Format wofür?', html: '<div class="table-wrap"><table><thead><tr><th>Ziel</th><th>Format</th><th>Hinweis</th></tr></thead><tbody><tr><td>Sicherung oder Umzug in ein anderes Google-Konto</td><td>ICS (aus dem Google-Export)</td><td>Jede Datei einzeln importieren, höchstens 1 MB pro Datei</td></tr><tr><td>Andere Kalender-App (Outlook, Apple Kalender)</td><td>ICS</td><td>Behält Serien und Zeitzonen</td></tr><tr><td>Liste in Excel oder Google Tabellen</td><td>CSV (über den ICS Editor)</td><td>Ohne Serientermine, die gehen nur als ICS</td></tr><tr><td>Nur ein Zeitraum, z. B. ein Jahr</td><td>ICS oder CSV (über den ICS Editor)</td><td>Zeitraum beim Export im Werkzeug wählen</td></tr></tbody></table></div>' },
        { h2: 'Google Kalender als Excel-Tabelle', html: '<p>Google exportiert nur ICS-Dateien. Für eine Tabelle öffnest du die ICS-Datei oder das ZIP im {tool|ICS Editor} und wählst beim Export „CSV für Excel“. Die Datei hat die Spalten aus Googles Hilfe (Subject, Start Date, Start Time …) und Komma als Trennzeichen.</p><p>Zeigt ein deutsches Excel nach dem Doppelklick alles in einer Spalte, liest du die Datei über „Daten“ → „Aus Text/CSV“ ein, so wie es Microsoft beschreibt, und wählst Komma als Trennzeichen. Serientermine stehen nicht in der CSV-Datei; für sie bleibt ICS das richtige Format.</p>' },
        { h2: 'Wenn der Export nicht klappt', html: '<ul><li><strong>Kein „Exportieren“ in der App:</strong> Den Export gibt es laut Google nur am Computer.</li><li><strong>Ein freigegebener Kalender fehlt:</strong> Du brauchst dafür die Berechtigung „Änderungen vornehmen und Freigabe verwalten“.</li><li><strong>Arbeits- oder Schulkonto:</strong> Der Administrator kann den Export einschränken. Dann kann nur er helfen.</li><li><strong>Datei für den Re-Import zu groß:</strong> Google nimmt höchstens 1 MB pro Datei an. {tooLarge|So teilst du sie auf}.</li></ul>' }
      ],
      faq: [
        { q: 'Kann ich Google Kalender am Handy exportieren?', a: 'Nein. Laut Google ist der Export über die Google Kalender App nicht möglich, nur über die Computer-Version im Browser.' },
        { q: 'Kann ich Google Kalender direkt als Excel-Datei exportieren?', a: 'Nein, Google exportiert ICS-Dateien. Im ICS Editor machst du daraus ohne Upload eine CSV-Datei, die Excel öffnet.' },
        { q: 'Warum bekomme ich eine ZIP-Datei?', a: 'Beim Export aller Kalender packt Google eine ICS-Datei pro Kalender in eine ZIP-Datei. Der ICS Editor öffnet das ZIP direkt; für den Re-Import in Google musst du die ICS-Dateien einzeln importieren.' },
        { q: 'Kann ich nur einen Zeitraum exportieren?', a: 'Google exportiert immer den ganzen Kalender. Einen Zeitraum, etwa nur 2026, wählst du danach beim Export im ICS Editor.' }
      ],
      cta: 'Google-Export jetzt öffnen'
    },
    en: {
      title: 'Export Google Calendar as ICS, CSV or for Excel',
      description: 'Export Google Calendar: all calendars as a ZIP or one as an ICS file. Plus how to turn it into a CSV file for Excel without uploading.',
      h1: 'Export Google Calendar: as an ICS file, CSV or for Excel',
      crumb: 'Export',
      teaser: 'ZIP, single ICS file or a spreadsheet for Excel',
      answer: '<strong>To export Google Calendar, go to Settings → “Import &amp; export” → “Export” on a computer.</strong> You get a ZIP file with one ICS file per calendar; to export a single calendar, use “Settings and sharing” → “Export calendar”. Google doesn’t offer an Excel or CSV file. You create one from the ICS file in the ICS Editor.',
      stepsTitle: 'Step by step: export Google Calendar',
      steps: [
        { name: 'Open Google Calendar on a computer', text: 'According to Google, exporting only works in the computer version, not in the app. You also need the “Make changes and manage sharing” permission.' },
        { name: 'Export all calendars', text: 'Gear icon at the top right → “Settings” → “Import & export” on the left → click “Export” under “Export”. A ZIP file is downloaded.' },
        { name: 'Or export one calendar', text: 'Under “My calendars” on the left, open the three-dot menu of the calendar → “Settings and sharing” → “Export calendar”. You get an ICS file directly.' },
        { name: 'View it in the ICS Editor', text: 'Drop the ZIP or ICS file into the ICS Editor; no unzipping needed. You see every calendar with its events, date range and size. Nothing is uploaded.' },
        { name: 'Save as ICS or CSV', text: 'Under “Export & convert”, choose the date range and calendars and download as ICS or “CSV for Excel”. Large files are split into parts under 1 MB automatically.' }
      ],
      sections: [
        { h2: 'Which format for what?', html: '<div class="table-wrap"><table><thead><tr><th>Goal</th><th>Format</th><th>Note</th></tr></thead><tbody><tr><td>Backup or moving to another Google account</td><td>ICS (from the Google export)</td><td>Import each file separately, at most 1 MB per file</td></tr><tr><td>Another calendar app (Outlook, Apple Calendar)</td><td>ICS</td><td>Keeps recurring events and time zones</td></tr><tr><td>List in Excel or Google Sheets</td><td>CSV (via the ICS Editor)</td><td>Without recurring events (those only work as ICS)</td></tr><tr><td>Only one period, e.g. one year</td><td>ICS or CSV (via the ICS Editor)</td><td>Choose the date range when exporting in the tool</td></tr></tbody></table></div>' },
        { h2: 'Google Calendar as an Excel spreadsheet', html: '<p>Google only exports ICS files. For a spreadsheet, open the ICS file or ZIP in the {tool|ICS Editor} and choose “CSV for Excel” on export. The file uses the columns from Google’s help (Subject, Start Date, Start Time …) and commas as separators.</p><p>If Excel shows everything in one column after a double-click, load the file via “Data” → “From Text/CSV”, as Microsoft describes, and choose comma as the delimiter. Recurring events are not included in the CSV file; ICS remains the right format for them.</p>' },
        { h2: 'If the export doesn’t work', html: '<ul><li><strong>No “Export” in the app:</strong> according to Google, exporting is only available on a computer.</li><li><strong>A shared calendar is missing:</strong> you need the “Make changes and manage sharing” permission.</li><li><strong>Work or school account:</strong> the administrator can restrict exporting, and only they can help.</li><li><strong>File too large for re-import:</strong> Google accepts at most 1 MB per file. {tooLarge|Here’s how to split it}.</li></ul>' }
      ],
      faq: [
        { q: 'Can I export Google Calendar on my phone?', a: 'No. According to Google, exporting isn’t possible in the Google Calendar app, only in the computer version in a browser.' },
        { q: 'Can I export Google Calendar directly as an Excel file?', a: 'No, Google exports ICS files. In the ICS Editor you turn them into a CSV file that Excel opens, without uploading.' },
        { q: 'Why do I get a ZIP file?', a: 'When you export all calendars, Google packs one ICS file per calendar into a ZIP file. The ICS Editor opens the ZIP directly; to re-import into Google you have to import the ICS files one by one.' },
        { q: 'Can I export only a certain period?', a: 'Google always exports the whole calendar. You choose a period, e.g. only 2026, afterwards when exporting in the ICS Editor.' }
      ],
      cta: 'Open your Google export now'
    }
  },

  // ------------------------------------------------------------------ ICS-Datei öffnen
  open: {
    type: 'howto',
    published: '2026-11-05',
    updated: '2026-11-25',
    checked: '2026-11-25',
    figures: [{ name: 'start', de: 'Datei auf das Feld ziehen oder „Datei auswählen“. Die Datei wird im Browser gelesen und nicht hochgeladen.', en: 'Drop the file onto the box or click “Choose file”. The file is read in your browser and not uploaded.' }, { name: 'editor', de: 'Die geöffnete Datei: links die Kalender, in der Mitte die Termine im Monat, rechts ein Termin mit allen Angaben (Beispieldaten).', en: 'The opened file: calendars on the left, the events in the month in the middle, one event with all its details on the right (example data).' }, { name: 'mobile', de: 'Am Handy: Die Termine erscheinen als Liste mit Uhrzeit und Titel. Du siehst sie an, ohne sie in einen Kalender zu übernehmen (Beispieldaten).', en: 'On a phone: the events appear as a list with time and title, without being added to a calendar (example data).' }],
    tested: { de: '<p>Browser-Tests prüfen bei jeder Änderung: Beim Öffnen und Verarbeiten einer Datei entsteht keine einzige Netzwerkanfrage; am Handy mit 360 Pixel Breite lassen sich Tage antippen und Termine öffnen, ohne seitliches Scrollen; nach dem ersten Besuch funktioniert das Werkzeug auch offline.</p>', en: '<p>Browser tests check on every change: opening and processing a file causes not a single network request; on a phone 360 pixels wide you can tap days and open events without sideways scrolling; after the first visit the tool also works offline.</p>', files: ['tests/e2e/tool.spec.ts'] },
    sources: ['rfc5545', 'windowsMail', 'outlookImport', 'apple', 'import'],
    related: ['phone', 'toExcel', 'toOutlook', 'create', 'ics', 'gexport', 'apple', 'convert'],
    de: {
      title: 'ICS-Datei öffnen: Windows, Mac, Handy, auch ohne Outlook',
      description: 'ICS-Datei öffnen: unter Windows per Doppelklick in Outlook, am Mac in Apple Kalender oder ohne Programm im Browser, ohne Upload und auch am Handy.',
      h1: 'ICS-Datei öffnen: unter Windows, am Mac, am Handy und online',
      crumb: 'ICS öffnen',
      teaser: 'Termine ansehen im Browser, am Mac oder als Text',
      answer: '<strong>Eine ICS-Datei öffnest du am einfachsten im Browser mit dem ICS Editor: Datei hineinziehen, und du siehst alle Kalender und Termine.</strong> Dafür brauchst du weder Outlook noch eine Anmeldung, und nichts wird hochgeladen. Das klappt am Computer und am Handy. Weil ICS reiner Text ist (Standard RFC 5545), kannst du die Datei zur Not auch in jedem Texteditor lesen.',
      stepsTitle: 'Schritt für Schritt: ICS-Datei im Browser öffnen',
      steps: [
        { name: 'ICS Editor öffnen', text: 'Die Startseite des ICS Editors in einem aktuellen Browser aufrufen. Das geht am PC, Mac, Android-Handy oder iPhone.' },
        { name: 'Datei auswählen', text: 'Die ICS-Datei auf das Feld ziehen oder auf „Datei öffnen“ tippen und sie auswählen. Auch ZIP-Exporte von Google Kalender und mehrere ICS-Dateien zugleich gehen.' },
        { name: 'Termine ansehen', text: 'Links stehen die Kalender der Datei, in der Mitte die Termine als Monat oder Liste. Ein Klick auf einen Termin zeigt Zeit, Ort, Beschreibung und Wiederholung.' },
        { name: 'Bei Bedarf weiterverarbeiten', text: 'Termine bearbeiten, durchsuchen oder als neue ICS- oder CSV-Datei speichern. Die Datei verlässt dein Gerät dabei nicht.' }
      ],
      sections: [
        { h2: 'ICS-Datei unter Windows öffnen', html: '<p>Unter Windows öffnet ein Doppelklick auf die ICS-Datei das Programm, das für Kalenderdateien eingestellt ist, meist Outlook. Die alte App „Kalender“ aus Windows 10 und 11 hilft dabei nicht mehr: Laut Microsoft endete der Support für Mail und Kalender am 31. Dezember 2024; empfohlen wird das neue Outlook.</p><ul><li><strong>Einladung mit einem Termin:</strong> Doppelklick öffnet ihn in Outlook, dort übernimmst du ihn in deinen Kalender.</li><li><strong>Ganzer Kalender im neuen Outlook oder in Outlook.com:</strong> Laut Microsoft unter „Kalender“ → „Kalender hinzufügen“ → „Aus Datei hochladen“ die Datei wählen, den Zielkalender bestimmen und „Importieren“ klicken. Das ist eine Momentaufnahme, spätere Änderungen kommen nicht nach.</li><li><strong>Nur ansehen, ohne Outlook:</strong> Die Datei im {tool|ICS Editor} im Browser öffnen. Es wird nichts installiert und kein Kalender verändert.</li><li><strong>Öffnet sich das falsche Programm:</strong> Rechtsklick auf die Datei → „Öffnen mit“ → „Andere App auswählen“ und das gewünschte Programm wählen.</li></ul>' },
        { h2: 'Welche Wege es gibt', html: '<div class="table-wrap"><table><thead><tr><th>Weg</th><th>Geht auf</th><th>Gut für</th></tr></thead><tbody><tr><td>{tool|ICS Editor} im Browser</td><td>PC, Mac, Android, iPhone</td><td>Alle Termine ansehen, durchsuchen, bearbeiten, ohne Installation</td></tr><tr><td>Outlook (Doppelklick oder „Kalender hinzufügen“)</td><td>Windows</td><td>Termine in den Outlook-Kalender übernehmen</td></tr><tr><td>Apple Kalender („Ablage“ → „Importieren“)</td><td>Mac</td><td>Termine dauerhaft in einen Mac-Kalender übernehmen</td></tr><tr><td>Google Kalender (Import)</td><td>nur am Computer</td><td>Termine in Google übernehmen ({ics|so geht der Import})</td></tr><tr><td>Texteditor</td><td>überall</td><td>Kurzer Blick in den Rohtext</td></tr></tbody></table></div><p>Beim Import in einen Kalender werden die Termine dort angelegt. Willst du sie nur ansehen, nimm den ICS Editor: Er verändert keinen Kalender.</p>' },
        { h2: 'Was in einer ICS-Datei steht', html: '<p>Eine ICS-Datei beginnt mit <code>BEGIN:VCALENDAR</code> und enthält jeden Termin zwischen <code>BEGIN:VEVENT</code> und <code>END:VEVENT</code>, mit Titel (<code>SUMMARY</code>), Beginn (<code>DTSTART</code>), Ende und oft einer Wiederholungsregel (<code>RRULE</code>). Was jede Zeile bedeutet, erklärt das {glossary|ICS-Glossar}. Im Texteditor sind lange Dateien mit Tausenden Terminen kaum lesbar. Im ICS Editor siehst du sie als Kalender.</p>' },
        { h2: 'ICS-Datei am Handy öffnen', html: '<p>Am Android-Handy oder iPhone öffnest du den ICS Editor im Browser und wählst die Datei über „Datei öffnen“ aus, etwa aus den Downloads oder der Dateien-App. So siehst du alle Termine, ohne sie in einen Kalender zu übernehmen. Willst du die Termine in Google Kalender importieren, geht das laut Google nur am Computer, {importParts|bei großen Dateien in Teilen}.</p>' }
      ],
      faq: [
        { q: 'Mit welchem Programm öffne ich eine ICS-Datei unter Windows?', a: 'Meist mit Outlook: Ein Doppelklick öffnet die Datei im eingestellten Kalenderprogramm. Die alte Windows-App „Kalender“ wird laut Microsoft seit Ende 2024 nicht mehr unterstützt. Ohne Outlook geht es im Browser mit dem ICS Editor.' },
        { q: 'Wie öffne ich eine ICS-Datei ohne Outlook?', a: 'Im Browser mit dem ICS Editor: Datei hineinziehen, und du siehst alle Kalender und Termine. Es braucht weder Outlook noch eine Anmeldung, und die Datei wird nicht hochgeladen.' },
        { q: 'Kann ich eine ICS-Datei online öffnen, ohne sie hochzuladen?', a: 'Ja. Der ICS Editor läuft zwar im Browser, verarbeitet die Datei aber nur auf deinem Gerät. Ein automatischer Test prüft, dass beim Verarbeiten keine Netzwerkanfrage entsteht.' },
        { q: 'Warum zeigt der Texteditor nur kryptische Zeilen?', a: 'ICS ist ein Textformat für Programme: Jede Zeile ist eine Angabe wie DTSTART oder RRULE. Das ICS-Glossar erklärt die Begriffe; übersichtlicher ist die Ansicht im ICS Editor.' },
        { q: 'Kann ich eine ICS-Datei am iPhone ansehen, ohne sie zu importieren?', a: 'Ja, im ICS Editor im Browser. Die Termine werden nur angezeigt und nicht in einen Kalender übernommen.' }
      ],
      cta: 'ICS-Datei jetzt öffnen'
    },
    en: {
      title: 'Open an ICS File: Windows, Mac, Phone, No Outlook Needed',
      description: 'Open an ICS file: on Windows by double-clicking into Outlook, on a Mac in Apple Calendar, or with no app in your browser. No upload, phones too.',
      h1: 'Open an ICS file: on Windows, Mac, your phone and online',
      crumb: 'Open ICS',
      teaser: 'View events in a browser, on a Mac or as text',
      answer: '<strong>The easiest way to open an ICS file is in your browser with the ICS Editor: drop the file in and you see every calendar and event, with no Outlook, no sign-in and no upload.</strong> It works on computers and phones. Because ICS is plain text (standard RFC 5545), you can also read the file in any text editor if needed.',
      stepsTitle: 'Step by step: open an ICS file in your browser',
      steps: [
        { name: 'Open the ICS Editor', text: 'Go to the ICS Editor home page in an up-to-date browser on a PC, Mac, Android phone or iPhone.' },
        { name: 'Choose the file', text: 'Drop the ICS file onto the box or tap “Open file” and select it. Google Calendar ZIP exports and several ICS files at once work too.' },
        { name: 'View the events', text: 'The calendars in the file are on the left, the events in the middle as a month or list. Click an event to see its time, location, description and recurrence.' },
        { name: 'Process further if needed', text: 'Edit or search events, or save them as a new ICS or CSV file. The file never leaves your device.' }
      ],
      sections: [
        { h2: 'Open an ICS file on Windows', html: '<p>On Windows, double-clicking an ICS file opens the app set for calendar files, usually Outlook. The old Calendar app from Windows 10 and 11 no longer helps: according to Microsoft, support for Mail and Calendar ended on 31 December 2024, and new Outlook is recommended instead.</p><ul><li><strong>An invitation with one event:</strong> double-clicking opens it in Outlook, where you add it to your calendar.</li><li><strong>A whole calendar in new Outlook or Outlook.com:</strong> according to Microsoft, go to “Calendar” → “Add calendar” → “Upload from file”, choose the file and the destination calendar, and select “Import”. It’s a snapshot; later changes don’t follow.</li><li><strong>Just view it, without Outlook:</strong> open the file in the {tool|ICS Editor} in your browser. Nothing is installed and no calendar is changed.</li><li><strong>The wrong app opens:</strong> right-click the file → “Open with” → “Choose another app” and pick the one you want.</li></ul>' },
        { h2: 'Your options', html: '<div class="table-wrap"><table><thead><tr><th>Option</th><th>Works on</th><th>Good for</th></tr></thead><tbody><tr><td>{tool|ICS Editor} in the browser</td><td>PC, Mac, Android, iPhone</td><td>Viewing, searching and editing all events, no installation</td></tr><tr><td>Outlook (double-click or “Add calendar”)</td><td>Windows</td><td>Adding events to your Outlook calendar</td></tr><tr><td>Apple Calendar (“File” → “Import”)</td><td>Mac</td><td>Adding the events to a Mac calendar permanently</td></tr><tr><td>Google Calendar (import)</td><td>computer only</td><td>Adding events to Google ({ics|how to import})</td></tr><tr><td>Text editor</td><td>everywhere</td><td>A quick look at the raw text</td></tr></tbody></table></div><p>Note: importing creates the events in that calendar. If you only want to look at them, use the ICS Editor. It doesn’t change any calendar.</p>' },
        { h2: 'What’s inside an ICS file', html: '<p>An ICS file starts with <code>BEGIN:VCALENDAR</code> and contains every event between <code>BEGIN:VEVENT</code> and <code>END:VEVENT</code>, with a title (<code>SUMMARY</code>), start (<code>DTSTART</code>), end and often a recurrence rule (<code>RRULE</code>). The {glossary|ICS glossary} explains every line. In a text editor, long files with thousands of events are hard to read. The ICS Editor shows them as a calendar.</p>' },
        { h2: 'Open an ICS file on your phone', html: '<p>On an Android phone or iPhone, open the ICS Editor in your browser and pick the file via “Open file”, for example from Downloads or the Files app. You see all events without adding them to a calendar. According to Google, importing into Google Calendar only works on a computer; {importParts|large files go in parts}.</p>' }
      ],
      faq: [
        { q: 'Which app opens an ICS file on Windows?', a: 'Usually Outlook: double-clicking opens the file in the app set for calendar files. According to Microsoft, the old Windows Calendar app has been unsupported since the end of 2024. Without Outlook, use the ICS Editor in your browser.' },
        { q: 'How do I open an ICS file without Outlook?', a: 'In your browser with the ICS Editor: drop the file in and you see every calendar and event. No Outlook, no sign-in, and the file isn’t uploaded.' },
        { q: 'Can I open an ICS file online without uploading it?', a: 'Yes. The ICS Editor runs in your browser but processes the file only on your device. An automated test checks that processing causes no network request.' },
        { q: 'Why does a text editor only show cryptic lines?', a: 'ICS is a text format for programs: every line is a field such as DTSTART or RRULE. The ICS glossary explains the terms; the ICS Editor view is easier to read.' },
        { q: 'Can I view an ICS file on an iPhone without importing it?', a: 'Yes, in the ICS Editor in your browser. The events are only shown, not added to a calendar.' }
      ],
      cta: 'Open your ICS file now'
    }
  },

  // ------------------------------------------------------------------ Termine verschieben
  move: {
    type: 'howto',
    published: '2026-11-05',
    updated: '2026-11-25',
    figures: [{ name: 'split', de: 'Ziel-Kalender anlegen: „Aufteilen“ macht aus jedem Kürzel am Titelanfang einen eigenen Kalender, dem du einen Namen gibst.', en: 'Create target calendars: “Split” turns each set of initials at the start of a title into its own calendar, which you can name.' }, { name: 'month', de: 'Vor dem Export kontrollieren: Jeder Ziel-Kalender hat eine eigene Farbe. So siehst du, welcher Termin wohin wandert.', en: 'Check before exporting: every target calendar has its own colour, so you see which event goes where.' }],
    tested: { de: '<p>Automatischer Test: Einzelne Termine werden in einen anderen Ziel-Kalender verschoben und landen dort im Export; die Datei bleibt gültig. Ein Browser-Test hängt einen Termin über das Seitenfenster in einen anderen Kalender um und prüft das Ergebnis im Export.</p>', en: '<p>Automated test: individual events are moved to another target calendar and end up there in the export; the file stays valid. A browser test moves an event to another calendar via the side panel and checks the result in the export.</p>', files: ['tests/unit/edit.test.ts', 'tests/e2e/tool.spec.ts'] },
    sources: ['transfer', 'gexport', 'import', 'delete'],
    related: ['split', 'gexport', 'dupes', 'undo'],
    de: {
      title: 'Mehrere Termine in einen anderen Google Kalender verschieben',
      description: 'Google Kalender verschiebt Termine nur einzeln. So bringst du über Export und Import viele oder alle Termine auf einmal in einen anderen Kalender.',
      h1: 'Mehrere Termine in einen anderen Google Kalender verschieben',
      crumb: 'Termine verschieben',
      teaser: 'Viele Termine auf einmal in einen anderen Kalender',
      answer: '<strong>Google Kalender verschiebt Termine laut seiner Hilfe einzeln: Termin öffnen, bearbeiten, bei „Kalender“ den Ziel-Kalender wählen, speichern.</strong> Für viele Termine auf einmal gehst du über Export und Import: Kalender exportieren, die gewünschten Termine im ICS Editor auswählen und einem neuen Kalender zuweisen, diese Datei in den Ziel-Kalender importieren.',
      stepsTitle: 'Schritt für Schritt: viele Termine auf einmal verschieben',
      steps: [
        { name: 'Kalender exportieren', text: 'Am Computer in Google Kalender: Einstellungen → „Importieren & Exportieren“ → „Exportieren“. Du erhältst eine ZIP-Datei.' },
        { name: 'Termine auswählen', text: 'Das ZIP in den ICS Editor ziehen, zur Liste wechseln und suchen, etwa nach einem Kürzel oder Stichwort. Dann „Alle auswählen“.' },
        { name: 'Neuem Kalender zuweisen', text: '„Anderem Kalender zuweisen …“ → „Neuer Kalender“ wählen und benennen. Die Termine bekommen eine eigene Farbe.' },
        { name: 'Nur diesen Kalender exportieren', text: 'Unter „Exportieren & konvertieren“ nur den neuen Kalender anhaken und herunterladen. Über 1 MB wird automatisch geteilt.' },
        { name: 'In den Ziel-Kalender importieren', text: 'In Google Kalender: „Importieren & Exportieren“ → Datei auswählen → Ziel-Kalender wählen → einmal „Importieren“.' }
      ],
      sections: [
        { h2: 'Einzeln oder alle auf einmal?', html: '<div class="table-wrap"><table><thead><tr><th>Lage</th><th>Weg</th></tr></thead><tbody><tr><td>Wenige Termine</td><td>In Google einzeln: Termin bearbeiten → „Kalender“ ändern → „Speichern“</td></tr><tr><td>Viele Termine nach Stichwort, Person oder Zeitraum</td><td>Export → im ICS Editor auswählen und zuweisen → Import</td></tr><tr><td>Alle Termine eines Kalenders</td><td>Export → Import in den Ziel-Kalender → alten Kalender löschen (geht nicht beim Hauptkalender)</td></tr><tr><td>Termine auf mehrere Personen verteilen</td><td>{split|Kalender aufteilen} nach Kürzeln oder Kategorien</td></tr></tbody></table></div>' },
        { h2: 'Was mit den Originalen passiert', html: '<p>Ein Import legt die Termine im Ziel-Kalender zusätzlich an; im alten Kalender bleiben sie stehen. Hast du alle Termine verschoben, löschst du den alten Kalender. Das geht laut Google bei jedem selbst angelegten Kalender, nicht aber beim Hauptkalender ({undo|so geht das}). Hast du nur einen Teil verschoben, musst du die Originale im alten Kalender einzeln löschen oder den alten Kalender ebenfalls neu aufbauen.</p><p>Wählst du beim Export unter „Mehr Optionen“ „Neue Termin-Kennungen vergeben“, sind die Termine im Ziel-Kalender eigenständige Kopien. Taucht danach etwas doppelt auf, hilft {dupes|Doppelte Termine entfernen}.</p>' },
        { h2: 'Grenzen von Google beim Verschieben', html: '<ul><li>Termine mit mehr als 200 Gästen lassen sich laut Google nicht in einen anderen Kalender übertragen.</li><li>Gäste und Konferenzdaten werden beim Import nicht übernommen. Termine mit Einladungen verschiebst du besser einzeln in Google.</li><li>Pro Import-Datei nimmt Google höchstens 1 MB an; der ICS Editor teilt größere Dateien automatisch.</li></ul>' }
      ],
      faq: [
        { q: 'Kann ich in Google Kalender mehrere Termine gleichzeitig verschieben?', a: 'Nicht direkt: Google beschreibt nur das Verschieben einzelner Termine über „Bearbeiten“ und das Feld „Kalender“. Für viele Termine gehst du über Export, Auswahl im ICS Editor und Import.' },
        { q: 'Wie verschiebe ich alle Termine in einen anderen Kalender?', a: 'Kalender exportieren, die ICS-Datei in den Ziel-Kalender importieren und danach den alten Kalender löschen. Beim Hauptkalender geht das Löschen nicht, dort lassen sich nur alle Termine auf einmal löschen.' },
        { q: 'Bleiben Serientermine beim Verschieben erhalten?', a: 'Ja, wenn du als ICS exportierst und importierst. Der ICS Editor hält Serien mit ihren Ausnahmen zusammen.' },
        { q: 'Gehen beim Verschieben über Export und Import Gäste verloren?', a: 'Ja. Laut Google werden Gäste und Konferenzdaten beim Import nicht übernommen. Termine mit Einladungen verschiebst du deshalb besser einzeln in Google.' }
      ],
      cta: 'Termine jetzt auswählen'
    },
    en: {
      title: 'Move Multiple Events to Another Google Calendar',
      description: 'Google Calendar moves events one at a time. Here’s how to move many or all events to another calendar at once, via export and import.',
      h1: 'Move multiple events to another Google calendar',
      crumb: 'Move events',
      teaser: 'Many events into another calendar at once',
      answer: '<strong>According to its help, Google Calendar moves events one at a time: open the event, edit it, choose the target calendar under “Calendar”, save.</strong> For many events at once, use export and import: export the calendar, select the events you want in the ICS Editor and assign them to a new calendar, then import that file into the target calendar.',
      stepsTitle: 'Step by step: move many events at once',
      steps: [
        { name: 'Export the calendar', text: 'In Google Calendar on a computer: Settings → “Import & export” → “Export”. You get a ZIP file.' },
        { name: 'Select the events', text: 'Drop the ZIP into the ICS Editor, switch to the list and search, for example for initials or a keyword. Then “Select all”.' },
        { name: 'Assign to a new calendar', text: '“Move to calendar …” → “New calendar”, then name it. The events get their own colour.' },
        { name: 'Export only that calendar', text: 'Under “Export & convert”, tick only the new calendar and download it. Anything over 1 MB is split automatically.' },
        { name: 'Import into the target calendar', text: 'In Google Calendar: “Import & export” → select the file → choose the target calendar → click “Import” once.' }
      ],
      sections: [
        { h2: 'One by one or all at once?', html: '<div class="table-wrap"><table><thead><tr><th>Situation</th><th>Way</th></tr></thead><tbody><tr><td>A few events</td><td>One by one in Google: edit the event → change “Calendar” → “Save”</td></tr><tr><td>Many events by keyword, person or period</td><td>Export → select and assign in the ICS Editor → import</td></tr><tr><td>All events of a calendar</td><td>Export → import into the target calendar → delete the old calendar (not possible for the primary calendar)</td></tr><tr><td>Spreading events across several people</td><td>{split|Split a calendar} by initials or categories</td></tr></tbody></table></div>' },
        { h2: 'What happens to the originals', html: '<p>An import adds the events to the target calendar, and they also stay in the old calendar. If you moved all events, delete the old calendar. According to Google this works for every calendar you created, but not for your primary calendar ({undo|here’s how}). If you moved only some, delete the originals in the old calendar one by one or rebuild the old calendar too.</p><p>Tip: under “More options” on export, choose “Assign new event IDs”. The events in the target calendar are then independent copies. If something shows up twice afterwards, see {dupes|remove duplicate events}.</p>' },
        { h2: 'Google’s limits when moving', html: '<ul><li>According to Google, events with more than 200 guests can’t be transferred to another calendar.</li><li>Guests and conference data aren’t imported, so move events with invitations one by one in Google instead.</li><li>Google accepts at most 1 MB per import file; the ICS Editor splits larger files automatically.</li></ul>' }
      ],
      faq: [
        { q: 'Can I move several events at once in Google Calendar?', a: 'Not directly: Google only describes moving single events via “Edit” and the “Calendar” field. For many events, use export, selection in the ICS Editor and import.' },
        { q: 'How do I move all events to another calendar?', a: 'Export the calendar, import the ICS file into the target calendar and then delete the old calendar. The primary calendar can’t be deleted; there you can only delete all events at once.' },
        { q: 'Do recurring events survive the move?', a: 'Yes, if you export and import as ICS. The ICS Editor keeps series together with their exceptions.' },
        { q: 'Are guests lost when moving via export and import?', a: 'Yes. According to Google, guests and conference data aren’t imported. That’s why it’s better to move events with invitations one by one in Google.' }
      ],
      cta: 'Select your events now'
    }
  },

  // ------------------------------------------------------------------ Grenzen
  limits: {
    type: 'article',
    published: '2026-10-08',
    updated: '2026-11-25',
    figures: [{ name: 'overview', de: 'Alle Kennzahlen zu einer Datei: Termine, Zeitraum, Größe, Serien und Zeitzone je Kalender, dazu die Termine pro Jahr.', en: 'The main figures for a file: events, date range, size, recurring events and time zone per calendar, plus events per year.' }, { name: 'parts', de: 'Zwei Grenzen auf einmal: höchstens 1 MB und auf Wunsch höchstens 999 Termine pro Datei. Das Werkzeug zeigt Zeitraum und Terminzahl jedes Teils.', en: 'Two limits at once: at most 1 MB and, if you want, at most 999 events per file. The tool shows each part’s date range and event count.' }],
    tested: { de: '<p>Automatischer Test: Das Werkzeug misst die Größe jeder Datei aufs Byte genau und hält jeden Teil unter 950.000 Byte und damit sicher unter 1 MB, egal ob 1.000.000 oder 1.048.576 Byte gemeint sind. Mit „Höchstens 999 Termine pro Datei“ enthält zusätzlich kein Teil mehr als 999 Termine. Die Faustregel von rund 350 Byte pro Termin stammt aus dem Praxistest mit einem echten, nur lokal und anonym ausgewerteten Export (Oktober 2026).</p>', en: '<p>Automated test: the tool measures each file’s size to the byte and keeps every part under 950,000 bytes, safely under 1 MB whether 1,000,000 or 1,048,576 bytes are meant. With “At most 999 events per file”, no part contains more than 999 events either. The figure of about 350 bytes per event comes from the real-world test with a real export analysed only locally and anonymously (October 2026).</p>', files: ['tests/unit/ics.test.ts'] },
    sources: ['problems', 'import', 'limits', 'delete'],
    related: ['tooLarge', 'importFails', 'split', 'undo'],
    de: {
      title: 'Google Kalender Limits: alle Grenzen beim Import',
      description: 'Alle belegten Google-Kalender-Limits auf einen Blick: 1 MB pro Datei, nur Komma-CSV, nur am Computer, Nutzungslimit bei 100.000 Terminen.',
      h1: 'Google Kalender Limits: Import-Grenzen und Nutzungslimits',
      crumb: 'Limits',
      teaser: 'Alle belegten Grenzen in einer Tabelle',
      answer: '<strong>Die wichtigste Grenze von Google Kalender beim Import ist die Dateigröße: höchstens 1 MB pro Datei</strong>, für CSV und ICS. Dazu kommen Formatregeln (nur Komma als Trennzeichen, englische Spaltennamen), der Import nur am Computer und für Workspace-Konten ein Nutzungslimit, wenn in kurzer Zeit mehr als 100.000 Termine angelegt werden.',
      stepsTitle: 'So bleibst du unter allen Grenzen',
      steps: [
        { name: 'Größe prüfen', text: 'Öffne die Datei im Werkzeug: Es zeigt die Größe und ob sie über 1 MB liegt.' },
        { name: 'Format prüfen', text: 'Das Werkzeug wandelt Semikolon-Dateien und deutsche Spaltennamen ins Google-Format um.' },
        { name: 'Aufteilen', text: 'Zu große Dateien werden in Teile unter 950 KB zerlegt, jede für sich importierbar.' },
        { name: 'Am Computer importieren', text: 'Den Import gibt es nur in Google Kalender am Computer.' }
      ],
      sections: [
        { h2: 'Alle Grenzen auf einen Blick', html: '<div class="table-wrap"><table><thead><tr><th>Grenze</th><th>Was passiert</th><th>Was hilft</th></tr></thead><tbody>' +
          '<tr><td>Höchstens 1 MB pro Import-Datei (CSV und ICS)</td><td>Meldung „Google Calendar is temporarily unavailable“</td><td>Zeitraum verkleinern oder die Datei aufteilen, siehe {tooLarge|Datei zu groß}</td></tr>' +
          '<tr><td>CSV nur mit Komma als Trennzeichen; Semikolon oder Doppelpunkt funktionieren nicht</td><td>Import scheitert oder liest Felder falsch</td><td>Datei ins Google-Format umwandeln, siehe {importFails|CSV-Import scheitert}</td></tr>' +
          '<tr><td>Spaltennamen müssen englisch sein, Pflicht sind nur „Subject“ und „Start Date“</td><td>Termine werden nicht erkannt</td><td>Spalten zuordnen lassen</td></tr>' +
          '<tr><td>Import nur am Computer, nicht am Handy oder Tablet</td><td>Am Handy fehlt die Funktion</td><td>Datei vorbereiten, am Computer importieren</td></tr>' +
          '<tr><td>Serientermine aus einer CSV werden zu Einzelterminen</td><td>Keine echte Wiederholung</td><td>ICS statt CSV verwenden, siehe {convert|CSV in ICS umwandeln}</td></tr>' +
          '<tr><td>Gäste und Konferenzdaten werden nicht importiert</td><td>Teilnehmer und Videolinks fehlen</td><td>Bei Bedarf vorher in die Beschreibung übernehmen</td></tr>' +
          '<tr><td>ZIP-Dateien müssen entpackt werden, jede ICS-Datei einzeln</td><td>ZIP lässt sich nicht direkt importieren</td><td>Entpacken oder das ZIP ins Werkzeug ziehen</td></tr>' +
          '<tr><td>Workspace: mehr als 100.000 neue Termine in kurzer Zeit</td><td>Weniger neue Termine, laut Google möglicherweise für mehrere Monate; einige Stunden kein Bearbeiten</td><td>Nur importieren, was gebraucht wird; Import über Tage verteilen</td></tr>' +
          '<tr><td>Workspace: mehr als 60 neue Kalender in kurzer Zeit</td><td>Für einige Stunden eingeschränkt</td><td>Beim Aufteilen nicht zu viele Ziel-Kalender auf einmal anlegen</td></tr>' +
          '</tbody></table></div>' },
        { h2: 'Gibt es eine Höchstzahl an Terminen pro Import?', html: '<p>Google nennt keine Höchstzahl an Terminen pro Import-Datei. Maßgeblich ist die Dateigröße von 1 MB. Wie viele Termine in 1 MB passen, hängt davon ab, wie lang Titel und Beschreibungen sind. Das Werkzeug rechnet es für deine Datei byte-genau aus.</p><p>Ein Richtwert aus unserem Test: Ein echter Google-Export mit rund 27.000 Terminen war 9,6 MB groß, im Schnitt etwa 350 Byte pro Termin. Aufgeteilt in Dateien unter 950 KB waren das 11 Dateien, also rund 2.500 Termine pro Datei. Ohne Verwaltungsdaten reichten 9 Dateien (rund 3.000 Termine pro Datei). Lange Beschreibungen senken die Zahl, kurze Titel erhöhen sie. Wer zusätzlich {importParts|höchstens 999 Termine pro Datei} will, stellt das beim Export ein.</p>' },
        { h2: 'Nutzungslimit Google Kalender: was bei Workspace gilt', html: '<p>In der Hilfe für Workspace-Administratoren beschreibt Google Nutzungslimits, die Missbrauch verhindern sollen. Wer in kurzer Zeit mehr als 100.000 Termine anlegt, kann danach nur noch eingeschränkt Termine anlegen und für einige Stunden keine Termine bearbeiten. Bis sich dieses Limit wieder auffüllt, kann es laut Google mehrere Monate dauern. Für bestimmte Kontoarten, etwa Testkonten oder kostenlose Bildungs- und Gemeinnützigen-Pakete, nennt Google ausdrücklich keine genauen Grenzen. Für private Google-Konten nennt Google in dieser Hilfe keine Zahlen.</p><p>Wer einen großen Kalender {split|auf mehrere Konten aufteilt}, importiert die Teile am besten nicht alle auf einmal.</p>' },
        { h2: 'Und wenn der Import schiefgeht?', html: '<p>Einen „Rückgängig“-Knopf für Importe gibt es nicht. Einen eigens angelegten Kalender kannst du aber komplett löschen; im Hauptkalender ginge das nur, indem du alle Termine löschst. Details: {undo|Import rückgängig machen}.</p>' }
      ],
      faq: [
        { q: 'Wie viele Termine passen in 1 MB?', a: 'Das hängt von der Länge von Titeln und Beschreibungen ab. In unserem Test mit einem echten Google-Export waren es im Schnitt etwa 350 Byte pro Termin. Das sind rund 2.500 Termine pro Datei unter 1 MB, ohne Verwaltungsdaten rund 3.000. Der ICS Editor rechnet es für deine Datei genau aus.' },
        { q: 'Was bedeutet „google calendar usage limits exceeded“?', a: 'Gemeint sind die Nutzungslimits, die Google gegen Missbrauch setzt. Für Workspace-Konten nennt Google zum Beispiel mehr als 100.000 neu angelegte Termine in kurzer Zeit; danach kann man für einige Stunden keine Termine bearbeiten.' },
        { q: 'Warum lehnt Google meine CSV mit Semikolon ab?', a: 'Google Kalender arbeitet nur mit Komma als Trennzeichen. Dateien mit Semikolon oder Doppelpunkt funktionieren nicht.' }
      ],
      cta: 'Datei prüfen: Passt sie in Googles Grenzen?'
    },
    en: {
      title: 'Google Calendar Limits: Import & Usage Limits Explained',
      description: 'Every documented Google Calendar limit at a glance: 1 MB per file, comma-only CSV, computer-only import, and the 100,000-event usage limit.',
      h1: 'Google Calendar limits: import limits and usage limits',
      crumb: 'Limits',
      teaser: 'Every documented limit in one table',
      answer: '<strong>The most important Google Calendar import limit is the file size: at most 1 MB per file</strong>, for both CSV and ICS. On top of that come format rules (comma as the only separator, English column names), import on a computer only, and, for Workspace accounts, a usage limit if more than 100,000 events are created in a short period.',
      stepsTitle: 'How to stay within every limit',
      steps: [
        { name: 'Check the size', text: 'Open the file in the tool: it shows the size and whether it is over 1 MB.' },
        { name: 'Check the format', text: 'The tool converts semicolon files and non-English column names into Google’s format.' },
        { name: 'Split', text: 'Files that are too large are split into parts under 950 KB, each importable on its own.' },
        { name: 'Import on a computer', text: 'Import is only available in Google Calendar on a computer.' }
      ],
      sections: [
        { h2: 'All limits at a glance', html: '<div class="table-wrap"><table><thead><tr><th>Limit</th><th>What happens</th><th>What helps</th></tr></thead><tbody>' +
          '<tr><td>At most 1 MB per import file (CSV and ICS)</td><td>“Google Calendar is temporarily unavailable”</td><td>Shorten the date range or split the file (see {tooLarge|file too large})</td></tr>' +
          '<tr><td>CSV must use commas; semicolons or colons don’t work</td><td>Import fails or reads fields wrongly</td><td>Convert the file to Google’s format (see {importFails|can’t import CSV})</td></tr>' +
          '<tr><td>Column names must be in English; only “Subject” and “Start Date” are required</td><td>Events aren’t recognised</td><td>Let the tool map the columns</td></tr>' +
          '<tr><td>Import only on a computer, not on a phone or tablet</td><td>The option is missing on mobile</td><td>Prepare the file, import on a computer</td></tr>' +
          '<tr><td>Recurring events from a CSV become single events</td><td>No real recurrence</td><td>Use ICS instead (see {convert|CSV to ICS converter})</td></tr>' +
          '<tr><td>Guests and conference data are not imported</td><td>Attendees and video links are missing</td><td>If needed, copy them into the description first</td></tr>' +
          '<tr><td>ZIP files must be unzipped; import each ICS file separately</td><td>A ZIP can’t be imported directly</td><td>Unzip it, or drop the ZIP into the tool</td></tr>' +
          '<tr><td>Workspace: more than 100,000 new events in a short period</td><td>Fewer new events, according to Google possibly for several months; no editing for a few hours</td><td>Import only what you need; spread imports over several days</td></tr>' +
          '<tr><td>Workspace: more than 60 new calendars in a short period</td><td>Restricted for a few hours</td><td>Don’t create too many target calendars at once when splitting</td></tr>' +
          '</tbody></table></div>' },
        { h2: 'Is there a maximum number of events per import?', html: '<p>Google doesn’t state a maximum number of events per import file. What counts is the 1 MB file size. How many events fit into 1 MB depends on how long your titles and descriptions are. The tool calculates it for your file, to the byte.</p><p>In our test, a real Google export with about 27,000 events was 9.6 MB, roughly 350 bytes per event on average. Split into files under 950 KB, that made 11 files, so about 2,500 events per file. Without housekeeping data, 9 files were enough (about 3,000 events per file). Long descriptions lower the number, short titles raise it. If you also want {importParts|at most 999 events per file}, set that on export.</p>' },
        { h2: 'Google Calendar usage limits exceeded: what applies to Workspace', html: '<p>In its help for Workspace administrators, Google describes usage limits designed to prevent abuse. Anyone who creates more than 100,000 events in a short period may have their ability to create events reduced and may not be able to edit events for a few hours. According to Google, this limit can take several months to replenish. For certain account types, such as trial accounts or free education and nonprofit editions, Google explicitly doesn’t publish exact limits. For personal Google accounts, that help page gives no numbers.</p><p>If you {split|split a large calendar across several accounts}, don’t import all the parts at once.</p>' },
        { h2: 'And if the import goes wrong?', html: '<p>There is no undo button for imports. You can, however, delete a calendar you created specifically for the import; in your main calendar you could only delete all events. Details: {undo|undo a Google Calendar import}.</p>' }
      ],
      faq: [
        { q: 'How many events fit into 1 MB?', a: 'That depends on the length of titles and descriptions. In our test with a real Google export it was about 350 bytes per event on average, so roughly 2,500 events per file under 1 MB, about 3,000 without housekeeping data. The ICS Editor calculates it exactly for your file.' },
        { q: 'What does “Google Calendar usage limits exceeded” mean?', a: 'It refers to the limits Google sets against abuse. For Workspace accounts, Google mentions for example more than 100,000 events created in a short period; after that, you may not be able to edit events for a few hours.' },
        { q: 'Why does Google reject my semicolon CSV?', a: 'Google Calendar only works with commas as separators. Files that use semicolons or colons don’t work.' }
      ],
      cta: 'Check your file: does it fit Google’s limits?'
    }
  },

  // ------------------------------------------------------------------ Import scheitert
  importFails: {
    type: 'howto',
    published: '2026-10-08',
    updated: '2026-11-25',
    figures: [{ name: 'check', de: '„Spalten und Probleme“ nennt jede Problemzeile mit Nummer und einem Vorschlag zur Korrektur (Beispieldaten).', en: 'Instead of an error from Google: “Columns and problems” lists every problem row with its number and a suggested fix (example data).' }, { name: 'csv', de: 'Danach als Google-CSV speichern: englische Spaltennamen und Komma als Trennzeichen, so wie Google es verlangt.', en: 'Then save as Google CSV: English column names and commas as separators, exactly as Google requires.' }],
    tested: { de: '<p>Automatischer Test mit einer erfundenen CSV-Datei mit absichtlich fehlerhaften Zeilen. Das Werkzeug meldet jede Zeile mit Nummer: Zeile 15 „Ende liegt vor dem Beginn“, Zeile 21 „Das Datum 31.02.2019 gibt es nicht“ (Vorschlag: letzter Tag des Monats), Zeile 26 „Uhrzeit ungültig“ und „Titel fehlt“. Ein zweiter Test liest eine deutsche Semikolon-CSV im Windows-Zeichensatz mit 300 Zeilen und Umlauten fehlerfrei.</p>', en: '<p>Automated test with an invented CSV file containing deliberately broken rows. The tool reports each row by number: row 15 “end is before start”, row 21 “the date 31.02.2019 doesn’t exist” (suggestion: last day of the month), row 26 “invalid time” and “title missing”. A second test reads a German semicolon CSV in Windows encoding with 300 rows and umlauts without errors.</p>', files: ['tests/unit/table.test.ts'] },
    sources: ['import', 'problems'],
    related: ['csvTemplate', 'tooLarge', 'limits', 'convert', 'excel'],
    de: {
      title: 'CSV-Datei kann nicht in Google Kalender importiert werden',
      description: 'Semikolon, deutsche Spaltennamen, falsches Datum oder Fehlermeldung? So findest du heraus, warum der CSV-Import scheitert, und behebst es.',
      h1: 'CSV-Datei kann nicht in Google Kalender importiert werden: die Lösungen',
      crumb: 'Import scheitert',
      teaser: 'Semikolon, Spaltennamen, Datumsformat, Fehlermeldungen',
      answer: '<strong>Meist scheitert der Import, weil die Datei Semikolon statt Komma nutzt, die Spaltennamen nicht englisch sind, das Datum im falschen Format steht oder die Datei größer als 1 MB ist.</strong> Google Kalender verlangt Komma als Trennzeichen und englische Spaltennamen; Pflicht sind nur „Subject“ und „Start Date“.',
      stepsTitle: 'Schritt für Schritt zur importierbaren CSV-Datei',
      steps: [
        { name: 'Datei ins Werkzeug ziehen', text: 'Das Werkzeug erkennt Trennzeichen (auch Semikolon), Zeichensatz (auch Windows/Excel), deutsche und englische Spaltennamen und gängige Datumsformate selbst.' },
        { name: 'Datumsformat bestätigen', text: 'Ist ein Datum wie 03/04/2025 mehrdeutig, fragt das Werkzeug einmal pro Spalte nach.' },
        { name: 'Fehler prüfen', text: 'Unter „Prüfen“ stehen alle Problemzeilen in einfacher Sprache, zum Beispiel „Zeile 14: Das Ende liegt vor dem Beginn“, jeweils mit einem Vorschlag.' },
        { name: 'Als Google-CSV herunterladen', text: 'Die Datei hat dann englische Spaltennamen, Komma als Trennzeichen und das Datumsformat aus Googles Beispiel (05/30/2020, 10:00 AM).' },
        { name: 'Am Computer importieren', text: 'Google Kalender → Einstellungen → Importieren & Exportieren → Datei auswählen → Importieren.' }
      ],
      sections: [
        { h2: 'Die häufigsten Ursachen', html: '<div class="table-wrap"><table><thead><tr><th>Ursache</th><th>Woran du es erkennst</th><th>Lösung</th></tr></thead><tbody>' +
          '<tr><td>Semikolon statt Komma</td><td>Deutsche Excel-Exporte trennen Spalten oft mit Semikolon</td><td>In Komma-CSV umwandeln</td></tr>' +
          '<tr><td>Deutsche Spaltennamen</td><td>„Datum“, „Betreff“, „Beginn“ statt „Start Date“, „Subject“, „Start Time“</td><td>Spalten zuordnen</td></tr>' +
          '<tr><td>Datumsformat</td><td>TT.MM.JJJJ statt dem Format aus Googles Beispiel (MM/TT/JJJJ)</td><td>Umwandeln, bei Mehrdeutigkeit nachfragen</td></tr>' +
          '<tr><td>Datei größer als 1 MB</td><td>„Google Calendar is temporarily unavailable“</td><td>{tooLarge|Datei verkleinern oder teilen}</td></tr>' +
          '<tr><td>Umlaute kaputt</td><td>„MÃ¼ller“ statt „Müller“</td><td>Zeichensatz richtig erkennen und als UTF-8 speichern</td></tr>' +
          '</tbody></table></div>' },
        { h2: 'Was die Fehlermeldungen von Google bedeuten', html: '<ul><li><strong>„Processed zero events“:</strong> Laut Google oft, weil zweimal auf „Importieren“ geklickt wurde. Der erste Klick hat funktioniert, schau in den Kalender.</li><li><strong>„Processed x of y events“:</strong> Google konnte einige Termine nicht lesen. Google empfiehlt, die Datei erneut zu exportieren und das Format zu prüfen.</li><li><strong>„The connection to the server was reset“:</strong> meist ein Formatfehler in der Datei.</li><li><strong>„Google Calendar is temporarily unavailable“:</strong> meist ist die Datei größer als 1 MB.</li></ul>' },
        { h2: 'So muss eine Google-CSV aussehen', html: '<p>Die erste Zeile enthält die Spaltennamen auf Englisch. Pflicht sind nur <code>Subject</code> und <code>Start Date</code>; optional sind <code>Start Time</code>, <code>End Date</code>, <code>End Time</code>, <code>All Day Event</code>, <code>Description</code>, <code>Location</code> und <code>Private</code>. Enthält ein Wert ein Komma, steht er in Anführungszeichen. Eine fertige Datei zum Ausfüllen gibt es unter {csvTemplate|CSV-Vorlage für Google Kalender}.</p>' }
      ],
      faq: [
        PHONE_FAQ_DE,
        { q: 'Warum kann ich keinen Kalender in Google Kalender importieren?', a: 'Die häufigsten Gründe: Die Datei ist größer als 1 MB, die CSV nutzt Semikolon statt Komma, die Spaltennamen sind nicht englisch, oder du versuchst es am Handy, obwohl der Import nur am Computer geht. Eine ZIP-Datei musst du erst entpacken.' },
        { q: 'Muss die CSV-Datei englische Spaltennamen haben?', a: 'Ja. Google verlangt englische Spaltennamen. Pflicht sind nur „Subject“ und „Start Date“.' },
        { q: 'Warum werden meine Serientermine zu Einzelterminen?', a: 'Aus einer CSV-Datei legt Google Serien als einzelne Termine an. Echte Wiederholungen gehen nur mit einer ICS-Datei.' }
      ],
      cta: 'CSV jetzt ins Google-Format umwandeln'
    },
    en: {
      title: 'Can’t Import CSV to Google Calendar? Fix It Step by Step',
      description: 'Semicolons, non-English headers, wrong date format or an error message? Find out why your CSV import fails and fix it in minutes.',
      h1: 'Can’t import CSV to Google Calendar? Here are the fixes',
      crumb: 'Import fails',
      teaser: 'Separators, column names, date formats, error messages',
      answer: '<strong>An import usually fails for one of four reasons:</strong> the file uses semicolons instead of commas, the column names aren’t in English, the date format is wrong, or the file is larger than 1 MB. Google Calendar requires commas as separators and English column names; only “Subject” and “Start Date” are mandatory.',
      stepsTitle: 'Step by step to an importable CSV file',
      steps: [
        { name: 'Drop the file into the tool', text: 'The tool detects the separator (including semicolons), the character set (including Windows/Excel), German and English column names and common date formats by itself.' },
        { name: 'Confirm the date format', text: 'If a date like 03/04/2025 is ambiguous, the tool asks once per column instead of guessing.' },
        { name: 'Check for errors', text: 'Under “Check” you see every problem row in plain language, e.g. “Row 14: The end is before the start”, each with a suggested fix.' },
        { name: 'Download as Google CSV', text: 'The file then has English column names, commas as separators and the date format from Google’s example (05/30/2020, 10:00 AM).' },
        { name: 'Import on a computer', text: 'Google Calendar → Settings → Import & export → Select file from your computer → Import.' }
      ],
      sections: [
        { h2: 'The most common causes', html: '<div class="table-wrap"><table><thead><tr><th>Cause</th><th>How to spot it</th><th>Fix</th></tr></thead><tbody>' +
          '<tr><td>Semicolons instead of commas</td><td>European Excel exports often separate columns with semicolons</td><td>Convert to a comma CSV</td></tr>' +
          '<tr><td>Non-English column names</td><td>“Datum”, “Betreff” instead of “Start Date”, “Subject”</td><td>Map the columns</td></tr>' +
          '<tr><td>Date format</td><td>DD.MM.YYYY instead of the format in Google’s example (MM/DD/YYYY)</td><td>Convert; ask when ambiguous</td></tr>' +
          '<tr><td>File larger than 1 MB</td><td>“Google Calendar is temporarily unavailable”</td><td>{tooLarge|Shrink or split the file}</td></tr>' +
          '<tr><td>Broken special characters</td><td>“MÃ¼ller” instead of “Müller”</td><td>Detect the character set and save as UTF-8</td></tr>' +
          '</tbody></table></div>' },
        { h2: 'Google’s error messages and what they mean', html: '<ul><li><strong>“Processed zero events”:</strong> according to Google often because Import was clicked twice. The first click worked, so check your calendar.</li><li><strong>“Processed x of y events”:</strong> Google couldn’t read some events. Google recommends exporting the file again and checking its format.</li><li><strong>“The connection to the server was reset”:</strong> usually a formatting error in the file.</li><li><strong>“Google Calendar is temporarily unavailable”:</strong> usually the file is larger than 1 MB.</li></ul>' },
        { h2: 'What a Google CSV must look like', html: '<p>The first row contains the column names in English. Only <code>Subject</code> and <code>Start Date</code> are required; <code>Start Time</code>, <code>End Date</code>, <code>End Time</code>, <code>All Day Event</code>, <code>Description</code>, <code>Location</code> and <code>Private</code> are optional. If a value contains a comma, it is wrapped in quotation marks. You can download a ready-made file under {csvTemplate|CSV template for Google Calendar}.</p>' }
      ],
      faq: [
        PHONE_FAQ_EN,
        { q: 'Why can’t I import a calendar into Google Calendar?', a: 'The most common reasons: the file is larger than 1 MB, the CSV uses semicolons instead of commas, the column names aren’t in English, or you’re trying on a phone (import only works on a computer). A ZIP file has to be unzipped first.' },
        { q: 'Does the CSV need English column names?', a: 'Yes. Google requires English column names. Only “Subject” and “Start Date” are mandatory.' },
        { q: 'Why do my recurring events become single events?', a: 'From a CSV file, Google creates recurring events as a series of one-time events. Real recurrence only works with an ICS file.' }
      ],
      cta: 'Convert your CSV to Google’s format now'
    }
  },

  // ------------------------------------------------------------------ Aufteilen (Workspace)
  split: {
    type: 'howto',
    published: '2026-10-08',
    updated: '2026-11-25',
    figures: [{ name: 'editor', de: 'Erkannte Kürzel: Links unter den Kalendern stehen die Kürzel, die das Werkzeug am Titelanfang gefunden hat, etwa RÖ, BB, NK (Beispieldaten).', en: 'Detected initials: below the calendars on the left are the initials the tool found at the start of titles, e.g. RÖ, BB, NK (example data).' }, { name: 'split', de: 'Ein Klick auf „Aufteilen“ macht aus jedem Kürzel einen eigenen Kalender mit Namen, Farbe und Anzahl der Termine.', en: 'One click on “Split” turns each set of initials into its own calendar with a name, a colour and its event count.' }, { name: 'month', de: 'Das Ergebnis: Jeder neue Kalender hat seine Farbe und kann einzeln exportiert und in Google importiert werden.', en: 'The result: every new calendar has its own colour and can be exported and imported into Google separately.' }],
    tested: { de: '<p>Automatischer Test mit einem erfundenen Praxiskalender: Das Werkzeug erkennt die Mitarbeiter-Kürzel am Titelanfang, verteilt die Termine nach Regeln auf Ziel-Kalender und erzeugt je Kalender gültige Dateien, ohne dass ein Termin verloren geht. Ein Browser-Test spielt dasselbe in der Oberfläche durch: aufteilen, Teile unter 950 KB herunterladen.</p>', en: '<p>Automated test with an invented practice calendar: the tool detects staff initials at the start of titles, distributes events to target calendars by rule and writes valid files per calendar without losing an event. A browser test runs the same steps in the interface: split, download parts under 950 KB.</p>', files: ['tests/unit/ics.test.ts', 'tests/e2e/tool.spec.ts'] },
    sources: ['import', 'create', 'limits', 'problems'],
    related: ['tooLarge', 'importParts', 'ics', 'undo'],
    de: {
      title: 'Google Kalender aufteilen: ein Kalender pro Person',
      description: 'Einen großen Google Kalender auf mehrere Kalender oder Konten aufteilen, z. B. beim Umzug auf Workspace. Nach Kürzel, Stichwort oder Jahr.',
      h1: 'Google Kalender aufteilen, etwa in einen Kalender pro Mitarbeiter',
      crumb: 'Kalender aufteilen',
      teaser: 'Gemeinsamen Kalender auf Personen oder Konten verteilen',
      answer: '<strong>Einen Google Kalender teilst du auf, indem du ihn als ICS exportierst, die Termine nach Personen, Stichwörtern oder Zeiträumen auf mehrere Dateien verteilst und jede Datei in den passenden Kalender oder das passende Konto importierst.</strong> Das Werkzeug erkennt dabei selbst, wonach sich aufteilen lässt (etwa Mitarbeiter-Kürzel im Titel), und hält jede Datei unter Googles Grenze von 1 MB.',
      stepsTitle: 'Schritt für Schritt: gemeinsamen Kalender auf Personen verteilen',
      steps: [
        { name: 'Kalender exportieren', text: 'In Google Kalender am Computer: Einstellungen → Importieren & Exportieren → Exportieren. Du erhältst eine ZIP-Datei mit einer ICS-Datei pro Kalender.' },
        { name: 'ZIP ins Werkzeug ziehen', text: 'Das Werkzeug zeigt, wie viele Kalender in der Datei sind, und für jeden Termine, Zeitraum, Größe und Auffälligkeiten.' },
        { name: 'Aufteilung wählen', text: 'Links zeigt das Werkzeug, was es gefunden hat, zum Beispiel 12 Kürzel im Titel. Ein Klick auf „Aufteilen“ öffnet die Liste: Kürzel an- oder abwählen, jedem einen Namen geben (etwa „Dr. Muster“) und die Kalender anlegen.' },
        { name: 'Prüfen', text: 'Links steht jetzt jeder neue Kalender mit Farbe und Zahl der Termine. Termine mit zwei Kürzeln landen in beiden Kalendern, Termine ohne Kürzel im Kalender „Sonstige“. Einzelne Termine hängst du per Klick in einen anderen Kalender um.' },
        { name: 'Herunterladen und verteilen', text: 'Unter „Exportieren & konvertieren“ entsteht pro Kalender eine eigene Datei (bei Bedarf in Teilen). Jede Person meldet sich am Computer mit ihrem eigenen Konto an, legt einen neuen Kalender an und importiert ihre Datei.' }
      ],
      sections: [
        { h2: 'Typischer Fall: vom gemeinsamen Kalender zu eigenen Workspace-Konten', html: '<p>Viele Praxen, Vereine und kleine Firmen haben jahrelang in <em>einem</em> Google Kalender geplant. Wer zuständig ist, steht als Kürzel oder Name im Titel. Mit Google Workspace bekommt jede Person ein eigenes Konto. Dann muss der alte Kalender auf die Personen verteilt werden.</p><p>Das Werkzeug sucht in deinem Export automatisch nach Merkmalen, die sich zum Aufteilen eignen: Kürzel aus Großbuchstaben am Titelanfang, wiederkehrende Terminarten, Kategorien und Organisatoren. Es zeigt auch, wie viele Termine gleichzeitig stattfinden. Viele parallele Termine sprechen dafür, dass mehrere Personen im selben Kalender planen.</p>' },
        { h2: 'Praxisbeispiel: 17 Kürzel in einem gemeinsamen Kalender', html: '<p>Im echten Google-Export einer Tierarztpraxis (rund 27.000 Termine, ausgewertet nur lokal) fand der ICS Editor 17 Kürzel aus Großbuchstaben, die zusammen 39 % der Termine abdecken. Ein Klick auf „Aufteilen“ ergab 18 Ziel-Kalender: einen pro Kürzel und einen für den Rest. Rund 4.000 Termine trugen zwei Kürzel und landeten auf Wunsch in beiden Kalendern. Ob ein Kürzel wirklich eine Person ist, entscheidest du: Das Werkzeug zeigt dir für jedes Kürzel Anzahl und Zeitraum. Eigener Test, Oktober 2026.</p>' },
        { h2: 'Wonach du aufteilen kannst', html: '<div class="table-wrap"><table><thead><tr><th>Merkmal</th><th>Beispiel</th><th>Gut für</th></tr></thead><tbody><tr><td>Kalender in der Datei</td><td>ZIP-Export mit mehreren ICS-Dateien</td><td>Unterkalender einzeln weitergeben</td></tr><tr><td>Kürzel oder Name im Titel</td><td>„T. AK Kontrolle“, „Dr. Muster – Impfung“</td><td>ein Kalender pro Mitarbeiter</td></tr><tr><td>Titelanfang</td><td>„Online …“, „OP …“</td><td>Terminarten trennen</td></tr><tr><td>Kategorie oder Organisator</td><td>Kategorie „Schulung“</td><td>Exporte aus Outlook und anderen Programmen</td></tr><tr><td>Jahr</td><td>2024, 2025, 2026</td><td>Archiv und aktuellen Kalender trennen</td></tr></tbody></table></div>' },
        { h2: 'Worauf du achten solltest', html: '<ul><li><strong>Gäste und Konferenzdaten</strong> übernimmt Google beim Import nicht. Einladungen müssen gegebenenfalls neu verschickt werden.</li><li><strong>Nicht zu viele Kalender auf einmal:</strong> Für Workspace-Konten nennt Google eine Einschränkung, wenn in kurzer Zeit mehr als 60 Kalender angelegt werden.</li><li><strong>Erst in einen neuen Kalender importieren:</strong> So lässt sich ein missglückter Import mit einem Klick löschen (siehe {undo|Import rückgängig machen}).</li><li><strong>Datenschutz:</strong> Stehen Patienten- oder Kundendaten in den Terminen, kannst du Telefonnummern und E-Mail-Adressen vorher ausblenden.</li></ul>' }
      ],
      faq: [
        { q: 'Kann ich einen Google Kalender auf ein anderes Konto übertragen?', a: 'Ja: als ICS exportieren und im anderen Konto am Computer importieren. Gäste und Konferenzdaten übernimmt Google dabei nicht. Ist die Datei größer als 1 MB, teilt das Werkzeug sie auf.' },
        { q: 'Was passiert mit Terminen, bei denen zwei Personen eingetragen sind?', a: 'Du entscheidest: Entweder landen sie in jedem passenden Kalender oder nur im ersten. Das Werkzeug zeigt, wie viele Termine betroffen sind.' },
        { q: 'Bleiben Serientermine beim Aufteilen erhalten?', a: 'Ja. Eine Serie bleibt mit ihren geänderten Einzelterminen in derselben Datei und wird als echte Serie importiert.' }
      ],
      cta: 'Kalender jetzt analysieren und aufteilen'
    },
    en: {
      title: 'Split Google Calendar: One Calendar per Person',
      description: 'Split a large Google Calendar into several calendars or accounts, e.g. when moving to Workspace. By initials, keyword or year, without uploads.',
      h1: 'Split a Google Calendar, for example one calendar per employee',
      crumb: 'Split a calendar',
      teaser: 'Distribute a shared calendar across people or accounts',
      answer: '<strong>You split a Google Calendar by exporting it as ICS, distributing the events across several files by person, keyword or date range, and importing each file into the right calendar or account.</strong> The tool detects what the calendar can be split by (such as staff initials in event titles) and keeps every file under Google’s 1 MB limit.',
      stepsTitle: 'Step by step: distribute a shared calendar across people',
      steps: [
        { name: 'Export the calendar', text: 'In Google Calendar on a computer: Settings → Import & export → Export. You get a ZIP file with one ICS file per calendar.' },
        { name: 'Drop the ZIP into the tool', text: 'The tool shows how many calendars are in the file and, for each, the events, date range, size and anything unusual.' },
        { name: 'Choose how to split', text: 'On the left the tool shows what it found, for example 12 sets of initials in titles. Clicking “Split” opens the list: tick or untick initials, give each a name (e.g. “Dr Example”) and create the calendars.' },
        { name: 'Review', text: 'Each new calendar now appears on the left with its colour and event count. Events with two sets of initials go into both calendars, events without initials into “Other”. You can move single events to another calendar with a click.' },
        { name: 'Download and hand out', text: 'Under “Export & convert” you get one file per calendar (in parts if needed). Each person signs in with their own account on a computer, creates a new calendar and imports their file.' }
      ],
      sections: [
        { h2: 'Typical case: from a shared calendar to individual Workspace accounts', html: '<p>Many practices, clubs and small businesses have planned in <em>one</em> Google Calendar for years, with the person responsible written as initials or a name in the title. With Google Workspace, everyone gets their own account. The old calendar then has to be distributed across those people.</p><p>The tool automatically searches your export for features suitable for splitting: initials in capital letters at the start of titles, recurring event types, categories and organizers. It also shows how many events take place at the same time. Many parallel events suggest that several people plan in the same calendar.</p>' },
        { h2: 'Real-world example: 17 sets of initials in one shared calendar', html: '<p>In the real Google export of a veterinary practice (about 27,000 events, analysed locally only), the ICS Editor found 17 sets of capital-letter initials covering 39% of the events together. One click on “Split” produced 18 target calendars: one per set of initials plus one for the rest. About 4,000 events carried two sets of initials and could go into both calendars. Whether a set of initials really is a person is your call; the tool shows the count and date range for each. Own test, October 2026.</p>' },
        { h2: 'What you can split by', html: '<div class="table-wrap"><table><thead><tr><th>Feature</th><th>Example</th><th>Good for</th></tr></thead><tbody><tr><td>Calendars in the file</td><td>ZIP export with several ICS files</td><td>handing out sub-calendars</td></tr><tr><td>Initials or name in the title</td><td>“T. AK check-up”, “Dr Example – vaccination”</td><td>one calendar per employee</td></tr><tr><td>Start of the title</td><td>“Online …”, “Surgery …”</td><td>separating event types</td></tr><tr><td>Category or organizer</td><td>category “Training”</td><td>exports from Outlook and other apps</td></tr><tr><td>Year</td><td>2024, 2025, 2026</td><td>separating archive and current calendar</td></tr></tbody></table></div>' },
        { h2: 'What to watch out for', html: '<ul><li><strong>Guests and conference data</strong> aren’t imported by Google, so invitations may need to be sent again.</li><li><strong>Not too many calendars at once:</strong> for Workspace accounts, Google mentions a restriction if more than 60 calendars are created in a short period.</li><li><strong>Import into a new calendar first:</strong> that way a failed import can be deleted in one go (see {undo|undo an import}).</li><li><strong>Privacy:</strong> if events contain patient or customer data, you can hide phone numbers and email addresses beforehand.</li></ul>' }
      ],
      faq: [
        { q: 'How do I migrate a Google Calendar to Google Workspace?', a: 'Export it as ICS and import it on a computer in the other account. Google doesn’t transfer guests and conference data. If the file is larger than 1 MB, the tool splits it.' },
        { q: 'What happens to events that list two people?', a: 'You decide: they either go into every matching calendar or only into the first. The tool shows how many events are affected.' },
        { q: 'Do recurring events survive the split?', a: 'Yes. A series stays in the same file together with its changed occurrences and is imported as a real series.' }
      ],
      cta: 'Analyse and split your calendar now'
    }
  },

  // ------------------------------------------------------------------ Excel / Geburtstage
  excel: {
    type: 'howto',
    published: '2026-10-08',
    updated: '2026-11-25',
    figures: [{ name: 'birthdays', de: 'Aus einer Geburtstagsliste werden jährliche, ganztägige Termine. Die Liste zeigt sie mit Wiederholungs-Symbol (Beispieldaten).', en: 'A birthday list becomes yearly all-day events, shown with a repeat icon in the list (example data).' }, { name: 'privacy', de: 'Spalten mit Telefonnummern oder Geburtsdaten lassen sich vor dem Export weglassen oder kürzen.', en: 'Before anything reaches Google: columns with phone numbers or dates of birth can be left out or shortened.' }],
    tested: { de: '<p>Automatischer Test: Eine Excel-Datei mit echten Excel-Datumswerten (etwa 01.01.2025, 19:00 Uhr) wird mit Datum und Uhrzeit richtig gelesen. Aus der Geburtstagsvorlage mit sechs erfundenen Personen werden sechs jährliche, ganztägige Termine; wer am 29. Februar Geburtstag hat, erscheint 2026 und 2027 am 28. Februar und 2028 am 29. Februar.</p>', en: '<p>Automated test: an Excel file with real Excel date values (e.g. 01.01.2025, 7 pm) is read with the correct date and time. The birthday template with six invented people becomes six yearly all-day events; someone born on 29 February appears on 28 February in 2026 and 2027 and on 29 February in 2028.</p>', files: ['tests/unit/table.test.ts'] },
    sources: ['import', 'problems'],
    related: ['toExcel', 'csvTemplate', 'convert', 'importFails', 'ics', 'undo'],
    de: {
      title: 'Excel-Geburtstagsliste in Google Kalender importieren',
      description: 'Geburtstage aus Excel als jährliche Termine in Google Kalender: Das Werkzeug wandelt die Liste im Browser in eine ICS-Datei um, ohne Upload.',
      h1: 'Excel-Geburtstagsliste in Google Kalender importieren',
      crumb: 'Excel & Geburtstage',
      teaser: 'Geburtstage jedes Jahr automatisch im Kalender',
      answer: '<strong>Eine Geburtstagsliste aus Excel bringst du in Google Kalender, indem du sie in eine ICS-Datei mit jährlicher Wiederholung umwandelst und diese am Computer importierst.</strong> Als CSV geht das nicht gut: Aus einer CSV-Datei legt Google Serien als lauter Einzeltermine an. Das Werkzeug erkennt Name und Geburtstag selbst und erzeugt ganztägige Termine, die sich jedes Jahr wiederholen.',
      stepsTitle: 'Schritt für Schritt: Geburtstage aus Excel',
      steps: [
        { name: 'Liste vorbereiten', text: 'Eine Spalte mit dem Namen, eine mit dem Geburtsdatum genügt. Eine fertige Vorlage gibt es im Werkzeug.' },
        { name: 'Excel-Datei ins Werkzeug ziehen', text: 'Das Werkzeug erkennt Excel-Datumswerte, TT.MM.JJJJ und andere Formate. Bei mehrdeutigen Daten fragt es nach.' },
        { name: 'Geburtstagsmodus prüfen', text: 'Erkannte Geburtstagslisten werden automatisch als jährliche, ganztägige Termine angelegt, wahlweise mit Geburtsjahr im Titel.' },
        { name: 'ICS herunterladen', text: 'Eine Liste mit Geburtstagen bleibt fast immer weit unter 1 MB und passt in eine Datei.' },
        { name: 'Am Computer importieren', text: 'Neuen Kalender „Geburtstage“ anlegen, dann Einstellungen → Importieren & Exportieren → Datei auswählen → Importieren.' }
      ],
      sections: [
        { h2: 'Warum ICS und nicht CSV?', html: '<p>Laut Google werden Serientermine aus einer CSV-Datei zu einer Reihe einzelner Termine. Eine ICS-Datei dagegen kann eine echte Regel enthalten: „jedes Jahr am 12. März“. Deshalb erzeugt das Werkzeug für Geburtstage immer eine ICS-Datei. Mehr dazu: {convert|CSV in ICS umwandeln}.</p>' },
        { h2: 'Und wer am 29. Februar Geburtstag hat?', html: '<p>Für den 29. Februar legt das Werkzeug eine Regel an, die in Jahren ohne 29. Februar auf den 28. Februar fällt. So fehlt der Geburtstag in keinem Jahr.</p>' },
        { h2: 'Von der Excel-Liste zum Kalendertermin', html: '<div class="table-wrap"><table><thead><tr><th>In Excel</th><th>Im Kalender</th></tr></thead><tbody><tr><td>Name: Erika Mustermann · Geburtstag: 12.03.1948</td><td>„Geburtstag: Erika Mustermann (geb. 1948)“, ganztägig, jedes Jahr am 12. März</td></tr><tr><td>Geburtstag als Excel-Datum oder als Text wie 12.3.1948</td><td>beides wird erkannt</td></tr><tr><td>Geburtstag am 29.02.</td><td>in Nicht-Schaltjahren am 28. Februar</td></tr><tr><td>weitere Spalten wie Telefon</td><td>Beschreibung oder weglassen</td></tr></tbody></table></div><p>Eine passende Vorlage gibt es im Werkzeug unter „Vorlagen“ → „Geburtstagsliste (Excel)“. Trag deine Namen ein, speichere die Datei und zieh sie in den {tool|ICS Editor}.</p>' },
        { h2: 'Andere Excel-Listen', html: '<p>Vereinstermine, Dienstpläne oder Schulungen aus Excel funktionieren genauso: Das Werkzeug ordnet die Spalten zu (Titel, Datum, Uhrzeit, Ort) und erzeugt wahlweise eine Google-CSV oder eine ICS-Datei. Telefonnummern oder Adressen in der Liste erkennt es und bietet an, sie wegzulassen.</p>' }
      ],
      faq: [
        { q: 'Muss ich meine Excel-Datei vorher als CSV speichern?', a: 'Nein. Das Werkzeug liest XLSX-Dateien direkt im Browser, ohne Upload.' },
        { q: 'Kann ich das Alter im Termin anzeigen?', a: 'Ein mitlaufendes Alter kann eine jährliche Wiederholung nicht abbilden. Das Werkzeug schreibt stattdessen das Geburtsjahr in den Titel, z. B. „Geburtstag: Erika Huber (geb. 1948)“.' },
        { q: 'Werden die Geburtstage als ganztägige Termine angelegt?', a: 'Ja, ganztägig und als „frei“ markiert, damit sie deinen Kalender nicht blockieren.' }
      ],
      cta: 'Geburtstagsliste jetzt umwandeln'
    },
    en: {
      title: 'Excel to Google Calendar: Import Lists & Birthdays',
      description: 'Turn Excel lists, including birthdays, into Google Calendar events. Yearly birthdays via ICS, event lists via CSV. Runs in your browser, no upload.',
      h1: 'Excel to Google Calendar: import event lists and birthdays',
      crumb: 'Excel & birthdays',
      teaser: 'Birthdays every year, automatically',
      answer: '<strong>To get an Excel list into Google Calendar, convert it into a Google CSV (or, for birthdays, an ICS file with yearly recurrence), then import it on a computer.</strong> Birthdays don’t work well as CSV: from a CSV file, Google creates recurring events as a series of single events. The tool detects name and birthday columns and creates all-day events that repeat every year.',
      stepsTitle: 'Step by step: from Excel to Google Calendar',
      steps: [
        { name: 'Prepare the list', text: 'For birthdays, one column with the name and one with the date of birth is enough. A ready-made template is available in the tool.' },
        { name: 'Drop the Excel file into the tool', text: 'The tool understands Excel date values, DD.MM.YYYY and other formats. If dates are ambiguous, it asks.' },
        { name: 'Check the birthday mode', text: 'Detected birthday lists are created as yearly all-day events, optionally with the birth year in the title.' },
        { name: 'Download', text: 'A birthday list almost always stays far below 1 MB and fits into one file.' },
        { name: 'Import on a computer', text: 'Create a new calendar “Birthdays”, then Settings → Import & export → Select file from your computer → Import.' }
      ],
      sections: [
        { h2: 'Why ICS and not CSV for birthdays?', html: '<p>According to Google, recurring events from a CSV file turn into a series of one-time events. An ICS file, by contrast, can contain a real rule: “every year on 12 March”. That’s why the tool always creates an ICS file for birthdays. More: {convert|CSV to ICS converter}.</p>' },
        { h2: 'What about birthdays on 29 February?', html: '<p>For 29 February the tool creates a rule that falls on 28 February in years without a 29 February, so the birthday is never missing.</p>' },
        { h2: 'What the list looks like and what it becomes', html: '<div class="table-wrap"><table><thead><tr><th>In Excel</th><th>In the calendar</th></tr></thead><tbody><tr><td>Name: Erika Mustermann · Birthday: 12.03.1948</td><td>“Birthday: Erika Mustermann (born 1948)”, all-day, every year on 12 March</td></tr><tr><td>Birthday as an Excel date or as text like 12.3.1948</td><td>both are recognised</td></tr><tr><td>Birthday on 29 February</td><td>on 28 February in non-leap years</td></tr><tr><td>Other columns such as phone</td><td>description, or leave out</td></tr></tbody></table></div><p>A matching template is in the tool under “Templates” → “Birthday list (Excel)”. Enter your names, save the file and drop it into the {tool|ICS Editor}.</p>' },
        { h2: 'Other Excel lists', html: '<p>Club events, rosters or training schedules from Excel work the same way: the tool maps the columns (title, date, time, location) and creates either a Google CSV or an ICS file. It detects phone numbers or addresses in the list and offers to leave them out.</p>' }
      ],
      faq: [
        { q: 'Do I need to save my Excel file as CSV first?', a: 'No. The tool reads XLSX files directly in your browser, without uploading.' },
        { q: 'Can the event show the person’s age?', a: 'A yearly recurring event can’t carry a changing age. Instead, the tool puts the birth year in the title, e.g. “Birthday: Erika Huber (born 1948)”.' },
        { q: 'Are birthdays created as all-day events?', a: 'Yes. They are all-day and marked as “free”, so they don’t block your calendar.' }
      ],
      cta: 'Convert your Excel list now'
    }
  },

  // ------------------------------------------------------------------ ICS
  ics: {
    type: 'howto',
    published: '2026-10-08',
    updated: '2026-11-25',
    figures: [{ name: 'editor', de: 'Vor dem Import ansehen: Kalender, Termine und das Bearbeitungsfeld für den gewählten Termin (Beispieldaten).', en: 'Look before importing: calendars, events and the editor for the selected event (example data).' }, { name: 'range', de: 'Größe prüfen: Das Exportfenster zeigt, ob alles in eine Datei unter 1 MB passt oder in wie viele Teile geteilt wird.', en: 'Check the size: the export window shows whether everything fits into one file under 1 MB or how many parts it needs.' }],
    tested: { de: '<p>Automatischer Test mit einem erfundenen Kalender von über 3 MB und mehr als 20.000 Terminen: Das Werkzeug liest ihn vollständig, mit Zeitzone. Jede Datei, die es schreibt, wird mit einem unabhängigen iCalendar-Leser (ical.js) geprüft; keine Zeile ist länger als 75 Byte, wie RFC 5545 es verlangt. Ein Browser-Test öffnet mehrere ICS-Dateien auf einmal und prüft, dass jede ein eigener Kalender wird.</p>', en: '<p>Automated test with an invented calendar of over 3 MB and more than 20,000 events: the tool reads it completely, including the time zone. Every file it writes is checked with an independent iCalendar reader (ical.js); no line is longer than 75 bytes, as RFC 5545 requires. A browser test opens several ICS files at once and checks that each becomes its own calendar.</p>', files: ['tests/unit/ics.test.ts', 'tests/e2e/tool.spec.ts'] },
    sources: ['import', 'problems'],
    related: ['thunderbird', 'phone', 'create', 'outlook', 'tooLarge', 'split', 'convert'],
    de: {
      title: 'ICS-Datei in Google Kalender importieren: so geht’s',
      description: 'ICS-Datei in Google Kalender importieren: am Computer über Einstellungen → Importieren. Was bei Fehlern, ZIP-Dateien und Dateien über 1 MB hilft.',
      h1: 'ICS-Datei in Google Kalender importieren',
      crumb: 'ICS importieren',
      teaser: 'Schritt für Schritt, mit Lösungen für Fehler',
      answer: '<strong>Eine ICS-Datei importierst du in Google Kalender am Computer über Einstellungen → Importieren & Exportieren → Datei auswählen → Importieren.</strong> Die Datei darf höchstens 1 MB groß sein; eine ZIP-Datei musst du vorher entpacken und jede ICS-Datei einzeln importieren.',
      stepsTitle: 'Schritt für Schritt: ICS-Datei importieren',
      steps: [
        { name: 'Neuen Kalender anlegen', text: 'Lege für den Import einen eigenen Kalender an. Gefällt dir das Ergebnis nicht, löschst du nur diesen Kalender.' },
        { name: 'Einstellungen öffnen', text: 'Google Kalender am Computer öffnen, oben rechts auf das Zahnrad und dann auf „Einstellungen“ klicken.' },
        { name: 'Importieren & Exportieren', text: 'Links „Importieren & Exportieren“ wählen und „Datei auswählen“ klicken.' },
        { name: 'Ziel-Kalender wählen', text: 'Die ICS-Datei auswählen und als Ziel den neuen Kalender einstellen.' },
        { name: 'Einmal auf „Importieren“ klicken', text: 'Ein zweiter Klick führt zur Meldung „Processed zero events“. Die Termine sind dann meist schon da.' }
      ],
      sections: [
        { h2: 'Wenn der Import nicht klappt', html: '<div class="table-wrap"><table><thead><tr><th>Problem</th><th>Lösung</th></tr></thead><tbody><tr><td>Datei größer als 1 MB</td><td>{tooLarge|Datei verkleinern oder teilen}</td></tr><tr><td>ZIP-Datei aus dem Google-Export</td><td>entpacken und jede ICS-Datei einzeln importieren oder das ZIP ins {tool|Werkzeug} ziehen</td></tr><tr><td>„Processed x of y events“</td><td>Einige Termine sind nicht lesbar; die Datei neu exportieren oder im Werkzeug prüfen</td></tr><tr><td>Termine zur falschen Uhrzeit</td><td>Zeitzone in Google Kalender und im Quellprogramm prüfen</td></tr><tr><td>Gäste fehlen</td><td>Gäste und Konferenzdaten übernimmt Google beim Import nicht</td></tr></tbody></table></div>' },
        { h2: 'Wie eine gültige ICS-Datei aufgebaut ist', html: '<p>Laut Google beginnt eine ICS-Datei mit <code>BEGIN:VCALENDAR</code>, gefolgt von <code>VERSION:2.0</code> und <code>PRODID</code>, und endet mit <code>END:VCALENDAR</code>. Jeder Termin steht zwischen <code>BEGIN:VEVENT</code> und <code>END:VEVENT</code>. Das Werkzeug prüft und schreibt Dateien nach dem iCalendar-Standard RFC 5545. Was die einzelnen Zeilen bedeuten, erklärt das {glossary|ICS-Glossar}.</p>' },
        { h2: 'ICS-Datei vorher ansehen', html: '<p>Bevor du importierst, kannst du die Datei im Werkzeug öffnen: Es zeigt Zahl der Termine, Zeitraum, Serien, Zeitzonen und ob Telefonnummern oder E-Mail-Adressen darin stehen. Enthält die Datei mehrere Personen oder Themen, kannst du sie {split|auf mehrere Kalender aufteilen}. Kommt die Datei aus Outlook, zeigt {outlook|Outlook-Kalender in Google importieren} den ganzen Weg.</p>' }
      ],
      faq: [
        { q: 'Warum kann ich keine ICS-Datei in den Google Kalender importieren?', a: 'Häufige Gründe: Die Datei ist größer als 1 MB, sie ist noch in einer ZIP-Datei verpackt, sie hat Formatfehler, oder du versuchst es am Handy. Der Import geht nur am Computer.' },
        { q: 'Werden Serientermine aus einer ICS-Datei übernommen?', a: 'Ja, aus ICS-Dateien schon. Nur aus CSV-Dateien legt Google Serien als Einzeltermine an.' },
        { q: 'Kann ich eine ICS-Datei öffnen, ohne sie zu importieren?', a: 'Ja, im Werkzeug. Es zeigt alle Kennzahlen und läuft komplett im Browser, ohne Upload.' }
      ],
      cta: 'ICS-Datei prüfen, bevor du sie importierst'
    },
    en: {
      title: 'Import ICS File to Google Calendar: Step by Step',
      description: 'Import an ICS file into Google Calendar on a computer via Settings → Import. What helps with errors, ZIP files and files over 1 MB.',
      h1: 'Import an ICS file to Google Calendar',
      crumb: 'Import ICS',
      teaser: 'Step by step, with fixes for errors',
      answer: '<strong>To import an ICS file into Google Calendar, open it on a computer and go to Settings → Import & export → Select file from your computer → Import.</strong> The file can be at most 1 MB; a ZIP file must be unzipped first, and each ICS file imported separately.',
      stepsTitle: 'Step by step: import an ICS file',
      steps: [
        { name: 'Create a new calendar', text: 'Create a separate calendar for the import. If you don’t like the result, simply delete that calendar.' },
        { name: 'Open Settings', text: 'Open Google Calendar on a computer, click the gear icon at the top right, then “Settings”.' },
        { name: 'Import & export', text: 'Choose “Import & export” on the left and click “Select file from your computer”.' },
        { name: 'Choose the destination calendar', text: 'Select the ICS file and set the new calendar as the destination.' },
        { name: 'Click “Import” once', text: 'A second click leads to “Processed zero events”. By then the events are usually already there.' }
      ],
      sections: [
        { h2: 'If the import doesn’t work', html: '<div class="table-wrap"><table><thead><tr><th>Problem</th><th>Fix</th></tr></thead><tbody><tr><td>File larger than 1 MB</td><td>{tooLarge|Shrink or split the file}</td></tr><tr><td>ZIP file from Google’s export</td><td>Unzip it and import each ICS file separately, or drop the ZIP into the {tool|tool}</td></tr><tr><td>“Processed x of y events”</td><td>Some events can’t be read; export again or check the file in the tool</td></tr><tr><td>Events at the wrong time</td><td>Check the time zone in Google Calendar and in the source app</td></tr><tr><td>Guests are missing</td><td>Google doesn’t import guests and conference data</td></tr></tbody></table></div>' },
        { h2: 'What a valid ICS file looks like', html: '<p>According to Google, an ICS file starts with <code>BEGIN:VCALENDAR</code>, followed by <code>VERSION:2.0</code> and <code>PRODID</code>, and ends with <code>END:VCALENDAR</code>. Each event sits between <code>BEGIN:VEVENT</code> and <code>END:VEVENT</code>. The tool checks and writes files according to the iCalendar standard RFC 5545. What each line means is explained in the {glossary|ICS glossary}.</p>' },
        { h2: 'Look inside an ICS file first', html: '<p>Before importing, you can open the file in the tool: it shows the number of events, date range, recurring events, time zones and whether it contains phone numbers or email addresses. If it covers several people or topics, you can {split|split it into several calendars}. If the file comes from Outlook, {outlook|import an Outlook calendar into Google} covers the whole route.</p>' }
      ],
      faq: [
        { q: 'Why can’t I import an ICS file into Google Calendar?', a: 'Common reasons: the file is larger than 1 MB, it’s still packed in a ZIP file, it has formatting errors, or you’re trying on a phone. Import only works on a computer.' },
        { q: 'Are recurring events from an ICS file kept?', a: 'Yes, from ICS files they are. Only from CSV files does Google create recurring events as single events.' },
        { q: 'Can I open an ICS file without importing it?', a: 'Yes, in the tool. It shows the most important figures and runs entirely in your browser, without uploading.' }
      ],
      cta: 'Check your ICS file before importing'
    }
  },

  // ------------------------------------------------------------------ In Teilen importieren
  importParts: {
    type: 'howto',
    published: '2026-10-14',
    updated: '2026-11-25',
    figures: [{ name: 'parts', de: 'Nur der Kalender „Anna (A)“ angehakt und „Höchstens 999 Termine pro Datei“: Der ICS Editor teilt in vier Dateien und zeigt je Teil Zeitraum und Zahl der Termine (Beispieldaten).', en: 'Only the calendar “Anna (A)” ticked and “At most 999 events per file”: the ICS Editor splits into four files and lists each part’s date range and event count (example data).' }, { name: 'export', de: 'Die Dateinamen enthalten den Zeitraum. So hakst du beim Import der Reihe nach ab, welcher Teil schon in Google ist.', en: 'The file names include the date range, so you can tick off one by one which part is already in Google.' }],
    tested: { de: '<p>Automatischer Test: Mit „Höchstens 999 Termine pro Datei“ enthält jeder Teil höchstens 999 Termine und bleibt unter 1 MB; zusammen sind es wieder alle Termine. Von Hand geprüft am 14. Oktober 2026: Ein so erzeugter Teil wurde in Google Kalender importiert, Google meldete „999 von 999 Terminen importiert“.</p>', en: '<p>Automated test: with “At most 999 events per file”, every part contains at most 999 events and stays under 1 MB; together they add up to all events again. Checked by hand on 14 October 2026: a part created this way was imported into Google Calendar, and Google confirmed that 999 of 999 events were imported.</p>', files: ['tests/unit/ics.test.ts', 'tests/e2e/tool.spec.ts'] },
    sources: ['import', 'problems', 'create'],
    related: ['tooLarge', 'split', 'dupes', 'undo'],
    de: {
      title: 'Große Kalenderdatei in Teilen importieren (mit Praxistest)',
      description: 'Kalenderdatei zu groß für Google? So teilst du sie in Teile unter 1 MB oder mit 999 Terminen und importierst sie nacheinander. Mit Praxistest.',
      h1: 'Große Kalenderdatei in Teilen in Google Kalender importieren',
      crumb: 'In Teilen importieren',
      teaser: 'Teilen, nacheinander importieren, Meldung prüfen',
      answer: '<strong>Eine zu große Kalenderdatei importierst du in Teilen: im ICS Editor in Dateien unter 1 MB teilen (auf Wunsch zusätzlich mit höchstens 999 Terminen pro Datei) und jede Datei am Computer einzeln über Einstellungen → Importieren & Exportieren in denselben Kalender importieren.</strong> In unserem Test meldete Google danach „999 von 999 Terminen importiert“: Stimmen beide Zahlen überein, ist jeder Termin angekommen.',
      stepsTitle: 'Schritt für Schritt: in Teilen importieren',
      steps: [
        { name: 'Datei im ICS Editor öffnen', text: 'Die ICS-Datei oder den ZIP-Export von Google in den Editor ziehen. Die Datei bleibt dabei auf deinem Gerät.' },
        { name: 'Kalender auswählen', text: 'Links nur die Kalender anhaken, die du importieren willst, zum Beispiel den Kalender einer Person. Ausgeblendete Kalender kommen nicht in den Export.' },
        { name: 'Teilen und herunterladen', text: 'Auf „Exportieren & konvertieren“ klicken, den Zeitraum wählen und unter „Mehr Optionen“ bei Bedarf „Höchstens 999 Termine pro Datei“ anhaken. Dann die ZIP-Datei herunterladen und entpacken.' },
        { name: 'Ziel-Kalender anlegen', text: 'In Google Kalender am Computer einen neuen, leeren Kalender anlegen. Geht etwas schief, löschst du nur diesen Kalender.' },
        { name: 'Ersten Teil importieren', text: 'Zahnrad → Einstellungen → Importieren & Exportieren. Unter „Importieren“ die Datei „…_teil-1-von-…“ auswählen, bei „Zum Kalender hinzufügen“ den neuen Kalender wählen und einmal auf „Importieren“ klicken.' },
        { name: 'Meldung prüfen', text: 'Google meldet, wie viele Termine importiert wurden, zum Beispiel „999 von 999 Terminen importiert“. Sind beide Zahlen gleich, ist der Teil vollständig.' },
        { name: 'Übrige Teile importieren', text: 'Die weiteren Dateien genauso nacheinander in denselben Kalender importieren und jedes Mal die Meldung prüfen.' }
      ],
      sections: [
        { h2: 'Praxistest: 999 von 999 Terminen', html: '<p>Wir haben das Verfahren im Oktober 2026 mit einem echten Google-Kalender-Export einer Praxis getestet (ausgewertet nur im Browser, ohne Namen). Für den Kalender einer Person haben wir im ICS Editor den Zeitraum „Ab 2025“ gewählt und „Höchstens 999 Termine pro Datei“ angehakt. Das ergab drei Dateien, die erste mit Terminen von Januar bis Oktober 2025.</p><p>Diese erste Datei haben wir in Google Kalender am Computer in den Kalender der Person importiert. Google meldete: „999 von 999 Terminen importiert.“ Die Zahl entsprach genau der Anzeige im ICS Editor vor dem Download. So lässt sich jeder Teil sofort nachzählen.</p>' },
        { h2: 'Dateinamen verstehen', html: '<p>Der ICS Editor benennt jede Datei nach Kalender, Teil und Zeitraum, zum Beispiel <code>anna-a_teil-1-von-4_2014-01-bis-2017-07.ics</code>: Kalender „Anna (A)“, Teil 1 von 4, Termine von Januar 2014 bis Juli 2017. Serientermine stehen immer vollständig in einer Datei, damit keine Wiederholung verloren geht.</p>' },
        { h2: 'Wenn die Zahlen nicht gleich sind', html: '<div class="table-wrap"><table><thead><tr><th>Meldung</th><th>Bedeutung</th><th>Was hilft</th></tr></thead><tbody><tr><td>Weniger importiert als in der Datei</td><td>Google konnte einige Termine nicht lesen.</td><td>Datei im {tool|ICS Editor} öffnen, prüfen und neu exportieren.</td></tr><tr><td>Keine Termine verarbeitet</td><td>Laut Google oft ein zweiter Klick auf „Importieren“; der erste hat funktioniert.</td><td>Im Kalender nachsehen, nicht noch einmal importieren.</td></tr><tr><td>„Google Calendar is temporarily unavailable“</td><td>Meist ist die Datei größer als 1 MB.</td><td>{tooLarge|Datei weiter verkleinern oder teilen}.</td></tr></tbody></table></div><p>Ist ein Import misslungen, hilft der Ratgeber {undo|Import rückgängig machen}.</p>' }
      ],
      faq: [
        { q: 'Muss ich die Teile in einer bestimmten Reihenfolge importieren?', a: 'Nein. Jede Datei enthält vollständige Termine, Serien stehen immer komplett in einer Datei. Am übersichtlichsten ist es trotzdem, mit Teil 1 zu beginnen und die Meldung jedes Mal zu prüfen.' },
        { q: 'Schreibt Google höchstens 999 Termine pro Datei vor?', a: 'Nein. Google nennt für den Import eine Höchstgröße von 1 MB pro Datei. „Höchstens 999 Termine pro Datei“ ist eine freiwillige Option im ICS Editor: Die Dateien bleiben überschaubar, und die Meldung nach dem Import lässt sich leicht nachzählen.' },
        { q: 'Kann ich die Kalender mehrerer Personen getrennt importieren?', a: 'Ja. Lass im ICS Editor jeweils nur den Kalender einer Person angehakt und exportiere ihn. So bekommt jede Person eigene Dateien und importiert sie in ihren eigenen Google-Kalender, etwa beim Umzug zu Google Workspace.' },
        PHONE_FAQ_DE
      ],
      cta: 'Kalenderdatei jetzt in Teile aufteilen'
    },
    en: {
      title: 'Import a Large Calendar File in Parts (Tested)',
      description: 'Calendar file too large for Google? Split it into parts under 1 MB or with 999 events and import them one by one. Step by step, with a field test.',
      h1: 'Import a large calendar file into Google Calendar in parts',
      crumb: 'Import in parts',
      teaser: 'Split, import one by one, check the message',
      answer: '<strong>To import a calendar file that is too large, split it in the ICS Editor into files under 1 MB (optionally with at most 999 events per file) and import each file separately on a computer via Settings → Import & export into the same calendar.</strong> In our test, Google then reported 999 of 999 events imported. If both numbers match, every event has arrived.',
      stepsTitle: 'Step by step: import in parts',
      steps: [
        { name: 'Open the file in the ICS Editor', text: 'Drag the ICS file or Google’s ZIP export into the editor. The file stays on your device.' },
        { name: 'Choose the calendars', text: 'On the left, tick only the calendars you want to import, for example one person’s calendar. Hidden calendars are not exported.' },
        { name: 'Split and download', text: 'Click “Export & convert”, choose the date range and, if you like, tick “At most 999 events per file” under “More options”. Then download the ZIP file and unzip it.' },
        { name: 'Create the destination calendar', text: 'In Google Calendar on a computer, create a new, empty calendar. If something goes wrong, you only delete that calendar.' },
        { name: 'Import the first part', text: 'Gear icon → Settings → Import & export. Under “Import”, select the file “…_part-1-of-…”, choose the new calendar as the destination and click “Import” once.' },
        { name: 'Check the message', text: 'Google reports how many events were imported, for example 999 of 999. If both numbers match, the part is complete.' },
        { name: 'Import the remaining parts', text: 'Import the other files the same way, one after the other, into the same calendar, and check the message each time.' }
      ],
      sections: [
        { h2: 'Field test: 999 of 999 events', html: '<p>We tested the process in October 2026 with a real Google Calendar export from a practice (analysed in the browser only, without names). For one person’s calendar we chose the date range “From 2025” in the ICS Editor and ticked “At most 999 events per file”. That produced three files, the first with events from January to October 2025.</p><p>We imported this first file into that person’s calendar in Google Calendar on a computer. Google (German interface) reported “999 von 999 Terminen importiert” (999 of 999 events imported). The number matched exactly what the ICS Editor had shown before the download, so every part can be checked at once.</p>' },
        { h2: 'Reading the file names', html: '<p>The ICS Editor names each file after the calendar, the part and the date range, for example <code>anna-a_part-1-of-4_2014-01-to-2017-07.ics</code>: calendar “Anna (A)”, part 1 of 4, events from January 2014 to July 2017. Recurring events always sit complete in one file, so no repetition is lost.</p>' },
        { h2: 'If the numbers don’t match', html: '<div class="table-wrap"><table><thead><tr><th>Message</th><th>Meaning</th><th>What helps</th></tr></thead><tbody><tr><td>Fewer imported than in the file</td><td>Google couldn’t read some events.</td><td>Open the file in the {tool|ICS Editor}, check it and export again.</td></tr><tr><td>“Processed zero events”</td><td>According to Google often a second click on “Import”; the first one worked.</td><td>Check the calendar, don’t import again.</td></tr><tr><td>“Google Calendar is temporarily unavailable”</td><td>Usually the file is larger than 1 MB.</td><td>{tooLarge|Shrink or split the file further}.</td></tr></tbody></table></div><p>If an import went wrong, see {undo|undo a Google Calendar import}.</p>' }
      ],
      faq: [
        { q: 'Do I have to import the parts in a particular order?', a: 'No. Each file contains complete events, and recurring events always sit complete in one file. It is still clearest to start with part 1 and check the message each time.' },
        { q: 'Does Google require at most 999 events per file?', a: 'No. Google states a maximum size of 1 MB per import file. “At most 999 events per file” is an optional setting in the ICS Editor: the files stay manageable and the message after the import is easy to check.' },
        { q: 'Can I import several people’s calendars separately?', a: 'Yes. In the ICS Editor, leave only one person’s calendar ticked and export it. Each person gets their own files and imports them into their own Google calendar, for example when moving to Google Workspace.' },
        PHONE_FAQ_EN
      ],
      cta: 'Split your calendar file now'
    }
  },

  // ------------------------------------------------------------------ CSV → ICS
  convert: {
    type: 'howto',
    published: '2026-10-08',
    updated: '2026-11-25',
    figures: [{ name: 'check', de: 'Erst prüfen: Ungültige Daten, fehlende Titel oder vertauschte Uhrzeiten zeigt das Werkzeug mit Zeilennummer und Vorschlag.', en: 'Check first: invalid dates, missing titles or swapped times are shown with row number and a suggestion.' }, { name: 'privacy', de: 'Vor dem Umwandeln lassen sich Spalten mit Namen, Telefonnummern oder Geburtsdaten weglassen oder kürzen; darunter ordnest du jede Spalte einem Google-Feld zu.', en: 'Before converting, columns with names, phone numbers or dates of birth can be left out or shortened; below that you map each column to a Google field.' }, { name: 'csv', de: 'Dann als ICS (mit Serien und Zeitzone) oder als Google-CSV speichern.', en: 'Then save as ICS (with recurrence and time zone) or as Google CSV.' }],
    tested: { de: '<p>Automatischer Test mit einer erfundenen Terminliste: 300 Zeilen, Semikolon als Trennzeichen, Windows-Zeichensatz, deutsche Spaltennamen. Das Werkzeug erkennt Zeichensatz, Trennzeichen und Spalten, macht daraus 300 Termine, kürzt Patientennamen auf Initialen und lässt Telefonnummern weg. Jede erzeugte ICS-Datei wird mit einem unabhängigen iCalendar-Leser (ical.js) gegengelesen. Bei mehrdeutigen Daten wie 03/04/2025 fragt das Werkzeug nach.</p>', en: '<p>Automated test with an invented event list: 300 rows, semicolon separator, Windows encoding, German column names. The tool detects encoding, separator and columns, turns them into 300 events, shortens patient names to initials and drops phone numbers. Every ICS file produced is read back with an independent iCalendar reader (ical.js). Ambiguous dates such as 03/04/2025 aren’t guessed; the tool asks.</p>', files: ['tests/unit/table.test.ts'] },
    sources: ['import', 'rfc5545'],
    related: ['toExcel', 'create', 'csvTemplate', 'excel', 'ics', 'importFails', 'tooLarge'],
    de: {
      title: 'CSV in ICS umwandeln: kostenlos und ohne Upload',
      description: 'CSV oder Excel in eine ICS-Kalenderdatei umwandeln, mit Zeitzone, Serien und Geburtstagen. Läuft im Browser, deine Daten bleiben auf deinem Gerät.',
      h1: 'CSV in ICS umwandeln',
      crumb: 'CSV in ICS',
      teaser: 'Mit Zeitzone, Serien und Geburtstagen',
      answer: '<strong>Eine CSV-Datei wandelst du in eine ICS-Datei um, indem du jede Zeile in einen Termin nach dem iCalendar-Standard (RFC 5545) überträgst, mit Beginn, Ende, Titel und Zeitzone.</strong> Das Werkzeug erledigt das im Browser: Datei hineinziehen, Spalten prüfen, „ICS“ wählen, herunterladen.',
      stepsTitle: 'Schritt für Schritt: CSV in ICS umwandeln',
      steps: [
        { name: 'CSV oder Excel öffnen', text: 'Das Werkzeug erkennt Trennzeichen, Zeichensatz, Spaltennamen und Datumsformate selbst.' },
        { name: 'Spalten prüfen', text: 'Unter „Spalten“ siehst du, was als Titel, Beginn, Ende, Ort und Beschreibung übernommen wird.' },
        { name: 'Zeitzone wählen', text: 'Uhrzeiten werden mit Zeitzone (Standard: Europe/Berlin) gespeichert, damit sie überall richtig angezeigt werden.' },
        { name: '„ICS“ wählen und herunterladen', text: 'Zu große Ergebnisse werden in Teile unter 1 MB aufgeteilt.' }
      ],
      sections: [
        { h2: 'Wann ICS besser ist als CSV', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Google-CSV</th><th>ICS</th></tr></thead><tbody><tr><td>Serientermine</td><td>werden zu Einzelterminen</td><td>echte Wiederholung</td></tr><tr><td>Zeitzone</td><td>keine Angabe in der Datei</td><td>wird mitgespeichert</td></tr><tr><td>Andere Programme</td><td>vor allem Google</td><td>Google, Outlook, Apple und viele mehr</td></tr><tr><td>Bearbeiten in Excel</td><td>einfach</td><td>nicht vorgesehen</td></tr></tbody></table></div><p>Für Geburtstage und andere jährliche Termine ist ICS deshalb die richtige Wahl (siehe {excel|Excel-Geburtstagsliste importieren}). Wie eine Wiederholung in der Datei steht (RRULE) und was die übrigen Zeilen bedeuten, erklärt das {glossary|ICS-Glossar}.</p>' },
        { h2: 'Beispiel: aus deutschen Spalten werden Termine', html: '<p>So ordnet das Werkzeug die Spalten einer typischen deutschen Terminliste zu. Du kannst jede Zuordnung ändern:</p><div class="table-wrap"><table><thead><tr><th>Deine Spalte</th><th>Beispielwert</th><th>Wird im Termin zu</th></tr></thead><tbody><tr><td>Datum</td><td>02.01.2010</td><td>Beginn-Datum (Start Date)</td></tr><tr><td>Beginn</td><td>13:30</td><td>Beginn-Uhrzeit (Start Time)</td></tr><tr><td>Ende</td><td>14:00</td><td>Ende-Uhrzeit (End Time)</td></tr><tr><td>Behandlung</td><td>Kastration</td><td>Titel (Subject)</td></tr><tr><td>Raum</td><td>Raum 2</td><td>Ort (Location)</td></tr><tr><td>Patient, Telefon, Geburtsdatum</td><td>–</td><td>Beschreibung, wahlweise weglassen oder kürzen</td></tr></tbody></table></div><p>Typische Stolpersteine nimmt das Werkzeug dir ab: Semikolon statt Komma, Umlaute im Windows-Zeichensatz, Datumsangaben wie 31.02. (gibt es nicht) und Angaben wie 03/04/2025, die 3. April oder 4. März sein können. Bei solchen Angaben fragt es nach.</p>' },
        { h2: 'Ohne Upload umwandeln', html: '<p>Ein Konverter, der auf einem Server arbeitet, bekommt deine Datei zwangsläufig zu sehen. Bei Terminlisten mit Namen, Telefonnummern oder Patientendaten ist das heikel. Das Werkzeug arbeitet ausschließlich in deinem Browser; deine Datei wird nie übertragen, auch nicht an Google Analytics (das ohnehin nur mit deiner Einwilligung läuft). Erkannte persönliche Daten kannst du vor dem Export weglassen oder kürzen.</p>' }
      ],
      faq: [
        { q: 'Kann ChatGPT eine ICS-Datei erstellen?', a: 'Ja, KI-Chatbots können den Text einer ICS-Datei erzeugen. Prüfe das Ergebnis aber: Der Rahmen muss stimmen (BEGIN:VCALENDAR, VERSION, PRODID, END:VCALENDAR), Google nimmt höchstens 1 MB. Und wenn du eine Terminliste mit persönlichen Daten in einen Chat kopierst, verlässt sie dein Gerät. Mit dem Werkzeug wandelst du ohne Upload um.' },
        { q: 'Werden Umlaute richtig übernommen?', a: 'Ja. Das Werkzeug erkennt auch den Windows-Zeichensatz von Excel und speichert die ICS-Datei in UTF-8.' },
        { q: 'Kann ich ICS auch zurück in CSV umwandeln?', a: 'Ja, als Google-CSV. Serientermine lassen sich darin allerdings nicht als Serie darstellen.' }
      ],
      cta: 'CSV jetzt in ICS umwandeln'
    },
    en: {
      title: 'CSV to ICS Converter: Free, No Upload',
      description: 'Convert CSV or Excel into an ICS calendar file with time zone, recurring events and birthdays. Runs in your browser; your data stays on your device.',
      h1: 'CSV to ICS converter',
      crumb: 'CSV to ICS',
      teaser: 'With time zone, recurring events and birthdays',
      answer: '<strong>To convert a CSV file to ICS, every row is turned into an event according to the iCalendar standard (RFC 5545), with start, end, title and time zone.</strong> The tool does this in your browser: drop the file in, check the columns, choose “ICS”, download.',
      stepsTitle: 'Step by step: convert CSV to ICS',
      steps: [
        { name: 'Open your CSV or Excel file', text: 'The tool detects separators, character set, column names and date formats by itself.' },
        { name: 'Check the columns', text: 'Under “Columns” you see what becomes the title, start, end, location and description.' },
        { name: 'Choose a time zone', text: 'Times are stored with a time zone (default: Europe/Berlin) so they display correctly everywhere.' },
        { name: 'Choose “ICS” and download', text: 'Results that are too large are split into parts under 1 MB.' }
      ],
      sections: [
        { h2: 'When ICS beats CSV', html: '<div class="table-wrap"><table><thead><tr><th></th><th>Google CSV</th><th>ICS</th></tr></thead><tbody><tr><td>Recurring events</td><td>become single events</td><td>real recurrence</td></tr><tr><td>Time zone</td><td>not stored in the file</td><td>stored</td></tr><tr><td>Other apps</td><td>mainly Google</td><td>Google, Outlook, Apple and many more</td></tr><tr><td>Editing in Excel</td><td>easy</td><td>not intended</td></tr></tbody></table></div><p>For birthdays and other yearly events, ICS is the right choice (see {excel|Excel to Google Calendar}). How a recurrence is written in the file (RRULE) and what the other lines mean is explained in the {glossary|ICS glossary}.</p>' },
        { h2: 'Example: German columns become events', html: '<p>This is how the tool maps the columns of a typical German event list. You can change every mapping:</p><div class="table-wrap"><table><thead><tr><th>Your column</th><th>Example value</th><th>Becomes in the event</th></tr></thead><tbody><tr><td>Datum (date)</td><td>02.01.2010</td><td>Start Date</td></tr><tr><td>Beginn (start)</td><td>13:30</td><td>Start Time</td></tr><tr><td>Ende (end)</td><td>14:00</td><td>End Time</td></tr><tr><td>Behandlung (treatment)</td><td>Castration</td><td>Subject</td></tr><tr><td>Raum (room)</td><td>Room 2</td><td>Location</td></tr><tr><td>Patient, phone, date of birth</td><td>–</td><td>Description, or leave out and shorten</td></tr></tbody></table></div><p>The tool handles the usual stumbling blocks for you: semicolons instead of commas, umlauts in Windows encoding, dates such as 31.02. (which doesn’t exist) and values like 03/04/2025 that could be 3 April or 4 March. For those it asks instead of guessing.</p>' },
        { h2: 'Convert without uploading', html: '<p>A converter that runs on a server inevitably gets to see your file. With event lists containing names, phone numbers or patient data, that’s risky. The tool works only in your browser. Your file is never sent anywhere, not even to Google Analytics, which only runs with your consent. You can leave out or shorten detected personal data before exporting.</p>' }
      ],
      faq: [
        { q: 'Can ChatGPT make an ICS file?', a: 'Yes, AI chatbots can generate the text of an ICS file. Check the result, though: the frame must be right (BEGIN:VCALENDAR, VERSION, PRODID, END:VCALENDAR), Google accepts at most 1 MB, and if you paste an event list with personal data into a chat, it leaves your device. With the tool you convert without uploading.' },
        { q: 'Are special characters kept?', a: 'Yes. The tool also detects Excel’s Windows character set and saves the ICS file as UTF-8.' },
        { q: 'Can I convert ICS back to CSV?', a: 'Yes, as a Google CSV. Recurring events can’t be represented as a series there, though.' }
      ],
      cta: 'Convert CSV to ICS now'
    }
  },

  // ------------------------------------------------------------------ Rückgängig
  undo: {
    type: 'howto',
    published: '2026-10-08',
    updated: '2026-11-04',
    figures: [{ name: 'parts', de: 'Beim nächsten Versuch: Große Dateien in Teilen importieren, jeden Teil mit Zeitraum. So lässt sich ein Fehler leichter eingrenzen.', en: 'On your next attempt: import large files in parts, each with its date range. That makes an error easier to narrow down.' }],
    tested: { de: '<p>Von Hand geprüft am 14. Oktober 2026: Ein eigens angelegter, importierter Kalender ließ sich in Google Kalender wieder löschen, wenn auch nicht immer beim ersten Versuch. Automatischer Test: Mit „Neue Termin-Kennungen vergeben“ bekommt jeder Termin eine neue Kennung, alle Termine einer Serie behalten dabei eine gemeinsame. So lassen sich dieselben Termine nach einem gelöschten Import erneut importieren.</p>', en: '<p>Checked by hand on 14 October 2026: a calendar created for the import could be deleted again in Google Calendar, though not always on the first attempt. Automated test: with “Assign new event IDs”, every event gets a new ID, while all events of a series keep a shared one. That way the same events can be imported again after a deleted import.</p>', files: ['tests/unit/ics.test.ts'] },
    sources: ['delete', 'create', 'problems'],
    related: ['dupes', 'importParts', 'ics', 'tooLarge'],
    de: {
      title: 'Google Kalender Import rückgängig machen & Termine löschen',
      description: 'Einen Import rückgängig machen kann Google Kalender nicht. So löschst du importierte Termine trotzdem und planst den nächsten Import richtig.',
      h1: 'Google Kalender Import rückgängig machen: importierte Termine löschen',
      crumb: 'Import rückgängig',
      teaser: 'Importierte Termine wieder loswerden',
      answer: '<strong>Einen „Rückgängig“-Knopf für Importe hat Google Kalender nicht.</strong> Hast du in einen eigens angelegten Kalender importiert, löschst du diesen Kalender samt allen importierten Terminen. Im Hauptkalender geht das nicht: Den kannst du nicht löschen, nur alle seine Termine auf einmal.',
      stepsTitle: 'Schritt für Schritt: importierten Kalender löschen',
      steps: [
        { name: 'Einstellungen öffnen', text: 'Google Kalender am Computer öffnen, oben rechts auf das Zahnrad und „Einstellungen“ klicken.' },
        { name: 'Kalender auswählen', text: 'Links den Kalender suchen, in den du importiert hast, und auf seinen Namen klicken.' },
        { name: 'Kalender löschen', text: 'Auf „Kalender entfernen“ und dann „Löschen“ klicken. Google weist darauf hin: Alle Termine dieses Kalenders werden gelöscht, und Termine mit eingeladenen Gästen verschwinden auch aus deren Kalendern.' },
        { name: 'Endgültig löschen bestätigen', text: 'Google fragt: „Sie sind dabei, alle Termine in [Kalendername] zu löschen. Diese Aktion kann nicht rückgängig gemacht werden.“ Mit „Endgültig löschen“ bestätigen.' },
        { name: 'Ergebnis prüfen', text: 'Unten erscheint „Wird gelöscht…“, danach ist der Kalender aus der Liste verschwunden. Ist er noch da, die Seite neu laden und noch einmal löschen.' }
      ],
      sections: [
        { h2: 'Praxistest: Löschen klappt nicht immer beim ersten Mal', html: '<p>In unserem Test im Oktober 2026 haben wir einen Kalender gelöscht, in den wir vorher einen Teil mit 999 Terminen {importParts|importiert} hatten. Das klappte nicht jedes Mal beim ersten Versuch. Wenn es klappt, sieht es so aus:</p><ol><li>Nach „Löschen“ fragt Google: „Sie sind dabei, alle Termine in [Kalendername] zu löschen. Diese Aktion kann nicht rückgängig gemacht werden. Möchten Sie fortfahren?“</li><li>Nach „Endgültig löschen“ erscheint unten die Meldung „Wird gelöscht…“.</li><li>Danach fehlt der Kalender in der Liste links.</li></ol><p>Steht der Kalender danach noch da oder sind noch Termine zu sehen, lade die Seite neu und lösche ihn noch einmal.</p>' },
        { h2: 'Wenn Google „Fehler beim Löschen des Kalenders“ meldet', html: '<p>Google erklärt diese Meldung nicht. Am wahrscheinlichsten ist eine Zeitüberschreitung: Das Löschen eines ganzen Kalenders dauert zu lange, und Google bricht ab. Im Google-Hilfeforum beschreibt ein Nutzer genau das bei einem Kalender mit 26.999 Terminen: Erst als die meisten Termine entfernt waren, ließ sich der Kalender löschen. Das ist ein Erfahrungsbericht, keine Aussage von Google.</p><ol><li>Ein paar Minuten warten, die Seite neu laden und prüfen, ob der Kalender schon weg ist.</li><li>Noch einmal „Löschen“ wählen. In unserem Test klappte es nicht jedes Mal, ein weiterer Versuch kann helfen.</li><li>Prüfen, ob es der Hauptkalender ist: Den kann man nicht löschen, nur alle seine Termine.</li><li>Vorbeugen: große Exporte auf mehrere kleinere Kalender verteilen ({split|aufteilen}, {importParts|in Teilen importieren}) und zuerst mit einem Teil testen, ob sich der Kalender wieder löschen lässt.</li></ol><p class="source">Erfahrungsbericht: <a href="https://support.google.com/calendar/thread/161642596" rel="ugc noopener">Google Kalender-Hilfeforum: „I can’t delete a calendar that has 26,999 events“</a></p>' },
        { h2: 'Wenn die Termine im Hauptkalender gelandet sind', html: '<p>Den Hauptkalender kannst du nicht löschen. Google bietet nur an, alle Termine des Hauptkalenders auf einmal zu löschen, also auch die, die nicht aus dem Import stammen. Einzelne importierte Termine musst du sonst von Hand löschen.</p><p>Deshalb empfiehlt das {tool|Werkzeug} vor jedem Download, zuerst einen neuen, leeren Kalender anzulegen.</p>' },
        { h2: 'So planst du den nächsten Import', html: '<ol><li>In Google Kalender einen neuen Kalender anlegen, z. B. „Import 2026“.</li><li>Die Datei im Werkzeug prüfen und, wenn nötig, {tooLarge|in Teile unter 1 MB aufteilen}.</li><li>Jeden Teil in den neuen Kalender importieren und jeweils nur einmal auf „Importieren“ klicken.</li><li>Ergebnis prüfen. Passt etwas nicht, den Kalender löschen und neu beginnen.</li></ol><p>Willst du dieselben Termine ein zweites Mal importieren, kannst du beim Export unter „Mehr Optionen“ neue Termin-Kennungen vergeben.</p>' }
      ],
      faq: [
        { q: 'Kann ich nur die importierten Termine im Hauptkalender löschen?', a: 'Nicht auf einmal. Google bietet für den Hauptkalender nur „alle Termine löschen“ an. Deshalb lieber in einen eigenen, neuen Kalender importieren.' },
        { q: 'Gehen beim Löschen eines Kalenders auch geteilte Termine verloren?', a: 'Ja. Wenn du einen Kalender löschst, den du mit anderen teilst, wird er laut Google für alle entfernt.' },
        { q: 'Warum meldet Google „Fehler beim Löschen des Kalenders“?', a: 'Google erklärt die Meldung nicht. Am wahrscheinlichsten bricht das Löschen bei Kalendern mit vielen Terminen wegen einer Zeitüberschreitung ab. Warte, lade die Seite neu und lösche erneut. Künftig legst du besser mehrere kleinere Kalender an.' },
        { q: 'Warum zeigt Google nach dem Import „Processed zero events“?', a: 'Laut Google oft, weil zweimal auf „Importieren“ geklickt wurde. Die Termine sind dann meist schon vom ersten Klick da.' }
      ],
      cta: 'Nächsten Import sicher vorbereiten'
    },
    en: {
      title: 'Undo Google Calendar Import: Delete Imported Events',
      description: 'Google Calendar has no undo for imports. Here’s how to delete imported events anyway, and how to set up your next import safely.',
      h1: 'Undo a Google Calendar import: delete imported events',
      crumb: 'Undo import',
      teaser: 'Get rid of imported events again',
      answer: '<strong>Google Calendar has no undo button for imports.</strong> If you imported into a calendar you created for that purpose, simply delete that calendar along with all imported events. That doesn’t work with your primary calendar: it can’t be deleted, you can only delete all of its events at once.',
      stepsTitle: 'Step by step: delete the imported calendar',
      steps: [
        { name: 'Open Settings', text: 'Open Google Calendar on a computer, click the gear icon at the top right, then “Settings”.' },
        { name: 'Select the calendar', text: 'Find the calendar you imported into on the left and click its name.' },
        { name: 'Delete the calendar', text: 'Click “Remove calendar”, then “Delete”. Google points out that all events in this calendar will be deleted, and that events with invited guests are also removed from the guests’ calendars.' },
        { name: 'Confirm “Delete permanently”', text: 'Google asks whether you really want to delete all events in this calendar and warns that this can’t be undone. Confirm with “Delete permanently”.' },
        { name: 'Check the result', text: 'A “Deleting…” notice appears at the bottom; afterwards the calendar is gone from the list. If it’s still there, reload the page and delete it again.' }
      ],
      sections: [
        { h2: 'Field test: deleting doesn’t always work the first time', html: '<p>In our test in October 2026 we deleted a calendar into which we had {importParts|imported} a part with 999 events. It didn’t always work on the first try. When it works, it looks like this (German interface):</p><ol><li>After “Delete”, Google asks for confirmation and warns that deleting all events in the calendar can’t be undone.</li><li>After “Delete permanently”, a “Deleting…” notice appears at the bottom.</li><li>Then the calendar is gone from the list on the left.</li></ol><p>If the calendar is still there or events are still visible, reload the page and delete it again.</p>' },
        { h2: 'If Google says the calendar couldn’t be deleted', html: '<p>Google doesn’t explain this message. The most likely cause is a timeout: deleting a whole calendar takes too long and Google gives up. In the Google Help Community, a user describes exactly this for a calendar with 26,999 events: only after most events had been removed could the calendar be deleted. That is a user report, not a statement by Google.</p><ol><li>Wait a few minutes, reload the page and check whether the calendar is already gone.</li><li>Choose “Delete” again. In our test it didn’t work every time, so another try can help.</li><li>Check whether it is your primary calendar: that one can’t be deleted, only all of its events.</li><li>Prevent it: spread large exports over several smaller calendars ({split|split}, {importParts|import in parts}) and first test with one part whether the calendar can be deleted again.</li></ol><p class="source">User report: <a href="https://support.google.com/calendar/thread/161642596" rel="ugc noopener">Google Calendar Help Community: “I can’t delete a calendar that has 26,999 events”</a></p>' },
        { h2: 'If the events ended up in your primary calendar', html: '<p>You can’t delete your primary calendar. Google only offers to delete all events of the primary calendar at once, including those that didn’t come from the import. Otherwise you have to delete imported events by hand.</p><p>For this reason, the {tool|tool} recommends creating a new, empty calendar before every download.</p>' },
        { h2: 'How to set up your next import', html: '<ol><li>Create a new calendar in Google Calendar, e.g. “Import 2026”.</li><li>Check the file in the tool and, if necessary, {tooLarge|split it into parts under 1 MB}.</li><li>Import every part into the new calendar and click “Import” once.</li><li>Check the result. If something is wrong, delete the calendar and start again.</li></ol><p>If you want to import the same events a second time, you can assign new event IDs when exporting, under “More options”.</p>' }
      ],
      faq: [
        { q: 'Can I delete only the imported events in my primary calendar?', a: 'Not in one go. For the primary calendar, Google only offers “delete all events”. That’s why it’s better to import into a separate, new calendar.' },
        { q: 'Are shared events lost when I delete a calendar?', a: 'Yes. According to Google, if you delete a calendar you share with others, it is removed for everyone.' },
        { q: 'Why does Google say the calendar couldn’t be deleted?', a: 'Google doesn’t explain the message. Most likely, deleting a calendar with many events times out. Wait, reload the page and delete again. In future, prefer several smaller calendars.' },
        { q: 'Why does Google show “Processed zero events” after importing?', a: 'According to Google, often because Import was clicked twice. The events are then usually already there from the first click.' }
      ],
      cta: 'Prepare your next import safely'
    }
  },
  // ------------------------------------------------------------------ ICS erstellen
  create: {
    type: 'howto',
    published: '2026-12-30',
    updated: '2026-12-30',
    checked: '2026-12-30',
    figures: [{ name: 'birthdays', de: 'Viele Termine auf einmal: Aus einer Excel-Liste macht das Werkzeug eine ICS-Datei, hier mit Geburtstagen (Beispieldaten).', en: 'Many events at once: the tool turns an Excel list into an ICS file, here with birthdays (example data).' }],
    tested: { de: '<p>Automatische Tests füllen das Formular aus und lesen die Datei mit einem unabhängigen iCalendar-Leser (ical.js): mit Uhrzeit, ganztägig, über Mitternacht und mit Sonderzeichen im Titel.</p>', en: '<p>Automated tests fill in the form and read the file with an independent iCalendar reader (ical.js): with a time, all-day, past midnight and with special characters in the title.</p>', files: ['tests/unit/single-event.test.ts', 'tests/e2e/tool.spec.ts'] },
    sources: ['rfc5545', 'import'],
    related: ['phone', 'toOutlook', 'csvTemplate', 'convert', 'open', 'ics'],
    de: {
      title: 'ICS-Datei erstellen: online, kostenlos, ohne Anmeldung',
      description: 'ICS-Datei online erstellen: Titel, Datum und Uhrzeit eintragen, herunterladen, verschicken. Mehrere Termine gehen über eine Excel-Liste.',
      h1: 'ICS-Datei erstellen',
      crumb: 'ICS erstellen',
      teaser: 'Termin eintragen, Datei herunterladen',
      answer: '<strong>Trag den Termin in das Formular ein und lade die ICS-Datei herunter.</strong> Du kannst sie per E-Mail verschicken oder in Google Kalender, Outlook und Apple Kalender importieren.',
      stepsTitle: 'So geht es',
      steps: [
        { name: 'Termin eintragen', text: 'Titel und Datum genügen. Ohne Uhrzeit wird der Termin ganztägig, ohne Ende dauert er eine Stunde.' },
        { name: 'Datei herunterladen', text: 'Sie heißt termin.ics und enthält genau diesen Termin.' },
        { name: 'Verschicken oder importieren', text: 'Häng die Datei an eine E-Mail an oder öffne sie in deinem Kalender.' }
      ],
      sections: [
        { h2: 'Mehrere Termine in einer ICS-Datei', html: '<p>Schreib die Termine in eine Excel- oder CSV-Liste, eine Zeile pro Termin, und zieh sie in den {tool|ICS Editor}. Er macht daraus eine einzige ICS-Datei. Als Ausgangspunkt eignet sich die {csvTemplate|CSV-Vorlage}, für Jahrestage {excel|die Geburtstagsliste}.</p>' },
        { h2: 'ICS-Datei im Texteditor schreiben', html: '<p>Eine ICS-Datei ist reiner Text. Das hier ist ein vollständiger Termin:</p><pre><code>BEGIN:VCALENDAR<br>VERSION:2.0<br>PRODID:-//Beispiel//DE<br>BEGIN:VEVENT<br>UID:1@example.com<br>DTSTAMP:20270101T080000Z<br>DTSTART:20270301T090000Z<br>DTEND:20270301T100000Z<br>SUMMARY:Besprechung<br>END:VEVENT<br>END:VCALENDAR</code></pre><p>Speichere ihn als Text mit der Endung <code>.ics</code>. Das <code>Z</code> hinter der Uhrzeit bedeutet UTC, im deutschen Winter also eine Stunde weniger als auf der Uhr: 09:00 Uhr UTC ist 10:00 Uhr in Berlin. Alle Kürzel erklärt das {glossary|ICS-Glossar}.</p>' }
      ],
      faq: [
        { q: 'Kann ich eine ICS-Datei am Handy erstellen?', a: 'Ja, das Formular funktioniert auch am Handy. Nur der Import in Google Kalender geht laut Google am Computer.' },
        { q: 'Was passiert mit der Uhrzeit in anderen Ländern?', a: 'Die Datei speichert den genauen Zeitpunkt. Wer sie in einer anderen Zeitzone öffnet, sieht den Termin in seiner Ortszeit.' },
        { q: 'Werden meine Angaben gespeichert?', a: 'Nein. Die Datei entsteht in deinem Browser, nichts wird hochgeladen.' }
      ],
      cta: 'Termin eintragen'
    },
    en: {
      title: 'Create an ICS File Online: Free ICS Generator',
      description: 'Create an ICS file online: enter title, date and time, download it and send it. For several events, use an Excel or CSV list instead.',
      h1: 'Create an ICS file',
      crumb: 'Create ICS',
      teaser: 'Enter an event, download the file',
      answer: '<strong>Enter the event in the form and download the ICS file.</strong> You can send it by email or import it into Google Calendar, Outlook and Apple Calendar.',
      stepsTitle: 'How it works',
      steps: [
        { name: 'Enter the event', text: 'A title and a date are enough. Without a time the event is all-day, without an end it lasts one hour.' },
        { name: 'Download the file', text: 'It is called event.ics and contains exactly this event.' },
        { name: 'Send or import it', text: 'Attach the file to an email or open it in your calendar.' }
      ],
      sections: [
        { h2: 'Several events in one ICS file', html: '<p>Put the events in an Excel or CSV list, one row per event, and drop it into the {tool|ICS Editor}. It turns them into a single ICS file. The {csvTemplate|CSV template} is a good starting point, for anniversaries use {excel|the birthday list}.</p>' },
        { h2: 'Write an ICS file in a text editor', html: '<p>An ICS file is plain text. This is one complete event:</p><pre><code>BEGIN:VCALENDAR<br>VERSION:2.0<br>PRODID:-//Example//EN<br>BEGIN:VEVENT<br>UID:1@example.com<br>DTSTAMP:20270101T080000Z<br>DTSTART:20270301T090000Z<br>DTEND:20270301T100000Z<br>SUMMARY:Meeting<br>END:VEVENT<br>END:VCALENDAR</code></pre><p>Save it as text with the ending <code>.ics</code>. The <code>Z</code> after the time means UTC. The {glossary|ICS glossary} explains every term.</p>' }
      ],
      faq: [
        { q: 'Can I create an ICS file on my phone?', a: 'Yes, the form works on phones too. Only the import into Google Calendar needs a computer, according to Google.' },
        { q: 'What happens to the time in other countries?', a: 'The file stores the exact moment. Anyone opening it in another time zone sees the event in their local time.' },
        { q: 'Is what I enter stored?', a: 'No. The file is created in your browser, nothing is uploaded.' }
      ],
      cta: 'Enter your event'
    }
  },

  // ------------------------------------------------------------------ ICS in Outlook
  toOutlook: {
    type: 'howto',
    published: '2026-12-30',
    updated: '2026-12-30',
    checked: '2026-12-30',
    figures: [{ name: 'editor', de: 'Vor dem Import nachsehen, was in der Datei steckt: Kalender links, Termine in der Mitte (Beispieldaten).', en: 'See what is in the file before importing: calendars on the left, events in the middle (example data).' }],
    tested: { de: '<p>Die Klickwege stammen aus der Microsoft-Hilfe, in Outlook selbst haben wir sie noch nicht getestet. Geprüft ist unser Teil: Jede Datei, die der ICS Editor schreibt, liest ein unabhängiger iCalendar-Leser (ical.js) fehlerfrei.</p>', en: '<p>The click paths come from Microsoft’s help, we haven’t tested them in Outlook ourselves yet. Our part is tested: every file the ICS Editor writes is read without errors by an independent iCalendar reader (ical.js).</p>', files: ['tests/unit/ics.test.ts'] },
    sources: ['outlookNew', 'outlookClassic', 'outlookImport', 'outlookMac'],
    related: ['thunderbird', 'subscribe', 'open', 'create', 'outlook', 'gexport'],
    de: {
      title: 'ICS-Datei in Outlook importieren: neu, classic, Mac, Web',
      description: 'ICS-Datei in Outlook importieren: der kurze Weg für das neue Outlook, Outlook classic, Outlook im Web und Outlook für Mac.',
      h1: 'ICS-Datei in Outlook importieren',
      crumb: 'ICS in Outlook',
      teaser: 'Neu, classic, Web und Mac',
      answer: '<strong>Im neuen Outlook und im Web: „Kalender“ → „Kalender hinzufügen“ → „Aus Datei hochladen“.</strong> In Outlook classic geht es über „Datei“ → „Öffnen und Exportieren“ → „Importieren/Exportieren“. Auf dem Mac ziehst du die Datei in den Kalender.',
      stepsTitle: 'Neues Outlook, Outlook im Web und Outlook.com',
      steps: [
        { name: 'Kalender öffnen', text: 'Links auf „Kalender“ und dann auf „Kalender hinzufügen“ klicken. Fehlt der Eintrag, blendest du die Leiste links über die drei Striche ein.' },
        { name: 'Datei auswählen', text: '„Aus Datei hochladen“ → „Durchsuchen“ und die ICS-Datei öffnen.' },
        { name: 'Importieren', text: 'Den Kalender wählen, in den die Termine sollen, und auf „Importieren“ klicken.' }
      ],
      sections: [
        { h2: 'Outlook classic (Windows)', html: '<ol><li>„Datei“ → „Öffnen und Exportieren“ → „Importieren/Exportieren“ wählen.</li><li>„iCalendar-Datei (.ics) oder vCalendar-Datei (.vcs) importieren“ auswählen und auf „Weiter“ klicken.</li><li>Die Datei öffnen. „Als neu öffnen“ legt einen eigenen Kalender an, „Importieren“ übernimmt die Termine in deinen Kalender.</li></ol><p>Nimm im Zweifel „Als neu öffnen“. Einen eigenen Kalender kannst du wieder löschen, einzelne importierte Termine musst du heraussuchen.</p>' },
        { h2: 'Outlook für Mac', html: '<p>Öffne in Outlook den Kalender und zieh die ICS-Datei aus dem Finder hinein. Dann klickst du auf „Importieren“. Kommt die Datei aus Apple Kalender, muss sie auf <code>.ics</code> enden. Ein Archiv mit <code>.icbu</code> nimmt Outlook laut Microsoft nicht an.</p>' },
        { h2: 'Nur einen Teil der Termine importieren', html: '<p>Öffne die Datei zuerst im {tool|ICS Editor}, wähle Kalender und Zeitraum und speichere sie neu. So landen keine alten oder {dupes|doppelten Termine} in Outlook.</p>' }
      ],
      faq: [
        { q: 'Werden spätere Änderungen übernommen?', a: 'Nein. Laut Microsoft ist der Import eine Momentaufnahme. Für laufende Änderungen brauchst du ein Abo: „Kalender hinzufügen“ → „Aus dem Internet abonnieren“ und den Link des Kalenders einfügen.' },
        { q: 'Geht das auch in der Outlook-App am Handy?', a: 'Die Microsoft-Anleitungen zum Import beschreiben nur Windows, Mac und Web. Importiere die Datei am Computer oder auf Outlook.com im Browser.' },
        { q: 'Kann ich einen Google Kalender in Outlook importieren?', a: 'Ja. Exportiere ihn in Google Kalender. Du bekommst eine ZIP-Datei mit einer ICS-Datei pro Kalender. Entpacke sie und importiere jede Datei einzeln.' }
      ],
      cta: 'ICS-Datei vorher ansehen'
    },
    en: {
      title: 'Import an ICS File to Outlook: New, Classic, Mac, Web',
      description: 'Import an ICS file to Outlook: the short way for new Outlook, classic Outlook, Outlook on the web and Outlook for Mac.',
      h1: 'Import an ICS file to Outlook',
      crumb: 'ICS to Outlook',
      teaser: 'New, classic, web and Mac',
      answer: '<strong>In new Outlook and on the web: “Calendar” → “Add calendar” → “Upload from file”.</strong> In classic Outlook, go to “File” → “Open & Export” → “Import/Export”. On a Mac, drag the file into the calendar.',
      stepsTitle: 'New Outlook, Outlook on the web and Outlook.com',
      steps: [
        { name: 'Open the calendar', text: 'Click “Calendar” on the left, then “Add calendar”. If you don’t see it, expand the pane with the three lines icon.' },
        { name: 'Choose the file', text: '“Upload from file” → “Browse”, then open the ICS file.' },
        { name: 'Import', text: 'Select the calendar the events should go to and click “Import”.' }
      ],
      sections: [
        { h2: 'Classic Outlook (Windows)', html: '<ol><li>Choose “File” → “Open &amp; Export” → “Import/Export”.</li><li>Select “Import an iCalendar (.ics) or vCalendar file (.vcs)” and click “Next”.</li><li>Open the file. “Open as New” creates a separate calendar, “Import” adds the events to your calendar.</li></ol><p>If in doubt, use “Open as New”. You can delete a separate calendar again, while single imported events have to be found one by one.</p>' },
        { h2: 'Outlook for Mac', html: '<p>Open the calendar in Outlook and drag the ICS file in from the Finder. Then click “Import”. A file from Apple Calendar has to end in <code>.ics</code>. According to Microsoft, Outlook doesn’t accept an <code>.icbu</code> archive.</p>' },
        { h2: 'Import only some of the events', html: '<p>Open the file in the {tool|ICS Editor} first, choose calendars and date range and save it again. That keeps old or {dupes|duplicate events} out of Outlook.</p>' }
      ],
      faq: [
        { q: 'Are later changes picked up?', a: 'No. According to Microsoft, an import is a snapshot. For ongoing changes you need a subscription: “Add calendar” → “Subscribe from web”, then paste the calendar’s link.' },
        { q: 'Does this work in the Outlook phone app?', a: 'Microsoft’s import instructions only cover Windows, Mac and the web. Import the file on a computer or on Outlook.com in a browser.' },
        { q: 'Can I import a Google calendar to Outlook?', a: 'Yes. Export it from Google Calendar. You get a ZIP file with one ICS file per calendar. Unzip it and import each file separately.' }
      ],
      cta: 'Look inside your ICS file first'
    }
  },

  // ------------------------------------------------------------------ Kalender abonnieren
  subscribe: {
    type: 'howto',
    published: '2026-12-30',
    updated: '2026-12-30',
    checked: '2026-12-30',
    figures: [],
    sources: ['subscribe', 'icalAddress'],
    related: ['thunderbird', 'phone', 'outlook', 'apple', 'toOutlook', 'ics'],
    de: {
      title: 'Google Kalender abonnieren: per Link, Outlook und iPhone',
      description: 'Kalender in Google abonnieren oder deinen Google Kalender in Outlook und Apple Kalender anzeigen: die kurzen Wege und was am Handy geht.',
      h1: 'Google Kalender abonnieren',
      crumb: 'Abonnieren',
      teaser: 'Per Link hinzufügen oder weitergeben',
      answer: '<strong>Öffne Google Kalender am Computer im Browser, klick links bei „Weitere Kalender“ auf das Plus, dann auf „Per URL“, und füg den Link ein.</strong> In der Google-Kalender-App auf Android, iPhone und iPad geht das laut Google nicht.',
      stepsTitle: 'Einen Kalender per Link abonnieren',
      steps: [
        { name: 'Link kopieren', text: 'Du brauchst die öffentliche Adresse des Kalenders. Bei Vereinen und Schulen heißt sie oft „iCal“ oder „ICS-Link“.' },
        { name: 'In Google einfügen', text: 'Am Computer: „Weitere Kalender“ → Plus → „Per URL“ → Link einfügen.' },
        { name: 'Hinzufügen', text: 'Auf „Kalender hinzufügen“ klicken. Der Kalender steht dann links unter „Weitere Kalender“.' }
      ],
      sections: [
        { h2: 'Den Google Kalender einer anderen Person abonnieren', html: '<p>Hier genügt die E-Mail-Adresse: „Weitere Kalender“ → Plus → „Kalender abonnieren“. Ist der Kalender noch nicht für dich freigegeben, bekommt die Person eine Anfrage per E-Mail. Danach erscheint er laut Google auch in der App.</p>' },
        { h2: 'Deinen Google Kalender in Outlook oder Apple Kalender anzeigen', html: '<ol><li>In Google Kalender am Computer: Zahnrad → „Einstellungen“, links den Kalender anklicken.</li><li>Unter „Kalender integrieren“ die „Privatadresse im iCal-Format“ kopieren.</li><li>Den Link im anderen Programm als Abo einfügen. In Outlook: „Kalender hinzufügen“ → „Aus dem Internet abonnieren“.</li></ol><p>So kannst du die Termine dort ansehen, aber nicht ändern. Gib die Privatadresse nicht weiter: Wer sie hat, kann deinen Kalender lesen. Ist es doch passiert, erzeugst du mit „Zurücksetzen“ eine neue.</p>' },
        { h2: 'Wenn das Abonnieren nicht funktioniert', html: '<ul><li><strong>Du bist in der App:</strong> Wechsle an den Computer in den Browser.</li><li><strong>Der Kalender ist nicht öffentlich:</strong> Per Link nimmt Google nur öffentliche Kalender an.</li><li><strong>Du hast eine Datei statt eines Links:</strong> Eine ICS-Datei wird {ics|importiert}, nicht abonniert.</li><li><strong>Du hast eine E-Mail-Adresse eingegeben:</strong> Das geht nur bei Google-Kalendern. Für {outlook|Outlook} und {apple|Apple Kalender} brauchst du den Link.</li></ul>' }
      ],
      faq: [
        { q: 'Was ist der Unterschied zwischen Abonnieren und Importieren?', a: 'Ein Abo zeigt spätere Änderungen an, du kannst die Termine aber nicht bearbeiten. Ein Import kopiert die Termine einmal, danach gehören sie dir.' },
        { q: 'Wie beende ich ein Abo?', a: 'Zum Ausblenden nimmst du links unter „Weitere Kalender“ den Haken weg. Zum Entfernen öffnest du die Einstellungen des Kalenders und bestellst ihn dort ab.' },
        { q: 'Warum finde ich die Privatadresse nicht?', a: 'Bei Konten von Arbeit oder Schule kann die Administration das Freigeben gesperrt haben, schreibt Google.' }
      ],
      cta: 'Du hast eine ICS-Datei? Hier ansehen'
    },
    en: {
      title: 'Subscribe to a Google Calendar: Link, Outlook, iPhone',
      description: 'Subscribe to a calendar in Google, or show your Google Calendar in Outlook and Apple Calendar: the short steps and what works on a phone.',
      h1: 'Subscribe to a calendar in Google Calendar',
      crumb: 'Subscribe',
      teaser: 'Add by link or share your own',
      answer: '<strong>Open Google Calendar in a browser on a computer, click the plus next to “Other calendars”, choose “From URL” and paste the link.</strong> According to Google, this doesn’t work in the Google Calendar app on Android, iPhone or iPad.',
      stepsTitle: 'Subscribe to a calendar by link',
      steps: [
        { name: 'Copy the link', text: 'You need the calendar’s public address. Clubs and schools often call it “iCal” or “ICS link”.' },
        { name: 'Paste it into Google', text: 'On a computer: “Other calendars” → plus → “From URL” → paste the link.' },
        { name: 'Add it', text: 'Click “Add calendar”. The calendar then appears on the left under “Other calendars”.' }
      ],
      sections: [
        { h2: 'Subscribe to another person’s Google calendar', html: '<p>Their email address is enough: “Other calendars” → plus → “Subscribe to calendar”. If the calendar isn’t shared with you yet, the person gets a request by email. According to Google, it then also appears in the app.</p>' },
        { h2: 'Show your Google Calendar in Outlook or Apple Calendar', html: '<ol><li>In Google Calendar on a computer: gear icon → “Settings”, then click the calendar on the left.</li><li>Under “Integrate calendar”, copy the “Secret address in iCal format”.</li><li>Paste the link as a subscription in the other app. In Outlook: “Add calendar” → “Subscribe from web”.</li></ol><p>You can view the events there but not change them. Keep the secret address to yourself: anyone who has it can read your calendar. If it got out, click “Reset” to create a new one.</p>' },
        { h2: 'If subscribing doesn’t work', html: '<ul><li><strong>You are in the app:</strong> switch to a browser on a computer.</li><li><strong>The calendar isn’t public:</strong> by link, Google only accepts public calendars.</li><li><strong>You have a file, not a link:</strong> an ICS file is {ics|imported}, not subscribed to.</li><li><strong>You entered an email address:</strong> that only works for Google calendars. For {outlook|Outlook} and {apple|Apple Calendar} you need the link.</li></ul>' }
      ],
      faq: [
        { q: 'What is the difference between subscribing and importing?', a: 'A subscription shows later changes, but you can’t edit the events. An import copies the events once, and then they are yours.' },
        { q: 'How do I stop a subscription?', a: 'To hide it, untick the calendar under “Other calendars” on the left. To remove it, open the calendar’s settings and unsubscribe there.' },
        { q: 'Why can’t I find the secret address?', a: 'For work or school accounts, the administrator may not allow sharing, according to Google.' }
      ],
      cta: 'Got an ICS file? Look inside'
    }
  },

  // ------------------------------------------------------------------ ICS in Excel
  toExcel: {
    type: 'howto',
    published: '2026-12-30',
    updated: '2026-12-30',
    checked: '2026-12-30',
    figures: [],
    tested: { de: '<p>Automatische Tests wandeln erfundene Kalender um und lesen die Excel-Datei wieder ein: Datum, Ortszeit, mehrtägige Termine und Wiederholungen stimmen. Ein Browser-Test prüft, dass dabei nichts ins Internet geht.</p>', en: '<p>Automated tests convert invented calendars and read the Excel file back in: dates, local times, multi-day events and repeats are correct. A browser test checks that nothing is sent to the internet.</p>', files: ['tests/unit/ics-to-xlsx.test.ts', 'tests/e2e/tool.spec.ts'] },
    sources: ['rfc5545', 'gexport'],
    related: ['gexport', 'excel', 'convert', 'open'],
    de: {
      title: 'ICS in Excel umwandeln: kostenlos, ohne Upload',
      description: 'ICS-Datei in Excel umwandeln: Datei auswählen, fertige Excel-Tabelle herunterladen. Kostenlos, ohne Anmeldung und ohne Upload.',
      h1: 'ICS-Datei in Excel umwandeln',
      crumb: 'ICS in Excel',
      teaser: 'Datei rein, Excel-Tabelle raus',
      answer: '<strong>Wähle deine ICS-Datei aus, und du bekommst sofort eine Excel-Tabelle mit allen Terminen.</strong> Jeder Termin steht in einer Zeile, sortiert nach Datum. Der ZIP-Export aus Google Kalender geht auch.',
      stepsTitle: 'So geht es',
      steps: [
        { name: 'Datei auswählen', text: 'ICS-Datei, mehrere ICS-Dateien oder das ZIP aus Google Kalender.' },
        { name: 'Excel-Datei öffnen', text: 'Der Browser lädt termine.xlsx herunter. Sie öffnet sich in Excel, Google Sheets, Numbers und LibreOffice.' }
      ],
      sections: [
        { h2: 'Das steht in der Tabelle', html: '<div class="table-wrap"><table><thead><tr><th>Spalte</th><th>Inhalt</th></tr></thead><tbody><tr><td>Titel, Ort, Beschreibung</td><td>wie im Kalender</td></tr><tr><td>Beginn, Ende</td><td>als echtes Excel-Datum, zum Sortieren und Filtern</td></tr><tr><td>Uhrzeit, Uhrzeit Ende</td><td>Ortszeit des Kalenders, leer bei ganztägigen Terminen</td></tr><tr><td>Kalender</td><td>Name des Kalenders, wenn die Datei mehrere enthält</td></tr><tr><td>Wiederholung</td><td>zum Beispiel „jährlich“</td></tr></tbody></table></div><p>Eine Serie steht in einer Zeile mit ihrem ersten Termin, nicht einmal pro Wiederholung.</p>' },
        { h2: 'Nur bestimmte Termine nach Excel', html: '<p>Sortiere oder filtere die Tabelle in Excel. Willst du vorher Kalender oder Jahre auswählen, öffne die Datei im {tool|ICS Editor} und speichere erst die Auswahl. Den umgekehrten Weg zeigt {excel|Excel in den Kalender}.</p>' }
      ],
      faq: [
        { q: 'Wie bekomme ich meinen Google Kalender in Excel?', a: 'Exportiere ihn am Computer: Einstellungen, dann „Importieren & Exportieren“, dann „Exportieren“. Das ZIP wählst du hier aus, ohne es zu entpacken.' },
        { q: 'Kann Excel ICS-Dateien direkt öffnen?', a: 'Du siehst dann nur den Rohtext mit Zeilen wie DTSTART und SUMMARY. Eine Tabelle entsteht erst durch das Umwandeln.' }
      ],
      cta: 'ICS in Excel umwandeln'
    },
    en: {
      title: 'ICS to Excel Converter: Free, Online, No Upload',
      description: 'Convert an ICS file to Excel: choose the file and download a finished spreadsheet. Free, no sign-up, and your file is never uploaded.',
      h1: 'ICS to Excel converter',
      crumb: 'ICS to Excel',
      teaser: 'Calendar file in, spreadsheet out',
      answer: '<strong>Choose your ICS file and you get an Excel spreadsheet with all events right away.</strong> Each event is one row, sorted by date. The ZIP export from Google Calendar works too.',
      stepsTitle: 'How it works',
      steps: [
        { name: 'Choose the file', text: 'An ICS file, several ICS files or the ZIP from Google Calendar.' },
        { name: 'Open the spreadsheet', text: 'Your browser downloads events.xlsx. It opens in Excel, Google Sheets, Numbers and LibreOffice.' }
      ],
      sections: [
        { h2: 'What’s in the spreadsheet', html: '<div class="table-wrap"><table><thead><tr><th>Column</th><th>Content</th></tr></thead><tbody><tr><td>Title, location, description</td><td>as in the calendar</td></tr><tr><td>Start, end</td><td>as real Excel dates, so you can sort and filter</td></tr><tr><td>Start time, end time</td><td>local time of the calendar, empty for all-day events</td></tr><tr><td>Calendar</td><td>the calendar’s name if the file contains several</td></tr><tr><td>Repeats</td><td>for example “yearly”</td></tr></tbody></table></div><p>A series is one row with its first event, not one row per repeat.</p>' },
        { h2: 'Only some events to Excel', html: '<p>Sort or filter the spreadsheet in Excel. To pick calendars or years first, open the file in the {tool|ICS Editor} and save your selection. For the other direction, see {excel|Excel to calendar}.</p>' }
      ],
      faq: [
        { q: 'How do I get my Google Calendar into Excel?', a: 'Export it on a computer: Settings, then “Import & export”, then “Export”. Choose the ZIP here, you don’t need to unzip it.' },
        { q: 'Can Excel open ICS files directly?', a: 'You would only see the raw text with lines like DTSTART and SUMMARY. It becomes a table once it’s converted.' }
      ],
      cta: 'Convert ICS to Excel'
    }
  },

  // ------------------------------------------------------------------ ICS am Handy
  phone: {
    type: 'howto',
    published: '2026-12-30',
    updated: '2026-12-30',
    checked: '2026-12-30',
    figures: [{ name: 'mobile', de: 'Der ICS Editor am Handy: alle Termine der Datei als Liste (Beispieldaten).', en: 'The ICS Editor on a phone: every event in the file as a list (example data).' }],
    sources: ['iphoneMail', 'iphoneSub', 'import'],
    related: ['open', 'ics', 'subscribe', 'create'],
    de: {
      title: 'ICS-Datei auf iPhone und Android in den Kalender',
      description: 'ICS-Datei am Handy in den Kalender übernehmen: am iPhone über die Mail-App, bei Android am besten über den Computer. Mit Hilfe bei Problemen.',
      h1: 'ICS-Datei auf iPhone und Android importieren',
      crumb: 'ICS am Handy',
      teaser: 'iPhone, Android und Samsung',
      answer: '<strong>Am iPhone schickst du dir die ICS-Datei per E-Mail und öffnest sie in der Mail-App von Apple.</strong> Auf Android kann die App von Google Kalender keine Dateien importieren. Dort machst du es einmal am Computer, danach stehen die Termine auch auf dem Handy.',
      stepsTitle: 'iPhone und iPad',
      steps: [
        { name: 'Datei per E-Mail schicken', text: 'Häng die ICS-Datei an eine E-Mail an dich selbst.' },
        { name: 'In Apples Mail-App öffnen', text: 'Nimm die App „Mail“ und tipp auf den Anhang. Apple nennt genau diesen Weg für den Import.' },
        { name: 'Termine hinzufügen', text: 'Bestätige das Hinzufügen und wähl den Kalender aus.' }
      ],
      sections: [
        { h2: 'Android mit Google Kalender', html: '<ol><li>Öffne <strong>calendar.google.com</strong> am Computer.</li><li>Zahnrad → „Einstellungen“ → „Importieren &amp; Exportieren“, dann die Datei auswählen und importieren.</li><li>Öffne die App am Handy. Mit demselben Google-Konto erscheinen die Termine dort nach dem Abgleich.</li></ol><p>Die Datei darf höchstens 1 MB groß sein. Größere {tooLarge|teilst du vorher auf}.</p>' },
        { h2: 'Samsung Kalender', html: '<p>Auf Samsung-Handys wird beim Antippen der Datei oft der Samsung Kalender angeboten. So berichten es Nutzer, eine Anleitung von Samsung haben wir dazu nicht gefunden. Probier es deshalb zuerst mit einer Datei mit einem einzigen Termin aus. Achte darauf, in welches Konto gespeichert wird, sonst fehlen die Termine auf anderen Geräten.</p>' },
        { h2: 'Datei nur ansehen', html: '<p>Willst du nur wissen, was in der Datei steht? Öffne sie im {tool|ICS Editor}. Das klappt auf jedem Handy im Browser und ändert keinen Kalender.</p>' },
        { h2: 'Du hast einen Link statt einer Datei?', html: '<p>Dann ist ein Abo besser. Am iPhone: Kalender-App → „Kalender“ → „Kalender hinzufügen“ → „Kalenderabonnement hinzufügen“ und den Link einfügen. Für Google gilt: {subscribe|Kalender abonnieren} geht nur am Computer.</p>' }
      ],
      faq: [
        { q: 'Warum passiert am iPhone beim Antippen nichts?', a: 'Aus Apps wie Gmail oder WhatsApp wird das Hinzufügen nicht immer angeboten. Schick dir die Datei per E-Mail und öffne sie in Apples App „Mail“.' },
        { q: 'Warum sagt Android, dass es die Datei nicht öffnen kann?', a: 'Dann ist keine App installiert, die ICS-Dateien annimmt. Google Kalender importiert laut Google nur am Computer.' }
      ],
      cta: 'ICS-Datei hier ansehen'
    },
    en: {
      title: 'Add an ICS File to Your iPhone or Android Calendar',
      description: 'Add an ICS file to your phone’s calendar: on iPhone through the Mail app, on Android best through a computer. With help if it doesn’t work.',
      h1: 'Import an ICS file on iPhone and Android',
      crumb: 'ICS on phones',
      teaser: 'iPhone, Android and Samsung',
      answer: '<strong>On an iPhone, email the ICS file to yourself and open it in Apple’s Mail app.</strong> On Android, the Google Calendar app can’t import files. Do it once on a computer and the events show up on your phone as well.',
      stepsTitle: 'iPhone and iPad',
      steps: [
        { name: 'Email the file', text: 'Attach the ICS file to an email to yourself.' },
        { name: 'Open it in Apple’s Mail app', text: 'Use the “Mail” app and tap the attachment. This is the way Apple describes for importing.' },
        { name: 'Add the events', text: 'Confirm adding them and choose the calendar.' }
      ],
      sections: [
        { h2: 'Android with Google Calendar', html: '<ol><li>Open <strong>calendar.google.com</strong> on a computer.</li><li>Gear icon → “Settings” → “Import &amp; export”, then select the file and import it.</li><li>Open the app on your phone. With the same Google account, the events appear there after syncing.</li></ol><p>The file can be at most 1 MB. {tooLarge|Split larger files} first.</p>' },
        { h2: 'Samsung Calendar', html: '<p>On Samsung phones, tapping the file often offers Samsung Calendar. That is what users report, we found no instructions from Samsung. So try it with a file that has a single event first. Check which account the events are saved to, otherwise they will be missing on your other devices.</p>' },
        { h2: 'Just view the file', html: '<p>Only want to know what is in the file? Open it in the {tool|ICS Editor}. That works in the browser on any phone and doesn’t change any calendar.</p>' },
        { h2: 'Got a link, not a file?', html: '<p>Then a subscription is better. On iPhone: Calendar app → “Calendars” → “Add Calendar” → “Add Subscription Calendar”, then paste the link. For Google, {subscribe|subscribing to a calendar} only works on a computer.</p>' }
      ],
      faq: [
        { q: 'Why does nothing happen when I tap the file on my iPhone?', a: 'Apps such as Gmail or WhatsApp don’t always offer to add the events. Email the file to yourself and open it in Apple’s “Mail” app.' },
        { q: 'Why does Android say it can’t open the file?', a: 'Then no installed app accepts ICS files. According to Google, Google Calendar only imports on a computer.' }
      ],
      cta: 'View your ICS file here'
    }
  },

  // ------------------------------------------------------------------ Thunderbird
  thunderbird: {
    type: 'howto',
    published: '2026-12-30',
    updated: '2026-12-30',
    checked: '2026-12-30',
    figures: [{ name: 'range', de: 'Kalender aus Thunderbird zu groß für Google? Das Werkzeug teilt ihn in Dateien unter 1 MB (Beispieldaten).', en: 'Thunderbird calendar too large for Google? The tool splits it into files under 1 MB (example data).' }],
    sources: ['thunderbird', 'import', 'icalAddress'],
    related: ['ics', 'subscribe', 'toOutlook', 'tooLarge'],
    de: {
      title: 'Thunderbird-Kalender: ICS importieren und exportieren',
      description: 'ICS-Datei in den Thunderbird-Kalender importieren oder deinen Kalender als ICS exportieren, zum Beispiel für Google Kalender. Kurz erklärt.',
      h1: 'ICS-Datei in Thunderbird importieren und exportieren',
      crumb: 'Thunderbird',
      teaser: 'ICS importieren, exportieren, zu Google umziehen',
      answer: '<strong>In Thunderbird findest du beides im Menü „Termine und Aufgaben“: „Importieren…“ holt eine ICS-Datei herein, „Exportieren…“ speichert einen Kalender als Datei.</strong> Siehst du keine Menüleiste, drück unter Windows und Linux die Alt-Taste.',
      stepsTitle: 'ICS-Datei importieren',
      steps: [
        { name: 'Menü öffnen', text: '„Termine und Aufgaben“ → „Importieren…“ wählen.' },
        { name: 'Datei auswählen', text: 'Die ICS-Datei auf deinem Computer öffnen.' },
        { name: 'Kalender wählen', text: 'Thunderbird fragt, in welchen Kalender die Einträge sollen. Leg vorher einen eigenen an, dann kannst du ihn bei Bedarf wieder löschen.' }
      ],
      sections: [
        { h2: 'Thunderbird-Kalender zu Google umziehen', html: '<ol><li>In Thunderbird „Termine und Aufgaben“ → „Exportieren…“ wählen und den Kalender als ICS-Datei speichern.</li><li>Die Datei im {tool|ICS Editor} prüfen. Ist sie größer als 1 MB, {tooLarge|teilt er sie auf}.</li><li>Am Computer {ics|in Google Kalender importieren}.</li></ol>' },
        { h2: 'Google Kalender in Thunderbird anzeigen', html: '<p>Hier ist ein Abo besser als eine Datei, weil Änderungen nachkommen. Kopiere in Google die Privatadresse deines Kalenders ({subscribe|so findest du sie}). In Thunderbird wählst du „Kalender hinzufügen…“, dann einen Kalender im Netzwerk, und fügst die Adresse ein. Du kannst die Termine dort ansehen, aber nicht ändern.</p>' },
        { h2: 'Wenn der Import scheitert', html: '<ul><li><strong>„Es gibt keine importierbaren Einträge in der Datei“:</strong> Die Datei ist leer oder enthält keine Termine. {open|Öffne sie} im ICS Editor und sieh nach.</li><li><strong>Einige Einträge fehlen:</strong> Thunderbird nennt die Zahl der Einträge, die nicht importiert wurden. Öffne die Datei im ICS Editor, speichere sie neu und versuch es noch einmal in einem leeren Kalender.</li></ul>' }
      ],
      faq: [
        { q: 'Kann ich in einen bestehenden Kalender importieren?', a: 'Ja, Thunderbird fragt beim Import nach dem Kalender. Rückgängig machen ist leichter, wenn du einen neuen anlegst.' },
        { q: 'Habt ihr das getestet?', a: 'Die Menünamen haben wir am 30. Dezember 2026 im offenen Quellcode von Thunderbird nachgelesen. Mit einer echten Thunderbird-Datei haben wir noch nicht getestet.' }
      ],
      cta: 'ICS-Datei prüfen oder aufteilen'
    },
    en: {
      title: 'Thunderbird Calendar: Import and Export ICS Files',
      description: 'Import an ICS file into the Thunderbird calendar, or export your calendar as ICS, for example to move to Google Calendar. Short and simple.',
      h1: 'Import and export ICS files in Thunderbird',
      crumb: 'Thunderbird',
      teaser: 'Import, export, move to Google',
      answer: '<strong>Both are in Thunderbird’s “Events and Tasks” menu: “Import…” brings in an ICS file, “Export…” saves a calendar as a file.</strong> If you don’t see a menu bar, press the Alt key on Windows and Linux.',
      stepsTitle: 'Import an ICS file',
      steps: [
        { name: 'Open the menu', text: 'Choose “Events and Tasks” → “Import…”.' },
        { name: 'Select the file', text: 'Open the ICS file from your computer.' },
        { name: 'Choose a calendar', text: 'Thunderbird asks which calendar the items should go to. Create a separate one first, then you can delete it again if needed.' }
      ],
      sections: [
        { h2: 'Move a Thunderbird calendar to Google', html: '<ol><li>In Thunderbird, choose “Events and Tasks” → “Export…” and save the calendar as an ICS file.</li><li>Check the file in the {tool|ICS Editor}. If it is larger than 1 MB, {tooLarge|it splits the file}.</li><li>On a computer, {ics|import it into Google Calendar}.</li></ol>' },
        { h2: 'Show your Google Calendar in Thunderbird', html: '<p>A subscription beats a file here, because changes keep coming in. In Google, copy your calendar’s secret address ({subscribe|here’s where it is}). In Thunderbird, choose “Add Calendar…”, then a calendar on the network, and paste the address. You can view the events there but not change them.</p>' },
        { h2: 'If the import fails', html: '<ul><li><strong>Thunderbird finds nothing to import:</strong> the file is empty or has no events. {open|Open it} in the ICS Editor and have a look.</li><li><strong>Some items are missing:</strong> Thunderbird tells you how many items failed to import. Open the file in the ICS Editor, save it again and retry in an empty calendar.</li></ul>' }
      ],
      faq: [
        { q: 'Can I import into an existing calendar?', a: 'Yes, Thunderbird asks for the calendar when importing. Undoing it is easier if you create a new one.' },
        { q: 'Have you tested this?', a: 'We checked the menu names in Thunderbird’s open source code on 30 December 2026. We haven’t tested with a real Thunderbird file yet.' }
      ],
      cta: 'Check or split your ICS file'
    }
  },

  // ------------------------------------------------------------------ CSV-Vorlage
  csvTemplate: {
    type: 'howto',
    published: '2026-12-30',
    updated: '2026-12-30',
    checked: '2026-12-30',
    figures: [{ name: 'csv', de: 'Eigene Liste statt Vorlage: Das Werkzeug speichert sie mit „CSV für Excel“ in genau diesem Format (Beispieldaten).', en: 'Your own list instead of the template: the tool saves it in exactly this format with “CSV for Excel” (example data).' }],
    tested: { de: '<p>Ein automatischer Test erzeugt die Vorlage, prüft die Spaltennamen gegen Googles Liste und liest die Datei wieder ein: ein Termin, richtiger Titel, richtiges Datum, richtige Uhrzeit.</p>', en: '<p>An automated test creates the template, checks the column names against Google’s list and reads the file back in: one event with the right title, date and time.</p>', files: ['tests/unit/table.test.ts'] },
    sources: ['import', 'problems'],
    related: ['create', 'importFails', 'excel', 'convert', 'ics'],
    de: {
      title: 'Google Kalender CSV-Vorlage: kostenlos herunterladen',
      description: 'CSV-Vorlage für den Import in Google Kalender: herunterladen, ausfüllen, importieren. Mit allen Spalten, Datumsformat und Beispiel.',
      h1: 'CSV-Vorlage für Google Kalender',
      crumb: 'CSV-Vorlage',
      teaser: 'Herunterladen, ausfüllen, importieren',
      answer: '<strong><a href="/ics-editor/google-kalender-vorlage.csv" download>CSV-Vorlage herunterladen</a>, deine Termine eintragen, importieren.</strong> Die Datei hat die neun englischen Spaltennamen, die Google verlangt, und eine Beispielzeile. Pflicht sind nur „Subject“ (Titel) und „Start Date“ (Datum).',
      stepsTitle: 'So füllst du die Vorlage aus',
      steps: [
        { name: 'Vorlage öffnen', text: 'Am einfachsten in Google Sheets. Die erste Zeile mit den Spaltennamen bleibt, wie sie ist.' },
        { name: 'Termine eintragen', text: 'Eine Zeile pro Termin. Das Datum steht wie in Googles Beispiel als Monat/Tag/Jahr: Der 30. Mai 2020 ist 05/30/2020. Die Beispielzeile löschst du.' },
        { name: 'Als CSV speichern und importieren', text: 'Mit Komma als Trennzeichen speichern. Dann in Google Kalender am Computer: Einstellungen → Importieren & Exportieren → Datei auswählen → Importieren.' }
      ],
      sections: [
        { h2: 'Alle Spalten der Vorlage', html: '<div class="table-wrap"><table><thead><tr><th>Spalte</th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody><tr><td><code>Subject</code></td><td>Titel, Pflicht</td><td>Final exam</td></tr><tr><td><code>Start Date</code></td><td>erster Tag, Pflicht</td><td>05/30/2020</td></tr><tr><td><code>Start Time</code></td><td>Beginn</td><td>10:00 AM</td></tr><tr><td><code>End Date</code></td><td>letzter Tag</td><td>05/30/2020</td></tr><tr><td><code>End Time</code></td><td>Ende</td><td>1:00 PM</td></tr><tr><td><code>All Day Event</code></td><td>ganztägig?</td><td><code>True</code> oder <code>False</code></td></tr><tr><td><code>Description</code></td><td>Beschreibung</td><td>freier Text</td></tr><tr><td><code>Location</code></td><td>Ort</td><td>"Columbia, Schermerhorn 614"</td></tr><tr><td><code>Private</code></td><td>privat?</td><td><code>True</code> oder <code>False</code></td></tr></tbody></table></div><p>Die Spaltennamen müssen englisch bleiben. Steht in einem Text ein Komma, gehört er in Anführungszeichen, wie beim Ort im Beispiel. Google Sheets erledigt das beim Speichern selbst.</p>' },
        { h2: 'Du hast schon eine Liste?', html: '<p>Dann brauchst du die Vorlage nicht. Zieh deine CSV- oder Excel-Datei in den {tool|ICS Editor}: Er erkennt deutsche Spaltennamen, Semikolon und Daten wie 30.05.2020 und speichert alles im Google-Format. Für jährliche Termine nimm {excel|die Geburtstagsliste}, denn Google macht aus Serien in einer CSV einzelne Termine.</p>' }
      ],
      faq: [
        { q: 'Welche Spalten sind Pflicht?', a: 'Laut Google nur „Subject“ und „Start Date“. Alle anderen Spalten sind freiwillig.' },
        { q: 'Wie trage ich einen ganztägigen Termin ein?', a: 'In „All Day Event“ steht True. Die Uhrzeiten lässt du leer.' },
        { q: 'Kann ich deutsche Spaltennamen verwenden?', a: 'Nein, Google verlangt englische. Der ICS Editor übersetzt deutsche Spaltennamen aber automatisch.' }
      ],
      cta: 'Eigene Liste ins Google-Format umwandeln'
    },
    en: {
      title: 'Google Calendar CSV Template: Free Download',
      description: 'CSV template for importing into Google Calendar: download it, fill it in, import it. With every column, the date format and an example.',
      h1: 'CSV template for Google Calendar',
      crumb: 'CSV template',
      teaser: 'Download, fill in, import',
      answer: '<strong><a href="/ics-editor/google-kalender-vorlage.csv" download>Download the CSV template</a>, enter your events and import it.</strong> The file has the nine column names Google expects and one example row. Only “Subject” (title) and “Start Date” are required.',
      stepsTitle: 'How to fill in the template',
      steps: [
        { name: 'Open the template', text: 'Google Sheets is the easiest choice. Leave the first row with the column names as it is.' },
        { name: 'Enter your events', text: 'One row per event. Write dates as month/day/year, as in Google’s example: 30 May 2020 is 05/30/2020. Delete the example row.' },
        { name: 'Save as CSV and import', text: 'Save it with commas as separators. Then in Google Calendar on a computer: Settings → Import & export → select the file → Import.' }
      ],
      sections: [
        { h2: 'Every column in the template', html: '<div class="table-wrap"><table><thead><tr><th>Column</th><th>Meaning</th><th>Example</th></tr></thead><tbody><tr><td><code>Subject</code></td><td>title, required</td><td>Final exam</td></tr><tr><td><code>Start Date</code></td><td>first day, required</td><td>05/30/2020</td></tr><tr><td><code>Start Time</code></td><td>start</td><td>10:00 AM</td></tr><tr><td><code>End Date</code></td><td>last day</td><td>05/30/2020</td></tr><tr><td><code>End Time</code></td><td>end</td><td>1:00 PM</td></tr><tr><td><code>All Day Event</code></td><td>all day?</td><td><code>True</code> or <code>False</code></td></tr><tr><td><code>Description</code></td><td>notes</td><td>free text</td></tr><tr><td><code>Location</code></td><td>place</td><td>"Columbia, Schermerhorn 614"</td></tr><tr><td><code>Private</code></td><td>private?</td><td><code>True</code> or <code>False</code></td></tr></tbody></table></div><p>The column names have to stay in English. If a text contains a comma, put it in quotation marks, like the location in the example. Google Sheets does this for you when saving.</p>' },
        { h2: 'Already have a list?', html: '<p>Then you don’t need the template. Drop your CSV or Excel file into the {tool|ICS Editor}: it recognises other column names, semicolons and dates like 30.05.2020 and saves everything in Google’s format. For yearly events, use {excel|the birthday list}, because Google turns series in a CSV into single events.</p>' }
      ],
      faq: [
        { q: 'Which columns are required?', a: 'According to Google, only “Subject” and “Start Date”. All other columns are optional.' },
        { q: 'How do I enter an all-day event?', a: 'Put True in “All Day Event” and leave the times empty.' },
        { q: 'Can I use column names in another language?', a: 'No, Google requires English ones. The ICS Editor translates German column names automatically.' }
      ],
      cta: 'Convert your own list to Google’s format'
    }
  }
};

/** Jüngste inhaltliche Änderung und jüngste Quellenprüfung der ganzen Website – für llms.txt und Volltext, nie von Hand pflegen */
const maxIso = (xs: string[]) => xs.slice().sort().at(-1)!;
export const LATEST = {
  updated: maxIso([...Object.values(GUIDES).map((d) => d.updated), ...Object.values(PAGE_UPDATED)]),
  checked: maxIso(Object.values(GUIDES).map((d) => d.checked ?? (d.published > STAND.iso ? d.published : STAND.iso)))
};
