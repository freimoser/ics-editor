// Ein einzelner Termin als ICS-Datei – für das Formular im Ratgeber „ICS-Datei erstellen“.
import { CRLF, escapeText, foldLine } from './text';

export interface SingleEvent { title: string; date: string; start: string; end: string; place: string }

const compact = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');

/** Ohne Beginn: ganztägig. Ohne Ende: eine Stunde. Ende vor dem Beginn: am nächsten Tag. Zeiten gelten in der Zeitzone des Geräts. */
export function singleEventIcs(e: SingleEvent, now = new Date(), uid: string = crypto.randomUUID()): string {
  let when: string[];
  if (!e.start) {
    const next = new Date(e.date + 'T00:00:00Z');
    next.setUTCDate(next.getUTCDate() + 1);
    when = [`DTSTART;VALUE=DATE:${e.date.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${compact(next).slice(0, 8)}`];
  } else {
    const from = new Date(`${e.date}T${e.start}`);
    const to = e.end ? new Date(`${e.date}T${e.end}`) : new Date(from.getTime() + 3600_000);
    if (to <= from) to.setDate(to.getDate() + 1);
    when = [`DTSTART:${compact(from)}`, `DTEND:${compact(to)}`];
  }
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ICS Editor//freimoser.github.io//DE', 'BEGIN:VEVENT',
    `UID:${uid}`, `DTSTAMP:${compact(now)}`, ...when, `SUMMARY:${escapeText(e.title)}`,
    ...(e.place ? [`LOCATION:${escapeText(e.place)}`] : []), 'END:VEVENT', 'END:VCALENDAR', ''].map(foldLine).join(CRLF);
}
