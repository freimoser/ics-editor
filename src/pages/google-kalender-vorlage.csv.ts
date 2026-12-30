// CSV-Vorlage zum direkten Herunterladen: dieselbe Datei wie im Werkzeug (nur Googles erfundenes Beispiel).
import { templateCsv } from '../lib/google-csv';

export function GET() {
  return new Response(templateCsv(), { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
