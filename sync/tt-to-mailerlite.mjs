// Ticket Tailor -> MailerLite (grupo «Regenera Deià · Newsletter»).
// Solo compradores con marketing_opt_in === true (consentimiento RGPD). Idempotente: MailerLite hace upsert.
// Uso: TT_API_KEY=... [ML_TOKEN=...] node tt-to-mailerlite.mjs [--dry] [--since=UNIX]
import { readFileSync } from 'node:fs';
const GROUP = '204374456182769097';
const dry = process.argv.includes('--dry');
const since = +(process.argv.find(a => a.startsWith('--since=')) || '--since=0').split('=')[1];
const TT = process.env.TT_API_KEY;
const ML = process.env.ML_TOKEN || readFileSync(new URL('.mailerlite-token', import.meta.url), 'utf8').trim();
if (!TT) { console.error('Falta TT_API_KEY'); process.exit(1); }
const ttAuth = 'Basic ' + Buffer.from(TT + ':').toString('base64');
let after = '', seen = new Set(), ok = 0, skipped = 0;
for (;;) {
  const u = `https://api.tickettailor.com/v1/orders?limit=100&status=completed${since ? `&created_at.gte=${since}` : ''}${after ? `&starting_after=${after}` : ''}`;
  const r = await fetch(u, { headers: { Authorization: ttAuth, Accept: 'application/json' } });
  if (!r.ok) throw new Error('Ticket Tailor ' + r.status);
  const j = await r.json();
  for (const o of j.data) {
    const b = o.buyer_details || {};
    const email = (b.email || '').trim().toLowerCase();
    if (!o.marketing_opt_in || !email || seen.has(email)) { skipped++; continue; }
    seen.add(email);
    if (dry) { ok++; continue; }
    const res = await fetch('https://connect.mailerlite.com/api/subscribers', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + ML, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, fields: { name: b.first_name || '', last_name: b.last_name || '' }, groups: [GROUP] })
    });
    if (res.ok) ok++; else console.error('ML', res.status, o.id);
  }
  if (!j.links?.next || !j.data.length) break;
  after = j.data[j.data.length - 1].id;
}
console.log(`${dry ? '[dry] ' : ''}añadidos/actualizados: ${ok}, omitidos (sin consentimiento o repetidos): ${skipped}`);
