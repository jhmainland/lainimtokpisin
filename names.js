// Usernames, shared by every course: one username, with each course's progress kept apart under it, so that it follows a learner from phone to laptop.
// The same file is in the lainimtokpisin and frenchforjesse repositories. Change both together.
// Progress is kept in a free Firebase project (Cloud Firestore). Both values below are public by design; the database's own rules (tools/firestore.rules
// in frenchforjesse) decide what they allow. Never put a private or service-account key here. If they are emptied, usernames are hidden and progress stays on the device.
var CLOUD = window.CLOUD || { project: "pacific-languages", key: "AIzaSyDUrxBeAdPPkqpacSmAZUD138XQbNRXhB8" };
var NAMES = (() => {
  // Each course: its field in the database, and where it saves on the device. The courses share one web address, so they can see each other's.
  const KEYS = { fr: "fr-jesse-1", tpi: "bilum-tp-1", tpi_fr: "lainim-fr-1" }, WHO = "pacific-name";
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || "null") } catch (e) { return null } }, set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };
  const id = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30);
  const url = n => `https://firestore.googleapis.com/v1/projects/${CLOUD.project}/databases/(default)/documents/learners/${id(n)}?key=${CLOUD.key}`;
  const on = !!(CLOUD.project && CLOUD.key) && !window.claude?.use && (location.protocol !== "file:" || !!CLOUD.test);
  // Only finished work travels: half-typed answers stay on the device.
  const part = s => s && { ...(s.v ? { v: s.v } : {}), ...(s.ord ? { ord: s.ord } : {}), done: s.done || {}, les: s.les || {}, results: (s.results || []).slice(0, 30), ...(s.rw ? { rw: s.rw } : {}) };
  const some = p => p && (Object.keys(p.done).length || Object.keys(p.les).length || p.results.length || Object.keys(p.rw || {}).length);
  const same = (a, b) => { const f = x => x && typeof x === "object" ? Array.isArray(x) ? x.map(f) : Object.keys(x).sort().map(k => [k, f(x[k])]) : x; return JSON.stringify(f(a)) === JSON.stringify(f(b)) };
  // Adds two sets of progress together. Nothing finished is ever lost, and for each review switch the newest choice wins.
  // If the lessons have been reordered since one of them was saved (v or ord), only its exam results still count.
  const join2 = (a, b) => { if (!a || !b) return a || b; const ok = a.v === b.v && a.ord === b.ord, ids = new Set(a.results.map(r => r.id)), rw = { ...a.rw };
    if (ok) Object.entries(b.rw || {}).forEach(([k, x]) => { if (!(rw[k]?.[0] >= x[0])) rw[k] = x });
    return { ...a, done: { ...(ok && b.done), ...a.done }, les: { ...(ok && b.les), ...a.les }, results: [...a.results, ...b.results.filter(r => !ids.has(r.id))].sort((x, y) => y.ts - x.ts).slice(0, 30), ...(a.rw || b.rw ? { rw } : {}) } };
  // The whole record of a username, or null when there is none.
  const read = async n => { const r = await fetch(url(n), { cache: "no-store" }); if (r.status === 404) return null; if (!r.ok) throw r.status; const f = (await r.json()).fields || {}, o = {}; Object.keys(KEYS).forEach(k => { if (f[k]) o[k] = part(JSON.parse(f[k].stringValue)) }); return o };
  // Writes only the courses given and leaves the others as they are.
  const write = async (n, o) => { const u = url(n) + ["at", ...Object.keys(o)].map(k => "&updateMask.fieldPaths=" + k).join(""), fields = { at: { integerValue: String(Date.now()) } }; Object.entries(o).forEach(([k, v]) => fields[k] = { stringValue: JSON.stringify(v) });
    const r = await fetch(u, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields }) }); if (!r.ok) throw r.status };
  // Loads, adds together, then saves: a phone and a laptop never overwrite each other.
  const send = async (n, list) => { const far = await read(n) || {}, out = {}, all = {}; list.forEach(k => { const near = part(get(KEYS[k])), v = join2(near, far[k]); if (!v) return; all[k] = v; if (some(v) && !same(v, far[k])) out[k] = v }); if (Object.keys(out).length) await write(n, out); return all };
  const apps = {}; let t = 0, last = 0;
  const N = { on, id, failed: false, get me() { return on ? get(WHO)?.me || "" : "" }, get skip() { return !!get(WHO)?.skip }, noName() { set(WHO, { skip: 1 }) },
    // A course joins with its field and a function that takes the progress found under the username.
    join(field, take) { apps[field] = take; if (on) setTimeout(() => N.now(), 0) },
    async now() { const me = N.me, list = Object.keys(apps); if (!me || !list.length) return true; last = Date.now(); clearTimeout(t); t = 0; const was = N.failed;
      try { const all = await send(me, list); N.failed = false; if (N.me === me) list.forEach(k => apps[k](all[k], was)); return true } catch (e) { N.failed = true; list.forEach(k => apps[k](null, true)); return false } },
    soon() { if (!N.me) return; clearTimeout(t); t = setTimeout(N.now, 1500) },
    // "" when it worked, otherwise what went wrong: short, taken, unknown, offline.
    async enter(name, make) { name = String(name).trim().replace(/\s+/g, " "); if (id(name).length < 3) return "short"; let far; try { far = await read(name); if (make && far) return "taken"; if (!make && !far) return "unknown"; if (make) await write(name, {}); set(WHO, { me: name }); try { const all = await send(name, Object.keys(KEYS)); N.fill(all) } catch (e) { N.failed = true } return "" } catch (e) { return "offline" } },
    // Puts progress into courses that are not open now.
    fill(all) { Object.entries(all).forEach(([k, v]) => { if (!apps[k]) set(KEYS[k], { ...get(KEYS[k]), ...v }) }); Object.keys(apps).forEach(k => apps[k](all[k], false)) },
    // Everything is stored under the username first; then every course on this device starts clean for the next person. False when it could not be stored.
    async out() { const me = N.me; if (!me) return true; clearTimeout(t); t = 0; try { await send(me, Object.keys(KEYS)) } catch (e) { N.failed = true; return false } Object.values(KEYS).forEach(k => { const s = get(k); if (s) set(k, { ...(s.v ? { v: s.v } : {}), ...(s.ord ? { ord: s.ord } : {}), ...(s.pair ? { pair: s.pair } : {}) }) }); set(WHO, {}); N.failed = false; return true } };
  if (on) { addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { if (Date.now() - last > 2e4) N.now() } else if (t) N.now() }); addEventListener("online", () => N.soon());
    // Another open page signed in or out.
    addEventListener("storage", e => { if (e.key === WHO && (JSON.parse(e.oldValue || "{}")?.me || "") !== (JSON.parse(e.newValue || "{}")?.me || "")) location.reload() }) }
  return N })();
// On the public site, the flags at the top right of either course open the front page that all the courses share.
if (/\.github\.io$/.test(location.hostname) && !window.claude?.use) document.addEventListener("click", e => { if (e.target.closest?.("#nav-l")) { e.preventDefault(); e.stopImmediatePropagation(); location.href = "/lainimtokpisin/pacific/" } }, true);
