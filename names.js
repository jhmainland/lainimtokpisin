// Usernames, shared by every course: one username, with each course's progress kept apart under it, so that it follows a learner from phone to laptop.
// The same file is in the lainimtokpisin and frenchforjesse repositories. Change both together.
// Progress is kept in a free Firebase project (Cloud Firestore). Both values below are public by design; the database's own rules (tools/firestore.rules
// in frenchforjesse) decide what they allow. Never put a private or service-account key here. If they are emptied, usernames are hidden and progress stays on the device.
var CLOUD = window.CLOUD || { project: "pacific-languages", key: "AIzaSyDUrxBeAdPPkqpacSmAZUD138XQbNRXhB8" };
var NAMES = (() => {
  // Each course: its field in the database, and where it saves on the device. The courses share one web address, so they can see each other's.
  const KEYS = { fr: "fr-jesse-1", tpi: "bilum-tp-1", tpi_fr: "lainim-fr-1", tet: "aprende-tetun-1" }, WHO = "pacific-name";
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || "null") } catch (e) { return null } }, set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };
  // A first name as people type it, with a capital: "zoe" becomes "Zoe".
  const tidy = t => { t = String(t || "").replace(/[<>&"]/g, "").trim().replace(/\s+/g, " ").slice(0, 30); return t.charAt(0).toUpperCase() + t.slice(1) };
  const id = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30);
  const url = n => `https://firestore.googleapis.com/v1/projects/${CLOUD.project}/databases/(default)/documents/learners/${id(n)}?key=${CLOUD.key}`;
  const on = !!(CLOUD.project && CLOUD.key) && !window.claude?.use && (location.protocol !== "file:" || !!CLOUD.test);
  // Bislama is part of the Tok Pisin site, so its finished lessons (bis) travel in the tpi field. Tetum has a site of its own, but its progress travels inside the tpi field too,
  // as tpi.tet: the database only accepts the fields named in its rules. read() takes it out and write() puts it back.
  // Only finished work travels: half-typed answers stay on the device.
  const part = s => s && { ...(s.v ? { v: s.v } : {}), ...(s.ord ? { ord: s.ord } : {}), done: s.done || {}, les: s.les || {}, results: (s.results || []).slice(0, 30), ...(s.rw ? { rw: s.rw } : {}), ...(s.sr ? { sr: s.sr } : {}), ...(s.bis?.done ? { bis: { done: s.bis.done } } : {}) };
  const some = p => p && (Object.keys(p.done).length || Object.keys(p.les).length || p.results.length || Object.keys(p.rw || {}).length || Object.keys(p.sr || {}).length || Object.keys(p.bis?.done || {}).length);
  const same = (a, b) => { const f = x => x && typeof x === "object" ? Array.isArray(x) ? x.map(f) : Object.keys(x).sort().map(k => [k, f(x[k])]) : x; return JSON.stringify(f(a)) === JSON.stringify(f(b)) };
  // Adds two sets of progress together. Nothing finished is ever lost, and for each review switch (rw) and each word's place in the spaced review (sr), the newest wins.
  // If the lessons have been reordered since one of them was saved (v or ord), only its exam results still count.
  const join2 = (a, b) => { if (!a || !b) return a || b; const ok = a.v === b.v && a.ord === b.ord, ids = new Set(a.results.map(r => r.id)), newest = k => { const o = { ...a[k] }; if (ok) Object.entries(b[k] || {}).forEach(([w, x]) => { if (!(o[w]?.[0] >= x[0])) o[w] = x }); return a[k] || b[k] ? { [k]: o } : {} };
    return { ...a, done: { ...(ok && b.done), ...a.done }, les: { ...(ok && b.les), ...a.les }, results: [...a.results, ...b.results.filter(r => !ids.has(r.id))].sort((x, y) => y.ts - x.ts).slice(0, 30), ...newest("rw"), ...newest("sr"), ...(a.bis || b.bis ? { bis: { done: { ...b.bis?.done, ...a.bis?.done } } } : {}) } };
  // The whole record of a username, or null when there is none.
  const read = async n => { const r = await fetch(url(n), { cache: "no-store" }); if (r.status === 404) return null; if (!r.ok) throw r.status; const f = (await r.json()).fields || {}, o = {}; Object.keys(KEYS).forEach(k => { if (f[k]) { const s = JSON.parse(f[k].stringValue); o[k] = part(s); if (k === "tpi" && s.tet) o.tet = part(s.tet) } }); if (f.name) o.name = tidy(f.name.stringValue); return o };
  // Writes only the courses given and leaves the others as they are.
  const write = async (n, o) => { const u = url(n) + ["at", ...Object.keys(o)].map(k => "&updateMask.fieldPaths=" + k).join(""), fields = { at: { integerValue: String(Date.now()) } }; Object.entries(o).forEach(([k, v]) => fields[k] = { stringValue: k === "name" ? v : JSON.stringify(v) });
    const r = await fetch(u, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields }) }); if (!r.ok) throw r.status };
  const naming = async (n, first) => { try { await write(n, { name: first }); const w = get(WHO); if (w?.me === n) set(WHO, { me: n, first }) } catch (e) {} };
  // Loads, adds together, then saves: a phone and a laptop never overwrite each other.
  const send = async (n, list) => { const far = await read(n) || {}, out = {}, all = {}, w = get(WHO) || {};
    // The first name travels too. One typed while it could not be stored is sent the next time.
    if (far.name && w.me === n && w.first !== far.name && !w.fresh) set(WHO, { ...w, first: far.name }); else if (w.me === n && w.first && (w.fresh || !far.name)) await naming(n, w.first); list.forEach(k => { const near = part(get(KEYS[k])), v = join2(near, far[k]); if (!v) return; all[k] = v; if (some(v) && !same(v, far[k])) out[k] = v }); if (out.tpi || out.tet) { const tet = out.tet || far.tet; out.tpi = { ...(out.tpi || far.tpi || part({})), ...(tet ? { tet } : {}) }; delete out.tet }
    if (Object.keys(out).length) await write(n, out); return all };
  const apps = {}; let t = 0, last = 0;
  const N = { on, id, failed: false, get me() { return on ? get(WHO)?.me || "" : "" }, get first() { return on ? get(WHO)?.first || "" : "" },
    // For speaking to the learner: ", Zoe" to put after a phrase, and "Hello Zoe!" from "Hello!". Without a first name, nothing changes.
    call() { return N.first ? `<span translate="no">, ${N.first}</span>` : "" }, hail(t) { return N.first ? t.replace(/^([^\s!]+)(?=[\s\u00a0\u202f]*!)/, x => x + " " + N.first) : t },
    async rename(first) { const me = N.me; first = tidy(first); if (!me || !first) return false; set(WHO, { me, first, fresh: 1 }); await naming(me, first); return true },
    get skip() { return !!get(WHO)?.skip }, noName() { set(WHO, { skip: 1 }) },
    // A course joins with its field and a function that takes the progress found under the username.
    join(field, take) { apps[field] = take; if (on) setTimeout(() => N.now(), 0) },
    async now() { const me = N.me, list = Object.keys(apps); if (!me || !list.length) return true; last = Date.now(); clearTimeout(t); t = 0; const was = N.failed;
      try { const all = await send(me, list); N.failed = false; if (N.me === me) list.forEach(k => apps[k](all[k], was)); return true } catch (e) { N.failed = true; list.forEach(k => apps[k](null, true)); return false } },
    soon() { if (!N.me) return; clearTimeout(t); t = setTimeout(N.now, 1500) },
    // "" when it worked, otherwise what went wrong: nofirst, short, taken, unknown, offline.
    async enter(name, make, first) { name = String(name).trim().replace(/\s+/g, " "); first = tidy(first); if (make && !first) return "nofirst"; if (id(name).length < 3) return "short"; let far; try { far = await read(name); if (make && far) return "taken"; if (!make && !far) return "unknown"; if (make) await write(name, {}); set(WHO, make ? { me: name, first, fresh: 1 } : { me: name, ...(far.name ? { first: far.name } : {}) }); try { const all = await send(name, Object.keys(KEYS)); N.fill(all) } catch (e) { N.failed = true } return "" } catch (e) { return "offline" } },
    // Puts progress into courses that are not open now.
    fill(all) { Object.entries(all).forEach(([k, v]) => { if (!apps[k]) { const old = get(KEYS[k]); set(KEYS[k], { ...old, ...v, ...(v.bis ? { bis: { ...old?.bis, ...v.bis } } : {}) }) } }); Object.keys(apps).forEach(k => apps[k](all[k], false)) },
    // Everything is stored under the username first; then every course on this device starts clean for the next person. False when it could not be stored.
    async out() { const me = N.me; if (!me) return true; clearTimeout(t); t = 0; try { await send(me, Object.keys(KEYS)) } catch (e) { N.failed = true; return false } Object.values(KEYS).forEach(k => { const s = get(k); if (s) set(k, { ...(s.v ? { v: s.v } : {}), ...(s.ord ? { ord: s.ord } : {}), ...(s.pair ? { pair: s.pair } : {}) }) }); set(WHO, {}); N.failed = false; return true } };
  if (on) { addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { if (Date.now() - last > 2e4) N.now() } else if (t) N.now() }); addEventListener("online", () => N.soon());
    // Another open page signed in or out.
    addEventListener("storage", e => { if (e.key === WHO && (JSON.parse(e.oldValue || "{}")?.me || "") !== (JSON.parse(e.newValue || "{}")?.me || "")) location.reload() }) }
  return N })();
// On the public site, the flags at the top right of either course open the front page that all the courses share.
if (/\.github\.io$/.test(location.hostname) && !window.claude?.use) document.addEventListener("click", e => { if (e.target.closest?.("#nav-l")) { e.preventDefault(); e.stopImmediatePropagation(); location.href = "/lainimtokpisin/pacific/" } }, true);
