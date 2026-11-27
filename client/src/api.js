// Public portfolio demo. No credentials, network calls or shared user database.
import { applicationInput } from './guest/validation.js';
import { sampleApplications } from './guest/samples.js';
const KEY = 'shortlist.guest.v1';
function fail(message, status = 400) {
  throw Object.assign(new Error(message), { status });
}
function makeItem(body, is_sample = false) {
  const now = new Date().toISOString();
  return { ...applicationInput(body), id: crypto.randomUUID(), is_sample, created_at: now, updated_at: now };
}
function samples() { return sampleApplications().map(body => makeItem(body, true)); }
function write(items) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); }
  catch { fail('Could not save to this browser. Enable site storage or free some space.'); }
}
function read() {
  let raw;
  try { raw = localStorage.getItem(KEY); }
  catch { fail('Browser storage is unavailable. Enable site storage to use the demo.'); }
  if (raw === null) {
    const initial = samples();
    write(initial);
    return initial;
  }
  try {
    const items = JSON.parse(raw);
    if (!Array.isArray(items)) throw new Error();
    return items;
  } catch { fail('Saved demo data could not be read. Export or clear the site data in your browser before retrying.'); }
}
export async function api(path, { method = 'GET', body } = {}) {
  const items = read();
  if (path === '/applications') {
    if (method === 'GET') return items;
    if (method === 'POST') {
      const item = makeItem(body);
      write([item, ...items]);
      return item;
    }
  }
  if (path === '/applications/samples') {
    if (method === 'POST') {
      if (items.length) fail('Samples can only be added to an empty workspace.', 409);
      write(samples());
      return { ok: true };
    }
    if (method === 'DELETE') {
      write(items.filter(a => !a.is_sample));
      return { ok: true };
    }
  }
  const match = path.match(/^\/applications\/([^/]+)$/);
  if (match) {
    const id = match[1];
    const current = items.find(a => a.id === id);
    if (!current) fail('Application not found.', 404);
    if (method === 'GET') return current;
    if (method === 'PUT') {
      const item = { ...current, ...applicationInput(body), updated_at: new Date().toISOString() };
      write(items.map(a => a.id === id ? item : a));
      return item;
    }
    if (method === 'DELETE') {
      write(items.filter(a => a.id !== id));
      return { ok: true };
    }
  }
  fail('This operation is unavailable in the demo.', 404);
}
