import { describe, expect, it } from 'vitest';
import ICAL from 'ical.js';
import { singleEventIcs } from '../../src/lib/single-event';

const read = (o: Partial<Parameters<typeof singleEventIcs>[0]>) => {
  const text = singleEventIcs({ title: 'Impfung Bello, Mimi; 2. Termin', date: '2026-07-31', start: '', end: '', place: '', ...o });
  return new ICAL.Event(new ICAL.Component(ICAL.parse(text)).getFirstSubcomponent('vevent')!);
};

describe('Einzelner Termin als ICS', () => {
  it('Uhrzeit, Ort und Sonderzeichen kommen unverändert an', () => {
    const e = read({ start: '09:30', end: '10:15', place: 'Raum 2, München' });
    expect(e.summary).toBe('Impfung Bello, Mimi; 2. Termin');
    expect(e.location).toBe('Raum 2, München');
    expect(e.startDate.toJSDate()).toEqual(new Date('2026-07-31T09:30'));
    expect(e.endDate.toJSDate()).toEqual(new Date('2026-07-31T10:15'));
  });
  it('ohne Ende eine Stunde, über Mitternacht am nächsten Tag', () => {
    expect(read({ start: '09:30' }).endDate.toJSDate()).toEqual(new Date('2026-07-31T10:30'));
    expect(read({ start: '22:00', end: '01:00' }).endDate.toJSDate()).toEqual(new Date('2026-08-01T01:00'));
  });
  it('ohne Beginn ganztägig, Ende ist der Folgetag', () => {
    const e = read({});
    expect(e.startDate.isDate).toBe(true);
    expect([e.startDate.toString(), e.endDate.toString()]).toEqual(['2026-07-31', '2026-08-01']);
  });
});
