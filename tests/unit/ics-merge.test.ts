import { describe, expect, it } from 'vitest';
import ICAL from 'ical.js';
import { strToU8 } from 'fflate';
import { readIcsInputs } from '../../src/lib/input';
import { mergeIcs } from '../../src/lib/ics-merge';

const TZ = ['BEGIN:VTIMEZONE', 'TZID:Europe/Berlin', 'BEGIN:STANDARD', 'DTSTART:19701025T030000', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'END:STANDARD', 'END:VTIMEZONE'];
const ev = (uid: string, title: string, ...extra: string[]) => ['BEGIN:VEVENT', `UID:${uid}`, 'DTSTAMP:20270101T000000Z', 'DTSTART;TZID=Europe/Berlin:20270301T090000', `SUMMARY:${title}`, ...extra, 'END:VEVENT'];
const file = (name: string, ...events: string[][]) => ({ name, bytes: strToU8(['BEGIN:VCALENDAR', 'VERSION:2.0', ...TZ, ...events.flat(), 'END:VCALENDAR', ''].join('\r\n')) });

describe('ICS-Dateien zusammenfügen', () => {
  const r = mergeIcs(readIcsInputs([
    file('a.ics', ev('1', 'Übung mit einem sehr langen Titel, der in der Datei über mehrere Zeilen umbrochen werden muss'), ev('serie', 'Team', 'RRULE:FREQ=WEEKLY;COUNT=5')),
    file('b.ics', ev('1', 'Übung mit einem sehr langen Titel, der in der Datei über mehrere Zeilen umbrochen werden muss'), ev('2', 'Neu'), ev('serie', 'Team verschoben', 'RECURRENCE-ID;TZID=Europe/Berlin:20270308T090000'))
  ]).calendars);
  it('jeder Termin einmal, geänderte Serientermine bleiben, Zeitzone nur einmal', () => {
    expect(r).toMatchObject({ events: 4, duplicates: 1 });
    const cal = new ICAL.Component(ICAL.parse(r.text));
    expect(cal.getAllSubcomponents('vtimezone').length).toBe(1);
    expect(cal.getAllSubcomponents('vevent').map((e) => e.getFirstPropertyValue('summary'))).toEqual([expect.stringMatching(/^Übung.*muss$/), 'Team', 'Neu', 'Team verschoben']);
    expect(r.text).toContain('RRULE:FREQ=WEEKLY;COUNT=5');
  });
});
