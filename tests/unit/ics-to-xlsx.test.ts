import { describe, expect, it } from 'vitest';
import { strToU8 } from 'fflate';
import { readIcsInputs } from '../../src/lib/input';
import { icsRows } from '../../src/lib/ics-to-xlsx';
import { readXlsxRows, writeXlsx } from '../../src/lib/xlsx';

const ev = (...l: string[]) => ['BEGIN:VEVENT', 'DTSTAMP:20270101T000000Z', ...l, 'END:VEVENT'];
const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'X-WR-CALNAME:Praxis', 'X-WR-TIMEZONE:Europe/Berlin',
  ...ev('UID:1', 'DTSTART:20270701T080000Z', 'DTEND:20270701T093000Z', 'SUMMARY:=SUMME(1\\, 2)', 'LOCATION:Raum 1'),
  ...ev('UID:2', 'DTSTART;VALUE=DATE:20270301', 'DTEND;VALUE=DATE:20270303', 'SUMMARY:Urlaub'),
  ...ev('UID:3', 'DTSTART;VALUE=DATE:20260312', 'DTEND;VALUE=DATE:20260313', 'RRULE:FREQ=YEARLY', 'SUMMARY:Geburtstag Erika'),
  'END:VCALENDAR', ''].join('\r\n');

describe('ICS in Excel', () => {
  const rows = icsRows(readIcsInputs([{ name: 'a.ics', bytes: strToU8(ics) }]).calendars, 'de');
  it('eine Zeile pro Termin, sortiert, mit Ortszeit, letztem Tag und Wiederholung', () => {
    expect(rows.slice(1)).toEqual([
      ['Geburtstag Erika', '12.03.2026', '', '12.03.2026', '', '', '', 'Praxis', 'jährlich'],
      ['Urlaub', '01.03.2027', '', '02.03.2027', '', '', '', 'Praxis', ''],
      ['=SUMME(1, 2)', '01.07.2027', '10:00', '01.07.2027', '11:30', 'Raum 1', '', 'Praxis', '']
    ]);
  });
  it('ergibt eine lesbare Excel-Datei mit echten Datumswerten; Titel mit = bleiben Text', async () => {
    const back = await readXlsxRows(await writeXlsx(rows, 'Termine'));
    expect(back.length).toBe(4);
    expect(back[3].slice(0, 3)).toEqual(['=SUMME(1, 2)', '2027-07-01', '10:00']);
  });
});
