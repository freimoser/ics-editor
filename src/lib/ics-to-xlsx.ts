// ICS → Excel-Tabelle: eine Zeile pro Termin, nach Datum sortiert. Für den Umwandler im Ratgeber „ICS in Excel“.
import type { IcsCalendar } from './ics';
import { DAY, wallParts } from './datetime';

const HEAD = {
  de: ['Titel', 'Beginn', 'Uhrzeit', 'Ende', 'Uhrzeit Ende', 'Ort', 'Beschreibung', 'Kalender', 'Wiederholung'],
  en: ['Title', 'Start', 'Start time', 'End', 'End time', 'Location', 'Description', 'Calendar', 'Repeats']
};
const FREQ: Record<'de' | 'en', Record<string, string>> = {
  de: { DAILY: 'täglich', WEEKLY: 'wöchentlich', MONTHLY: 'monatlich', YEARLY: 'jährlich' },
  en: { DAILY: 'daily', WEEKLY: 'weekly', MONTHLY: 'monthly', YEARLY: 'yearly' }
};
const p2 = (n: number) => String(n).padStart(2, '0');
/** writeXlsx macht aus TT.MM.JJJJ echte Excel-Datumswerte */
const date = (wall: number) => { const p = wallParts(wall); return `${p2(p.d)}.${p2(p.mo)}.${p.y}`; };
const time = (wall: number) => { const p = wallParts(wall); return `${p2(p.h)}:${p2(p.mi)}`; };
/** Excel erlaubt höchstens 32.767 Zeichen je Zelle */
const cell = (s: string) => s.slice(0, 32_000);

export function icsRows(calendars: IcsCalendar[], lang: 'de' | 'en'): string[][] {
  const rows = calendars.flatMap((c) => c.events.filter((e) => e.start).map((e) => {
    const s = e.start!, end = e.end?.wall ?? s.wall + (e.minutes ?? 0) * 60_000;
    // ganztägig: Das Ende in ICS ist der Tag nach dem letzten Tag
    const last = Math.max(s.wall, s.allDay ? end - DAY : end);
    const freq = /FREQ=([A-Z]+)/.exec(e.rrule ?? '')?.[1];
    return { at: s.wall, row: [cell(e.summary), date(s.wall), s.allDay ? '' : time(s.wall), date(last), s.allDay ? '' : time(last), cell(e.location), cell(e.description), cell(c.name), freq ? FREQ[lang][freq] ?? freq : ''] };
  }));
  return [HEAD[lang], ...rows.sort((a, b) => a.at - b.at).map((r) => r.row)];
}
