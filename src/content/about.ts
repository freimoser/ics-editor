// Über-Seite: wer den ICS Editor baut, wie getestet wird, woher die Angaben stammen.
import { LEGAL } from '../config/legal';
import type { Lang } from '../i18n/routes';

export const ABOUT: Record<Lang, { title: string; description: string; h1: string; html: string }> = {
  de: {
    title: 'Über den ICS Editor: wer ihn baut und wie er testet',
    description: 'Wer hinter dem ICS Editor steht, wie das Werkzeug getestet wird, woher die Angaben zu Google Kalender stammen und wie es mit deinen Daten umgeht.',
    h1: 'Über den ICS Editor',
    html: `
<p class="answer">Der ICS Editor ist ein kostenloses Werkzeug von ${LEGAL.operator} aus München. Er entstand, weil große oder deutsche Kalenderdateien immer wieder am Import in Google Kalender scheitern und weil Praxen, Vereine und kleine Firmen ihre gemeinsamen Kalender beim Umzug auf eigene Konten aufteilen müssen.</p>
<h2>Wer dahintersteht</h2>
<p>${LEGAL.operator} arbeitet beruflich mit Daten und Automatisierung und baut daneben eigene Werkzeuge und Ratgeber, die ohne Konto und ohne Server auskommen. Der ICS Editor ist eines davon; die anderen stehen auf <a href="${LEGAL.website}" rel="noopener">freimoser.de</a>. Der Quellcode liegt öffentlich auf <a href="${LEGAL.repo}" rel="noopener">GitHub</a>. Dort kannst du jede Änderung und jeden automatischen Test nachlesen.</p>
<h2>Was das Werkzeug kann und was nicht</h2>
<p>Der ICS Editor liest ICS-Dateien, den ZIP-Export von Google Kalender sowie CSV- und Excel-Tabellen, zeigt alle Kalender und Termine, lässt sie bearbeiten, filtern und aufteilen und schreibt Dateien, die Google Kalender annimmt. Deinen Google Kalender bearbeitet er nicht direkt, denn er verbindet sich nicht mit deinem Google-Konto. Importieren musst du die Dateien selbst, am Computer.</p>
<h2>Wie getestet wird</h2>
<ul>
<li>Automatische Tests mit erzeugten Beispieldaten: deutsche Semikolon-CSV im Windows-Zeichensatz, Excel mit Datumswerten, eine 3-MB-Terminliste, fehlerhafte Zeilen, mehrdeutige Daten, Geburtstage am 29. Februar.</li>
<li>Jede erzeugte ICS-Datei wird mit einem unabhängigen iCalendar-Leser (ical.js) geprüft, jede Google-CSV gegen das Format aus Googles Hilfe.</li>
<li>Browser-Tests prüfen die Bedienung am Handy (360 px), mit der Tastatur und offline. Sie prüfen auch, dass beim Verarbeiten einer Datei keine einzige Netzwerkanfrage entsteht.</li>
<li>Zusätzlich lief ein echter Google-Kalender-Export einer Tierarztpraxis mit rund 27.000 Terminen durch das Werkzeug, ausgewertet nur lokal auf dem eigenen Rechner und ohne Namen. Die Kennzahlen stehen in den Ratgebern als Praxisbeispiel. Außerdem wurde ein exportierter Teil mit 999 Terminen am Computer in Google Kalender importiert: Google meldete „999 von 999 Terminen importiert“ (Oktober 2026, siehe {importParts|Kalender in Teilen importieren}).</li>
</ul>
<h2>Woher die Angaben stammen</h2>
<p>Alle Aussagen über Google Kalender (etwa die Grenze von 1 MB pro Datei) stammen aus der offiziellen Hilfe von Google und sind auf jeder Seite mit Datum verlinkt. Eigene Messungen sind als solche gekennzeichnet. Der Quellcode ist öffentlich: <a href="${LEGAL.repo}" rel="noopener">github.com/freimoser/ics-editor</a>.</p>
<h2>So entstehen die Ratgeber</h2>
<ul>
<li>Fakten stammen nur aus Herstellerquellen: Angaben zu Google Kalender aus der Google-Hilfe, zu Outlook aus dem Microsoft Support, zu Apple Kalender aus dem Apple Support, zum Dateiformat aus dem Standard RFC 5545. Jede Seite nennt ihre Quellen und das Prüfdatum.</li>
<li>Erfahrungsberichte sind gekennzeichnet: Was nur in Foren steht, heißt auch so und ist als Nutzerbeitrag verlinkt, nie als Aussage des Herstellers.</li>
<li>Zahlen wie „rund 350 Byte pro Termin“ stammen aus eigenen Messungen und stehen mit Monat dabei.</li>
<li>Jede Seite zeigt, wann sie zuletzt inhaltlich geändert wurde; dasselbe Datum steht in der Sitemap.</li>
<li>Hinweise auf Fehler per E-Mail werden geprüft und mit neuem Datum eingearbeitet.</li>
</ul>
<h2>Zuletzt geändert</h2>
<ul>
<li><strong>1. Januar 2027:</strong> Seitenaufrufe werden ohne Cookies gezählt (Cloudflare Web Analytics). In der <a href="../datenschutz/">Datenschutzerklärung</a> lässt sich das abschalten.</li>
<li><strong>30. Dezember 2026:</strong> neue Seiten zum direkten Loslegen: {create|ICS-Datei erstellen}, {toExcel|ICS in Excel umwandeln} und {csvTemplate|CSV-Vorlage}. Neue Ratgeber zu {toOutlook|Outlook}, {subscribe|Abonnieren}, {phone|iPhone und Android} und {thunderbird|Thunderbird}. Alle Ratgeber sind übersichtlicher.</li>
<li><strong>25. November 2026:</strong> neue und überarbeitete Bilder mit Beschreibung; jeder Ratgeber zeigt jetzt, wie wir ihn geprüft haben, mit Link zu den Tests. {outlook|Outlook} und {apple|Apple Kalender} erklären jetzt auch das dauerhafte Abo per Link statt eines einmaligen Imports; {dupes|doppelte Termine} beginnt mit der Ursachensuche; {open|ICS-Datei öffnen} hat einen Abschnitt zu Windows. Microsoft- und Apple-Quellen dafür neu geprüft.</li>
<li><strong>5. November 2026:</strong> neue Ratgeber {gexport|Google Kalender exportieren} (auch als Excel/CSV), {open|ICS-Datei öffnen} und {move|mehrere Termine verschieben}. Die Themen sind danach ausgewählt, wonach Menschen tatsächlich suchen.</li>
<li><strong>4. November 2026:</strong> alle Google-Quellen erneut geprüft. Google nennt beim Workspace-Limit von 100.000 neuen Terminen jetzt eine Erholungszeit von möglicherweise mehreren Monaten. Das steht jetzt in {limits|Grenzen} und {tooLarge|Datei zu groß}. Der Löschweg in {undo|Import rückgängig} heißt jetzt „Kalender entfernen“ → „Löschen“.</li>
<li><strong>26. Oktober 2026:</strong> neue Ratgeber zu {outlook|Outlook}, {apple|Apple Kalender} und {dupes|doppelten Terminen}, das {glossary|ICS-Glossar}, eine {guides|Ratgeber-Übersicht} und eine Faustregel in den {limits|Grenzen} (Termine pro 1 MB).</li>
<li><strong>14. Oktober 2026:</strong> Praxistest „In Teilen importieren“ und Hilfe zu „Fehler beim Löschen des Kalenders“.</li>
<li><strong>8. Oktober 2026:</strong> Start des ICS Editors mit den ersten Ratgebern.</li>
</ul>
<h2>Deine Daten</h2>
<p>Deine Dateien verlassen dein Gerät nicht. Es gibt keinen Server, der Dateien annimmt. Seitenaufrufe werden ohne Cookies gezählt (Cloudflare Web Analytics), Google Analytics läuft nur mit deiner Einwilligung. Deine Dateien werden dabei nie übertragen. Details stehen in der <a href="../datenschutz/">Datenschutzerklärung</a>.</p>
<h2>Kontakt</h2>
<p>Fehler gefunden oder eine Idee? Schreib an ${LEGAL.emailDisplay} oder über <a href="${LEGAL.linkedin}" rel="noopener">LinkedIn</a>. Weitere Angaben im <a href="../impressum/">Impressum</a>.</p>`
  },
  en: {
    title: 'About the ICS Editor: who builds it and how it’s tested',
    description: 'Who is behind the ICS Editor, how the tool is tested, where the Google Calendar facts come from and how it treats your data.',
    h1: 'About the ICS Editor',
    html: `
<p class="answer">The ICS Editor is a free tool by ${LEGAL.operator} from Munich, Germany. It exists because large or non-English calendar files keep failing to import into Google Calendar, and because practices, clubs and small businesses need to split shared calendars when moving to individual accounts.</p>
<h2>Who is behind it</h2>
<p>${LEGAL.operator} works with data and automation for a living and also builds tools and guides that need no account and no server. The ICS Editor is one of them; the others are listed on <a href="${LEGAL.website}" rel="noopener">freimoser.de</a>. The source code is public on <a href="${LEGAL.repo}" rel="noopener">GitHub</a>, where you can read every change and every automated test.</p>
<h2>What the tool does and what it doesn’t</h2>
<p>The ICS Editor reads ICS files, Google Calendar’s ZIP export and CSV or Excel spreadsheets, shows every calendar and event, lets you edit, filter and split them and writes files that Google Calendar accepts. It doesn’t edit your Google Calendar directly, because it never connects to your Google account. You import the files yourself, on a computer.</p>
<h2>How it’s tested</h2>
<ul>
<li>Automated tests with generated sample data: semicolon CSV in Windows encoding, Excel with date values, a 3 MB event list, broken rows, ambiguous dates, birthdays on 29 February.</li>
<li>Every generated ICS file is checked with an independent iCalendar reader (ical.js), every Google CSV against the format in Google’s help.</li>
<li>Browser tests check use on phones (360 px), by keyboard and offline. They also check that processing a file causes no network request at all.</li>
<li>A real Google Calendar export of a veterinary practice with about 27,000 events also went through the tool, analysed only locally and without names. Its key figures appear in the guides as a real-world example. We also imported an exported part with 999 events into Google Calendar on a computer: Google reported 999 of 999 events imported (October 2026, see {importParts|import a calendar in parts}).</li>
</ul>
<h2>Where the facts come from</h2>
<p>Every statement about Google Calendar (such as the 1 MB limit per file) comes from Google’s official help and is linked with a date on each page. Our own measurements are marked as such. The source code is public: <a href="${LEGAL.repo}" rel="noopener">github.com/freimoser/ics-editor</a>.</p>
<h2>How the guides are made</h2>
<ul>
<li>Facts come only from vendor sources: statements about Google Calendar from Google’s help, about Outlook from Microsoft Support, about Apple Calendar from Apple Support, about the file format from the RFC 5545 standard. Every page lists its sources and the date they were checked.</li>
<li>User reports are labelled: anything that only appears in forums is called that and linked as user content, never as a statement by the vendor.</li>
<li>Numbers such as “about 350 bytes per event” come from our own measurements and carry the month.</li>
<li>Every page shows when its content last changed; the same date is in the sitemap.</li>
<li>Reports of errors by email are checked and worked in with a new date.</li>
</ul>
<h2>Recent changes</h2>
<ul>
<li><strong>1 January 2027:</strong> page views are counted without cookies (Cloudflare Web Analytics). You can turn this off in the <a href="../privacy/">privacy policy</a>.</li>
<li><strong>30 December 2026:</strong> new pages to get started right away: {create|create an ICS file}, {toExcel|ICS to Excel} and {csvTemplate|CSV template}. New guides on {toOutlook|Outlook}, {subscribe|subscribing}, {phone|iPhone and Android} and {thunderbird|Thunderbird}. All guides are easier to scan.</li>
<li><strong>25 November 2026:</strong> new and revised screenshots with descriptions; every guide now shows how we checked it, with a link to the tests. {outlook|Outlook} and {apple|Apple Calendar} now also explain subscribing by link instead of a one-off import; {dupes|duplicate events} starts with finding the cause; {open|open an ICS file} has a Windows section. Microsoft and Apple sources checked again for this.</li>
<li><strong>5 November 2026:</strong> new guides {gexport|export Google Calendar} (including Excel/CSV), {open|open an ICS file} and {move|move multiple events}, chosen by what people actually search for.</li>
<li><strong>4 November 2026:</strong> all Google sources checked again. For the Workspace limit of 100,000 new events, Google now states a recovery time of possibly several months. This is now in {limits|limits} and {tooLarge|file too large}. The delete path in {undo|undo an import} is now “Remove calendar” → “Delete”.</li>
<li><strong>26 October 2026:</strong> new guides on {outlook|Outlook}, {apple|Apple Calendar} and {dupes|duplicate events}, the {glossary|ICS glossary}, a {guides|guides overview} and a rule of thumb in the {limits|limits} (events per 1 MB).</li>
<li><strong>14 October 2026:</strong> field test “import in parts” and help with “the calendar couldn’t be deleted”.</li>
<li><strong>8 October 2026:</strong> launch of the ICS Editor with the first guides.</li>
</ul>
<h2>Your data</h2>
<p>Your files never leave your device. There is no server that accepts files. Page views are counted without cookies (Cloudflare Web Analytics); Google Analytics only runs with your consent. Your files are never sent either way. Details are in the <a href="../privacy/">privacy policy</a>.</p>
<h2>Contact</h2>
<p>Found a bug or have an idea? Write to ${LEGAL.emailDisplay} or via <a href="${LEGAL.linkedin}" rel="noopener">LinkedIn</a>. More in the <a href="../legal-notice/">legal notice</a>.</p>`
  }
};
