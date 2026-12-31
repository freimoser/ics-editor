// Mehrere ICS-Dateien zu einer zusammenfügen. Für den Ratgeber „ICS-Dateien zusammenfügen“.
import type { IcsCalendar } from './ics';
import { CRLF, foldLine } from './text';

/** Termine mit derselben Kennung (UID, bei Serien zusätzlich RECURRENCE-ID) kommen nur einmal hinein. */
export function mergeIcs(calendars: IcsCalendar[]): { text: string; events: number; duplicates: number } {
  const zones = new Map<string, string[]>();
  const events = new Map<string, string[]>();
  let duplicates = 0;
  for (const c of calendars) {
    for (const z of c.timezones) {
      const id = z.find((l) => l.startsWith('TZID')) ?? z.join();
      if (!zones.has(id)) zones.set(id, z);
    }
    for (const e of c.events) {
      const key = e.uid ? `${e.uid}\n${e.recurrenceId ?? ''}` : `ohne-uid-${e.id}`;
      if (events.has(key)) duplicates++; else events.set(key, e.lines);
    }
  }
  const text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ICS Editor//freimoser.github.io//DE',
    ...[...zones.values()].flat(), ...[...events.values()].flat(), 'END:VCALENDAR', ''].map(foldLine).join(CRLF);
  return { text, events: events.size, duplicates };
}
