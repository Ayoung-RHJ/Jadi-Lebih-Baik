/* =========================================================
   JLB (Jadi Lebih Baik) core: paths, per-person data, prayer times,
   XP and levels, Jimon state, lazy modules, tabs and routes.
   All data lives in the same corner3:* storage and syncs like the rest.
   ========================================================= */
const JLB_VER='jlb87';
/* jlb15: donation pop-up on Fridays. Keep aktif:false until the real QRIS and the PT name are filled in js/jlb_tentang.js (TENTANG_CFG). */
const DONASI = { aktif:true };
const JIMG = 'img/jlb/';
const PR = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
const PRN = { subuh:'Subuh', dzuhur:'Dzuhur', ashar:'Ashar', maghrib:'Maghrib', isya:'Isya' };
const RAWATIB = { subuh:['q'], dzuhur:['q', 'b'], ashar:[], maghrib:['b'], isya:['b'] };
const PILLAR = {
  ibadah:{ n:'Ibadah', c:'#0E7C66', plant:'kurma' }, jasad:{ n:'Jasad', c:'#2450D6', plant:'zaitun' },
  ilmu:{ n:'Ilmu', c:'#6B3FC4', plant:'anggur' }, akhlak:{ n:'Akhlak', c:'#A85705', plant:'tin' }
};
const LEVELS = [0, 100, 300, 600, 1000, 1500, 2100, 2800];
const todayK = () => dkey(new Date());
const jAdd = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const kOf = s => new Date(s + 'T00:00:00');
const jimg = p => JIMG + p;
function arabicFont() { const l = document.getElementById('amiriFont'); if (l && l.media !== 'all') l.media = 'all'; }
/* Kids view: by age unless a mode was chosen (13+ choose it themselves; under 13 only a parent, in Ruang Orang Tua) */
const ageKid = id => ageGroup((pget(id || CUR, 'profile', {}) || {}).age) === 'kid';
/* jlb87: remaja = tampilan Dewasa tapi umur di bawah 18. Ikut Peti dan Mode Libur seperti anak. */
const petiTeen = id => { id = id || CUR; if (!id || kidMode(id)) return false; const a = Number((pget(id, 'profile', {}) || {}).age); return a > 0 && a < 18; };
const petiMember = id => kidMode(id) || petiTeen(id);
const kidMode = id => { const m = (pget(id || CUR, 'jlb:set', {}) || {}).mode; return m ? m === 'anak' : ageKid(id); };
const isKidP = () => !!CUR && kidMode(CUR);
function setMode(id, m) { const s = Object.assign({}, pget(id, 'jlb:set', {}) || {}); s.mode = m; pset(id, 'jlb:set', s);
  if (id === CUR) { document.body.classList.toggle('jkid', m === 'anak'); location.hash = '#taman'; paintChrome(); route(); } }
const modeCard = () => `<section class="jcard"><h2>Tampilan</h2><div class="jtick">${[['dewasa', 'Dewasa'], ['anak', 'Anak']].map(([v, t]) => `<button class="jchip" data-jmode="${v}" aria-pressed="${(v === 'anak') === isKidP()}">${t}</button>`).join('')}</div><span class="jmut">Anak: Jimon, Misi, Belajar Seru dan Peti Jumat. Dewasa: Taman, Amal, Latihan dan Rekap. Semua catatan tetap tersimpan.</span></section>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-jmode]'); if (!b || ageKid()) return; setMode(CUR, b.dataset.jmode); });


/* ---- per-person storage (works for the current person or anyone in the family) ---- */
const pget = (id, k, d) => store.get('p:' + id + ':' + k, d);
const pset = (id, k, v) => store.set('p:' + id + ':' + k, v);
const jget = (k, d) => ps.get('jlb:' + k, d);
const jset = (k, v) => ps.set('jlb:' + k, v);
/* day records: { 'YYYY-MM-DD': { s:{subuh:{f,j,q,b}}, a:{habitId:1}, m:{missionId:1}, h:1, jp:1, at } } */
function dayOf(k, id) { const all = id ? pget(id, 'jlb:day', {}) : jget('day', {}); return all[k] || {}; }
function dayPut(k, fn) {
  const all = jget('day', {}), d = Object.assign({}, all[k] || {});
  fn(d); d.at = Date.now(); all[k] = d;
  const keys = Object.keys(all).sort(); if (keys.length > 800) keys.slice(0, keys.length - 800).forEach(x => delete all[x]);
  jset('day', all);
}
const setting = (k, d) => (jget('set', {})[k] ?? d);
const setSetting = (k, v) => { const s = jget('set', {}); s[k] = v; jset('set', s); };

/* ---- prayer times (Kemenag: Fajr 20°, Isha 18°, Asr shadow 1, ihtiyat 2 min) ---- */
const CITIES = { Jakarta:[-6.2, 106.82, 7], Bandung:[-6.91, 107.61, 7], Surabaya:[-7.25, 112.75, 7], Semarang:[-6.97, 110.42, 7], Yogyakarta:[-7.8, 110.36, 7],
  Medan:[3.59, 98.67, 7], Palembang:[-2.99, 104.76, 7], Pekanbaru:[0.51, 101.45, 7], Pontianak:[-0.03, 109.33, 7], Denpasar:[-8.65, 115.22, 8],
  Makassar:[-5.15, 119.43, 8], Balikpapan:[-1.27, 116.83, 8], Banjarmasin:[-3.32, 114.59, 8], Manado:[1.47, 124.84, 8], Mataram:[-8.58, 116.12, 8],
  Ambon:[-3.7, 128.17, 9], Jayapura:[-2.53, 140.72, 9], 'Banda Aceh':[5.55, 95.32, 7], Padang:[-0.95, 100.35, 7], Malang:[-7.98, 112.63, 7] };
function prayerTimes(date, city) {
  const [lat, lng, tz] = geoLoc() || CITIES[city] || CITIES.Jakarta;
  const rad = Math.PI / 180, d = (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(2000, 0, 1)) / 864e5 + 0.5;
  const g = (357.529 + 0.98560028 * d) * rad, q = 280.459 + 0.98564736 * d, L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad;
  const e = (23.439 - 0.00000036 * d) * rad, RA = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / rad / 15;
  const decl = Math.asin(Math.sin(e) * Math.sin(L)), EqT = q / 15 - ((RA % 24) + 24) % 24;
  const noon = 12 + tz - lng / 15 - (((EqT + 12) % 24 + 24) % 24 - 12);
  const T = ang => Math.acos((Math.sin(ang * rad) - Math.sin(lat * rad) * Math.sin(decl)) / (Math.cos(lat * rad) * Math.cos(decl))) / rad / 15;
  const asrAng = -Math.atan(1 / (1 + Math.tan(Math.abs(lat * rad - decl)))) / rad;
  const h = { subuh:noon - T(-20), dzuhur:noon, ashar:noon + T(-asrAng), maghrib:noon + T(-0.833), isya:noon + T(-18) };
  const out = {}; Object.keys(h).forEach(k => { const m = Math.round(h[k] * 60) + 2; out[k] = m; });
  return out;   // minutes after midnight
}
const hm = m => pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60);

/* jlb64: lokasi GPS (disimpan di perangkat, dibulatkan ±1 km), arah kiblat */
function geoLoc() { const g = setting('geo', null); return g && isFinite(g.lat) && isFinite(g.lng) ? [g.lat, g.lng, isFinite(g.tz) ? g.tz : 7] : null; }
const KAABA = [21.4225, 39.8262];
function kmBetween(a, b, c, d) { const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); }
function qiblaDeg(lat, lng) { const r = Math.PI / 180, f1 = lat * r, f2 = KAABA[0] * r, dl = (KAABA[1] - lng) * r;
  return (Math.atan2(Math.sin(dl) * Math.cos(f2), Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl)) / r + 360) % 360; }
function jLoc() {
  const g = geoLoc();
  if (g) { let best = null, bd = 80; Object.keys(CITIES).forEach(c => { const k = kmBetween(g[0], g[1], CITIES[c][0], CITIES[c][1]); if (k < bd) { bd = k; best = c; } });
    return { lat:g[0], lng:g[1], gps:true, name:best || 'Lokasi saya' }; }
  const city = setting('city', 'Jakarta'), c = CITIES[city] || CITIES.Jakarta;
  return { lat:c[0], lng:c[1], gps:false, name:city };
}
function jGeo() {
  if (!navigator.geolocation) return jtoast('Perangkat ini belum mendukung lokasi. Memakai kota pilihan.');
  jtoast('Mencari lokasi…');
  navigator.geolocation.getCurrentPosition(p => {
    setSetting('geo', { lat:+p.coords.latitude.toFixed(2), lng:+p.coords.longitude.toFixed(2), tz:Math.round(-new Date().getTimezoneOffset() / 60), at:Date.now() });
    jtoast('Lokasi aktif. Waktu sholat mengikuti lokasimu'); route();
  }, e => jtoast(e && e.code === 1 ? 'Izin lokasi ditolak. Memakai kota pilihan.' : 'Lokasi belum ditemukan. Memakai kota pilihan.'),
  { enableHighAccuracy:false, timeout:12000, maximumAge:600000 });
}
document.addEventListener('click', e => { if (e.target.closest('[data-geo]')) jGeo(); });

function prayerNow(date = new Date()) {
  const t = prayerTimes(date, setting('city', 'Jakarta')), m = date.getHours() * 60 + date.getMinutes();
  let cur = -1; PR.forEach((p, i) => { if (m >= t[p]) cur = i; });
  return { t, cur, next:PR[cur + 1] || null };   // cur -1 = before Subuh (Isya of last night still open)
}
/* which part of the day the sky picture shows */
function skyNow(date = new Date()) {
  const { t } = prayerNow(date), m = date.getHours() * 60 + date.getMinutes();
  if (m < t.subuh || m >= t.isya) return 'isya';
  if (m < t.dzuhur - 120) return 'subuh';
  if (m < t.ashar) return 'dzuhur';
  if (m < t.maghrib) return 'ashar';
  return 'maghrib';
}

/* ---- XP ---- */
function xpBreak(id) {
  id = id || CUR;
  const pr = pget(id, 'profile', {}) || {}, kid = ageGroup(pr.age) === 'kid';
  const days = pget(id, 'jlb:day', {}), learn = pget(id, 'jlb:learn', {}), roda = pget(id, 'jlb:roda', {}), log = pget(id, 'log', []);
  const r = { sholat:0, rawatib:0, amal:0, misi:0, belajar:0, roda:0, gerak:0, jalan:0 };
  Object.values(days).forEach(d => {
    PR.forEach(p => { const s = (d.s || {})[p]; if (!s) return; if (s.f) r.sholat += 10; if (!kid) { if (s.q) r.rawatib += 2; if (s.b) r.rawatib += 2; } });
    r.amal += Object.keys(d.a || {}).filter(k => d.a[k]).length * 5;
    r.misi += Object.keys(d.m || {}).filter(k => d.m[k]).length * 5;
    if (d.jp) r.jalan += 5;
  });
  Object.values(learn).forEach(l => { if (l && l.done) r.belajar += l.xp || 10; });
  Object.values(pget(id, 'jlb:learn2', {}) || {}).forEach(l => { if (!l) return; r.belajar += l.xp || 0; Object.values(l.rp || {}).forEach(x => { r.belajar += x || 0; }); });
  Object.values(roda).forEach(x => { if (x) r.roda += x.n === undefined ? (x.ok ? 5 : 2) : Math.min(x.ok || 0, 10) * 5; }); /* data lama: benar 5, mencoba 2; jlb79: 5 per jawaban benar; jlb80: paling banyak 10 benar per hari */
  r.gerak = log.filter(e => e && e.kind !== 'act').length * 10 + log.filter(e => e && e.kind === 'act').length * 10;
  r.total = Object.keys(r).reduce((a, k) => a + r[k], 0);
  return r;
}
const xpTotal = id => xpBreak(id).total;
function xpRange(id, from, to) {   // XP earned between two day keys (inclusive), from day records only
  const days = pget(id || CUR, 'jlb:day', {}); let n = 0;
  Object.keys(days).forEach(k => { if (k < from || k > to) return; const d = days[k];
    PR.forEach(p => { const s = (d.s || {})[p]; if (s && s.f) n += 10; if (s && s.q) n += 2; if (s && s.b) n += 2; });
    n += Object.keys(d.a || {}).length * 5 + Object.keys(d.m || {}).length * 5 + (d.jp ? 5 : 0); });
  return n;
}
function levelOf(xp) { let l = 1; LEVELS.forEach((t, i) => { if (xp >= t) l = i + 1; }); const next = LEVELS[l] || null; return { l, next, base:LEVELS[l - 1], pct:next ? Math.round((xp - LEVELS[l - 1]) / (next - LEVELS[l - 1]) * 100) : 100 }; }
/* Peti Jumat: XP spent on play time (10 XP = 10 minutes) */
const weekKey = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 2) % 7)); return dkey(x); };   // weeks start Saturday, chest opens Friday
/* jlb87: Mode Libur. Ayah atau Ibu menyalakannya di Ruang Orang Tua untuk rentang tanggal tertentu (libur sekolah,
   libur lain). Selama rentang itu peti buka setiap hari, dengan batas harian dan batas pekan sendiri.
   Setelah tanggal selesai lewat, peti kembali ke Jumat, Sabtu, Minggu dengan sendirinya. */
const LIBUR_DEF = { on:false, from:'', to:'', day:120, week:840 };
/* jlb87: Mode Libur punya kunci sendiri p:<anak>:jlb:libur (dengan waktu simpan), supaya tidak tertimpa saat pengaturan orang tua lain disinkron.
   Data lama di jlb:ortu.libur tetap dibaca kalau kunci baru belum ada. */
function liburOf(id) { id = id || CUR; return pget(id, 'jlb:libur', null) || (pget(id, 'jlb:ortu', {}) || {}).libur || null; }
function liburOn(O, d = new Date()) {
  const L = O && O.libur; if (!L || !L.on) return null; const t = dkey(d);
  if (L.from && t < L.from) return null; if (L.to && t > L.to) return null; return Object.assign({}, LIBUR_DEF, L);
}
function petiState(id) {
  id = id || CUR;
  const O = pget(id, 'jlb:ortu', {}) || {}, L = liburOn({ libur:liburOf(id) }), reqs = pget(id, 'jlb:peti', {}), cap = L ? L.week : (O.cap ?? 240), wk = weekKey(), tk = todayK();
  let spent = 0, weekMin = 0, dayMin = 0;
  Object.values(reqs).forEach(r => { if (!r || r.st === 'no') return; spent += r.min; if (r.wk === wk && r.st === 'ok') weekMin += r.min; if (dkey(new Date(r.at)) === tk) dayMin += r.min; });
  const earned = xpTotal(id), day = L ? L.day : null;
  let left = Math.max(0, cap - weekMin); if (day) left = Math.min(left, Math.max(0, day - dayMin));
  return { earned, spent, bal:Math.max(0, earned - spent), cap, weekMin, left, reqs, wk, libur:L, day, dayMin };
}

/* ---- Family Link (jlb15): no automatic link. After a request is approved the parent adds the bonus time by hand;
   JLB shows the steps and a summary to copy. Marking it done sets r.fl on that request. ---- */
function flCards(kidIds) {
  const rows = []; (kidIds || []).forEach(id => Object.entries(pget(id, 'jlb:peti', {}) || {}).forEach(([k, r]) => { if (r && r.st === 'ok' && !r.fl && Date.now() - r.at < 864e5 * 7) rows.push({ id, k, r, n:((PROFILES || []).find(p => p.id === id) || {}).name || 'anak' }); }));
  if (!rows.length) return '';
  return `<section class="jcard" style="border:2px solid var(--jy)"><h2>Langkah berikutnya di Family Link</h2><span class="jmut">JLB tidak terhubung ke Family Link, jadi tambahan waktunya diatur manual oleh Ayah atau Ibu.</span>
    ${rows.map(x => `<div><b>Tambah ${x.r.min} menit hari ini untuk ${esc(x.n)}</b>
      <ol class="jmut" style="margin:6px 0 6px 18px"><li>Buka aplikasi Family Link di HP Ayah atau Ibu.</li><li>Pilih nama anak, lalu buka pengaturan waktu layar.</li><li>Tambahkan waktu bonus untuk hari ini sebanyak ${x.r.min} menit.</li></ol>
      <div class="jrow" style="gap:8px;flex-wrap:wrap"><button class="jb ghost" data-flcopy="${x.id}|${x.k}">Salin ringkasan</button><button class="jb" data-flmark="${x.id}|${x.k}">Tandai sudah diatur</button></div>
      <span class="jmut">Nama menu bisa berbeda di versi Family Link HP-mu.</span></div>`).join('')}</section>`;
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-flcopy]'), m = e.target.closest('[data-flmark]'); if (!c && !m) return;
  const [id, k] = (c || m).dataset[c ? 'flcopy' : 'flmark'].split('|'), R = Object.assign({}, pget(id, 'jlb:peti', {}) || {}); if (!R[k]) return;
  if (c) { const n = ((PROFILES || []).find(p => p.id === id) || {}).name || 'anak', t = 'JLB: ' + n + ' disetujui ' + R[k].min + ' menit waktu main (' + niceDate(new Date(R[k].at)) + '). Tambahkan ' + R[k].min + ' menit waktu bonus hari ini di Family Link.'; try { navigator.clipboard.writeText(t); jtoast('Ringkasan tersalin'); } catch (x) { jtoast(t); } return; }
  R[k] = Object.assign({}, R[k], { fl:Date.now() }); pset(id, 'jlb:peti', R); if (typeof syncSoon === 'function') syncSoon(1500); jtoast('Ditandai sudah diatur'); route();
});

/* ---- Jimon ---- */
const JACC = {
  syal:{ n:'Syal Maung', lv:1, slot:'leher', pos:[22, 55.5, 56] }, tas:{ n:'Tas kecil', lv:2, slot:'badan', pos:[34.5, 66, 31] }, ikat:{ n:'Ikat JUARA', lv:3, slot:'kepala', pos:[24, 20.5, 54] },
  kacamata:{ n:'Kacamata', lv:4, slot:'mata', pos:[27.2, 37.4, 44.5] }, lentera:{ n:'Lentera', lv:5, slot:'tangan', pos:[72.8, 69.7, 16.1] }, topi:{ n:'Topi petualang', lv:6, slot:'kepala', pos:[21, 4, 58] },
  jubah:{ n:'Jubah pahlawan', lv:7, slot:'punggung', pos:[11.1, 50.3, 77.8] }, mahkota:{ n:'Mahkota zaitun', lv:8, slot:'kepala', pos:[32, 17, 36] }
};
/* Slots, back to front. One item per slot; different slots combine freely. */
const JSLOTS = [['punggung', 'Punggung'], ['badan', 'Badan'], ['leher', 'Leher'], ['mata', 'Mata'], ['kepala', 'Kepala'], ['tangan', 'Tangan']];
/* Head items follow the ears, glasses follow the eyes: per-face shift in px of the 390 px picture */
const JFACE_DY = { kaget:-10, peduli:-10, ngantuk:-6 }, JEYE_DY = { kaget:-7, dengkur:-7, ngantuk:5 };
/* Worn items as { slot: item }. Accepts the old single-item string ('syal', 'tidur') */
function jWear(w) {
  if (!w) return {};
  if (typeof w === 'string') return JACC[w] ? { [JACC[w].slot]:w } : {};
  const o = {}; JSLOTS.forEach(([s]) => { if (w[s] && JACC[w[s]] && JACC[w[s]].slot === s) o[s] = w[s]; }); return o;
}
const jTidur = J => !!(J && (J.tidur || J.wear === 'tidur'));
const jimonFace = f => jimg('jimon/ekspresi/e_' + f + '.webp');
function jimonDirt(id) {
  id = id || CUR; const J = pget(id, 'jlb:jimon', {}) || {}, days = pget(id, 'jlb:day', {}), tk = todayK();
  if (J.bath === tk || !J.since) return 0;
  let miss = 0, d = jAdd(new Date(), -1);
  for (let i = 0; i < 14; i++) {
    const k = dkey(d); if (J.bath && k <= J.bath) break;
    const r = days[k]; if (r && r.s && PR.some(p => r.s[p] && r.s[p].f)) break;
    if (J.since && k < J.since) break;
    miss++; d = jAdd(d, -1);
  }
  return miss;
}
/* A Jimon picture with accessory layers. o.wear = { slot: item } (or an old single item). size = width in px */
function jimonHTML(o = {}) {
  const W = o.plain ? {} : jWear(o.wear), face = o.face || 'senang', f = face === 'dengar' && (W.kepala || W.mata) ? 'senang' : face;
  const w = o.w || 180, h = Math.round(w * 390 / 360);
  const layer = k => { const p = JACC[k].pos, dy = (k === 'kacamata' ? JEYE_DY[f] || 0 : JACC[k].slot === 'kepala' ? JFACE_DY[f] || 0 : 0) / 3.9;
    return `<img class="jm-acc" src="${jimg('jimon/hiasan/a_' + k + '.webp')}" alt="" style="left:${p[0]}%;top:${(p[1] + dy).toFixed(1)}%;width:${p[2]}%" loading="lazy" decoding="async">`; };
  const back = W.punggung ? layer(W.punggung) : '', front = JSLOTS.filter(([s]) => s !== 'punggung' && W[s]).map(([s]) => layer(W[s])).join('');
  const rig = f === 'senang' && !o.noRig;   // jlb13: the default face is the animated rig (blink, tail, ear, mouth)
  return `<span class="jimon ${o.cls || ''}" style="width:${w}px;height:${h}px">${back}<img class="jm-face" src="${rig ? JRIGU.base : jimonFace(f)}"${rig ? ' data-rig' : ''} alt="${esc(o.alt || 'Jimon')}" width="${w}" height="${h}" decoding="async">${o.blink && !rig ? `<img class="jm-blink" src="${jimonFace('kedip')}" alt="" decoding="async">` : ''}${front}</span>`;
}

/* ---- Jimon's voice: recorded clips in img/jlb/jimon/suara/. One clip at a time; a switch on this device turns it off. ---- */
let JAU = null, JSEQ = [];
const JACACHE = {};   // jlb13: clips stay loaded, so a tap answers at once
const jsoundOn = () => store.get('jsound', true) !== false;
function jaudio(id) { let a = JACACHE[id]; if (!a) { a = JACACHE[id] = new Audio(jimg('jimon/suara/' + id + '.mp3')); a.preload = 'auto'; } return a; }
function jpreload(ids) { if (jsoundOn()) ids.forEach(id => { try { jaudio(id).load(); } catch (e) {} }); }
function jvoice(id, then) {   // then() always runs: after the clip, or soon when sound is off or the clip cannot play
  const later = () => { if (then) setTimeout(then, 900); };
  if (!id || !jsoundOn() || !isKidP()) return later();
  try { if (JAU) { JAU.onended = null; JAU.pause(); } const a = JAU = jaudio(id); a.currentTime = 0;
    a.onended = () => { if (JAU === a) JAU = null; if (then) then(); }; a.play().catch(() => { if (JAU === a) { JAU = null; a.onended = null; later(); } }); } catch (e) { later(); }
}
/* a short buzz on Android phones (iPhone browsers ignore it) */
const jbuzz = (ms = 15) => { try { if (navigator.vibrate && !matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate(ms); } catch (e) {} };

/* ---- jlb13: Jimon's rig. Every default-face Jimon (img[data-rig]) blinks, swishes his tail, twitches an ear,
   and moves his mouth while one of his clips plays. Frames are full pictures of the same size, swapped in place. ---- */
const JRIGU = ['base', 'blink', 'm1', 'm2', 'tl', 'tr', 'ear'].reduce((o, k) => (o[k] = jimg('jimon/rig/r_' + k + '.webp'), o), {});
let JRIGPRE = false, JRQ = [], JRNEXT = 0, JRT = 0, JTALK = false;   // JTALK: the phone voice is saying the child's name
function jrigSet(f) { document.querySelectorAll('img[data-rig]').forEach(i => { if (i.dataset.st !== f) { i.dataset.st = f; i.src = JRIGU[f]; } }); }
setInterval(() => {
  if (document.hidden) return;
  const imgs = document.querySelectorAll('img[data-rig]'); if (!imgs.length) return;
  if (!JRIGPRE) { JRIGPRE = true; Object.values(JRIGU).forEach(u => { const i = new Image(); i.src = u; }); JRNEXT = Date.now() + 1500; }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return jrigSet('base');
  const now = Date.now(); JRT++;
  if ((JAU && !JAU.paused && !JAU.ended) || JTALK) { JRQ = []; return jrigSet(['m1', 'm2', 'm1', 'base', 'm2'][JRT % 5]); }
  if (JRQ.length) { const [f, until] = JRQ[0]; if (now < until) return jrigSet(f); JRQ.shift(); if (JRQ.length) { JRQ[0][1] = now + JRQ[0][1]; return jrigSet(JRQ[0][0]); } }
  if (now < JRNEXT) return jrigSet('base');
  const r = Math.random(), seq = r < .5 ? [['blink', 150]] : r < .62 ? [['blink', 130], ['base', 160], ['blink', 130]] : r < .88 ? [['tl', 320], ['base', 140], ['tr', 320], ['base', 140], ['tl', 300]] : [['ear', 240]];
  JRQ = seq.map(x => x.slice()); JRQ[0][1] = now + JRQ[0][1]; JRNEXT = now + 2200 + Math.random() * 3200; jrigSet(JRQ[0][0]);
}, 110);
/* jlb74: a clip that plays once a day per key (kids only, sound on); true when it was the first time today */
function jday(key) { if (!isKidP() || !jsoundOn()) return false; let m = store.get('jvd', {}) || {}; if (m.d !== todayK()) m = { d:todayK(), k:{} }; if (m.k[key]) return false; m.k[key] = 1; store.set('jvd', m); return true; }
function jvoiceSeq(ids) { const list = ids.slice(); const nx = () => { const id = list.shift(); if (id) jvoice(id, () => setTimeout(nx, 250)); }; nx(); }
function jhush() { if (JAU) { JAU.onended = null; JAU.pause(); JAU = null; } }
const jpick = a => a[Math.floor(Math.random() * a.length)];
const jsoundBtn = () => `<button type="button" class="jsnd" data-jsnd aria-pressed="${jsoundOn()}" aria-label="${jsoundOn() ? 'Matikan suara Jimon' : 'Nyalakan suara Jimon'}"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/>${jsoundOn() ? '<path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg></button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-jsnd]'); if (!b) return; store.set('jsound', !jsoundOn()); if (!jsoundOn()) jhush();
  document.querySelectorAll('[data-jsnd]').forEach(x => { x.outerHTML = jsoundBtn(); }); if (jsoundOn()) jvoice('meong_2'); });
addEventListener('hashchange', jhush);

/* ---- small UI helpers ---- */
const jbtn = (label, attrs = '', cls = '') => `<button class="jb ${cls}" ${attrs}>${label}</button>`;
const jicon = (n, alt = '', fb = '') => `<img class="jic" src="${jimg('ikon/' + n + '.webp')}" alt="${esc(alt)}" width="44" height="44" loading="lazy" decoding="async"${fb && fb !== n ? ` onerror="this.onerror=null;this.src='${jimg('ikon/' + fb + '.webp')}'"` : ''}>`;
/* Parts of the day, in order (amal follow the day like a calendar) */
const SLOTS = [['malam', 'Sepertiga malam'], ['subuh', 'Subuh'], ['pagi', 'Pagi'], ['siang', 'Siang'], ['sore', 'Sore'], ['maghrib', 'Maghrib'], ['isya', 'Malam']];
function slotNow(date = new Date()) {
  const t = prayerTimes(date, setting('city', 'Jakarta')), m = date.getHours() * 60 + date.getMinutes();
  return m < t.subuh ? 'malam' : m < t.subuh + 90 ? 'subuh' : m < t.dzuhur ? 'pagi' : m < t.ashar ? 'siang' : m < t.maghrib ? 'sore' : m < t.isya ? 'maghrib' : 'isya';
}
/* Puasa sunnah from the app calendar (js/calendar.js) */
const FAST_IC = { mon:'puasa_senin_kamis', thu:'puasa_senin_kamis', bidh:'ayyamul_bidh', arafah:'arafah', tasua:'asyura', asyura:'asyura', syawal:'syawal' };
const FAST_ID = { mon:'Senin', thu:'Kamis', bidh:'Ayyamul Bidh', arafah:'Arafah', tasua:'Tasu’a', asyura:'Asyura', syawal:'6 hari Syawal' };
function syawalCount(id, date = new Date()) {
  const h = hijri(date), all = pget(id || CUR, 'jlb:day', {}) || {};
  return Object.keys(all).filter(k => { if (!(all[k].a || {}).puasa) return false; const x = hijri(kOf(k)); return x.y === h.y && x.m === 10; }).length;
}
function fastToday(id, date = new Date()) {
  const x = dayInfo(date); let f = x.fast.slice();
  if (f.includes('syawal') && syawalCount(id, date) >= 6 && !(dayOf(todayK(), id).a || {}).puasa) f = f.filter(k => k !== 'syawal');
  return f;
}
/* Missions that tick themselves (Gerak, Belajar) when the parent switched them on */
function kidAutoMis(m) {
  if (typeof isKidP !== 'function' || !isKidP()) return;
  const O = pget(CUR, 'jlb:ortu', {}) || {}, tk = todayK();
  if (!(O.missions || []).includes(m) || (dayOf(tk).m || {})[m]) return;
  dayPut(tk, d => { d.m = Object.assign({}, d.m || {}); d.m[m] = 1; });
  setTimeout(() => { jtoast(m === 'gerak' ? 'Misi Gerak bersama Jimon selesai! +5 XP' : 'Misi Belajar Seru selesai! +5 XP'); if (typeof checkLevelUp === 'function') checkLevelUp(); if (typeof jbuddyReact === 'function') jbuddyReact('misi'); }, 2400);
}
const kidMissionsToday = list => list.filter(m => m !== 'puasa' || dayInfo(new Date()).fasting);
function jtoast(t) { let el = $('#jToast'); if (!el) { el = document.createElement('div'); el.id = 'jToast'; el.className = 'jtoast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 2200); }
const hijriShort = d => { const h = hijri(d); return h.d + ' ' + HMON[LANG][h.m - 1]; };
function back(href, label = 'Kembali') { return `<a class="jback" href="${href}" aria-label="${label}">${I('chev', 'flip')}</a>`; }

/* ---- lazy modules: loaded the first time a screen needs them ---- */
const JMOD = {};

/* jlb36: stiker kisah. Satu stiker per kisah Rasulullah (kr 1-25) dan Para Nabi (kn 1-24), plus stiker tamat per seri.
   Tidak ada data baru: stiker "didapat" kalau kisahnya sudah selesai di learn2 ('kr:<n>' / 'kn:<n>'). */
const KSTK_N = { kr: ['Gajah','Domba','Unta','Peti harta','Batu','Gua','Pintu','Matahari terbit','Tunas','Perahu','Awan','Anggur','Tangga cahaya','Celah gunung','Merpati','Jabat tangan','Gulungan','Sumur','Gunung','Parit','Pohon','Gerbang','Tenda','Mangkuk air','Masjid'],
  kn: ['Hati','Pena','Bahtera','Bukit pasir','Gunung bercahaya','Bintang','Lampu gantung','Kendi','Tenda kurma','Tongkat','Jubah','Mata air','Timbangan','Laut terbelah','Cincin','Jam pasir','Kecapi','Semut','Hujan','Obor','Paus','Ceruk lampu','Buku','Burung'] };
const kstkId = (s, i) => 'st_' + s + String(i).padStart(2, '0');
const kstkDone = (s, i) => !!((jget('learn2', {}) || {})[s + ':' + i] || {}).done;
const kstkAll = s => KSTK_N[s].every((_, i) => kstkDone(s, i + 1));
const kstkImg = id => jimg('jimon/stiker/' + id + '.webp');
function kstkCard(n, first) {
  if (typeof n !== 'string' || !first) return '';
  const [s, i] = n.split(':'); if (!KSTK_N[s]) return '';
  const nm = KSTK_N[s][i - 1]; if (!nm) return '';
  let h = `<div class="jcard ka-cover pop" style="flex-direction:row;align-items:center;background:var(--jkidcard)"><img class="kstk" src="${kstkImg(kstkId(s, i))}" alt="Stiker ${nm}" width="64" height="64" onerror="this.style.visibility='hidden'"><span><b>Stiker baru: ${nm}!</b><br><span class="jmut">Tersimpan di Album stikerku</span></span></div>`;
  if (kstkAll(s)) h += `<div class="jcard ka-cover pop" style="flex-direction:row;align-items:center;background:var(--jkidcard)"><img class="kstk" src="${kstkImg(s === 'kr' ? 'st_tamat_kr' : 'st_tamat_kn')}" alt="Stiker tamat" width="64" height="64" onerror="this.style.visibility='hidden'"><span><b>Tamat! Semua kisah ${s === 'kr' ? 'Rasulullah' : 'Para Nabi'} selesai.</b><br><span class="jmut">Stiker tamat masuk ke Album stikerku</span></span></div>`;
  return h;
}
function jmod(name) {
  if (JMOD[name]) return JMOD[name];
  JMOD[name] = new Promise((ok, bad) => { const s = document.createElement('script'); s.src = 'js/jlb_' + name + '.js?v=' + JLB_VER; s.onload = ok; s.onerror = () => { delete JMOD[name]; bad(); }; document.head.appendChild(s); });
  return JMOD[name];
}
function jlazy(mods, view, fn) {
  const el = $('#v-' + view);
  const ready = mods.every(m => JMOD[m] && JMOD[m].done);
  if (ready) return fn();
  el.innerHTML = '<div class="jload" aria-busy="true"><span></span></div>';
  Promise.all(mods.map(jmod)).then(() => { mods.forEach(m => { JMOD[m].done = true; }); if (document.body.dataset.view === view) fn(); })
    .catch(() => { el.innerHTML = `<p class="note">${tt('Couldn’t load this part. Check the connection and try again.','Bagian ini belum bisa dimuat. Cek koneksi lalu coba lagi.')}</p>`; });
}

/* ---- Tadabbur Alam (jlb55): progress and personal notes stay on this device only, never synced ---- */
const TD_N = 33, tdKey = () => 'jlbtd:' + (CUR || 'x');
function tdLoad() { try { return JSON.parse(localStorage.getItem(tdKey()) || '{}') || {}; } catch (e) { return {}; } }
function tdSave(o) { try { localStorage.setItem(tdKey(), JSON.stringify(o)); } catch (e) {} }
const tdCount = () => { const o = tdLoad(); return Object.keys(o).filter(k => o[k] && o[k].ok).length; };
/* ---- tabs and routes ---- */
function jlbTabs() {
  if (isKidP()) return [['taman', 'Beranda', 'home'], ['amal', 'Misi', 'star'], ['home', 'Gerak', 'glove'], ['belajar', 'Belajar', 'book'], ['saya', 'Saya', 'me']];
  return [['taman', tt('Garden','Taman'), 'home'], ['amal', 'Amal', 'check'], ['home', tt('Training','Latihan'), 'glove'], ['belajar', tt('Learn','Belajar'), 'book'], ['rekap', 'Rekap', 'progress'], ['saya', tt('Me','Saya'), 'me']];
}
const JTAB_OF = { plan:'home', workouts:'home', progress:'home', me:'saya', perjalanan:'saya', titik:'taman', p40:'saya', mujahadah:'saya', catatan:'taman', kotak:'taman', detail:'amal', peti:'taman', jimon:'saya', ortu:'saya', keluarga:'taman', hijriah:'rekap', ngobrol:'saya', main:'saya', surat:'taman', tentang:'saya', donasi:'saya', riwayat:'taman', tadabbur:'belajar', kiblat:'taman' };
Object.assign(RENDER, {
  taman:() => isKidP() ? jlazy(['kids', 'teman'], 'taman', () => renderKidHome()) : jlazy(petiTeen() ? ['adult', 'kids'] : ['adult'], 'taman', () => renderTaman()),   // jlb87: remaja butuh kartu Peti
  amal:() => isKidP() ? jlazy(['kids'], 'amal', () => renderMisi()) : jlazy(['adult'], 'amal', () => renderAmal()),
  detail:() => jlazy(['adult'], 'detail', () => renderDetail()),
  saya:() => isKidP() ? jlazy(['kids', 'teman', 'jimon', 'jimonpus'], 'saya', () => renderKamar()) : jlazy(['adult'], 'saya', () => renderSaya()),
  perjalanan:() => isKidP() ? (location.hash = '#saya') : jlazy(['adult'], 'perjalanan', () => renderPerjalanan()),
  titik:() => jlazy(['adult'], 'titik', () => renderTitikEntry()),
  p40:() => jlazy(['adult'], 'p40', () => render40()),
  mujahadah:() => jlazy(['adult'], 'mujahadah', () => renderMujahadah()),
  catatan:() => jlazy(['adult'], 'catatan', () => renderCatatan()),
  kotak:() => jlazy(['soal', 'learn', 'kisahdata', 'kisah', 'kisah_rasul', 'kisah_nabi', 'adult', 'kotak'], 'kotak', () => renderKotak()),
  rekap:() => jlazy(['rekap'], 'rekap', () => renderRekap()),
  hijriah:() => jlazy(['rekap'], 'hijriah', () => renderHijriah()),
  keluarga:() => jlazy(['rekap'], 'keluarga', () => renderKeluarga()),
  peti:() => jlazy(['kids'], 'peti', () => renderPeti()),
  riwayat:() => jlazy(['kids'], 'riwayat', () => renderRiwayat()),
  ortu:() => jlazy(['kids', 'soal', 'learn', 'kisahdata'], 'ortu', () => renderOrtu()),
  main:() => jlazy(['kids', 'teman', 'main2', 'main3'], 'main', () => renderMain()),
  surat:() => jlazy(['kids', 'teman'], 'surat', () => renderSurat()),
  jimon:() => jlazy(['kids', 'jimon', 'jimonpus'], 'jimon', () => renderJimonChat()),
  belajar:() => jlazy(['soal', 'learn'], 'belajar', () => renderBelajar()),
  kiblat:() => isKidP() ? (location.hash = '#taman') : jlazy(['adult'], 'kiblat', () => renderKiblat()),
  tafakur:() => { location.replace('#tadabbur'); },
  tadabbur:() => isKidP() ? (location.hash = '#taman') : jlazy(['tadabburdata', 'tadabbur', 'coba'], 'tadabbur', () => renderTadabbur()),
  tentang:() => jlazy(['tentang'], 'tentang', () => renderTentang()),
  donasi:() => jlazy(['tentang'], 'donasi', () => renderDonasi())
});
/* Friday donation pop-up: the module only loads when the switch is on */
{ const f = RENDER.taman; RENDER.taman = function () { f(); if (window.SOFT_RT) return; /* jlb82: no pop-up on a quiet refresh after sync */ if (DONASI.aktif && !JMOD.tentang) jmod('tentang').then(() => { JMOD.tentang.done = true; donasiCek(); }).catch(() => {}); else if (DONASI.aktif) donasiCek(); }; }
(function addViews() {
  const main = document.querySelector('main');
  Object.keys(RENDER).forEach(k => { if (!$('#v-' + k)) { const s = document.createElement('section'); s.id = 'v-' + k; s.className = 'view'; s.hidden = true; main.appendChild(s); } });
})();
/* home (training) gets the Latihan sub-nav on top */
['home', 'plan', 'workouts', 'progress'].forEach(k => {
  const f = RENDER[k];
  RENDER[k] = function () { f(); const el = $('#v-' + k); if (!el || el.querySelector('.jsub')) return;
    const kid = isKidP(), items = kid ? [['home', 'Jurus Ninja'], ['workouts', tt('Moves','Gerakan')], ['progress', tt('Journal','Jurnal')]] : [['home', tt('Today','Hari ini')], ['plan', tt('Plan','Program')], ['workouts', tt('Workouts','Latihan')], ['progress', tt('Journal','Jurnal')]];
    el.insertAdjacentHTML('afterbegin', `<nav class="jsub" aria-label="${tt('Training','Latihan')}"><span class="jsub-t">${kid ? 'Gerak' : 'Jurnal Sehat Kita'}</span>${items.map(([h, t]) => `<a href="#${h}" ${h === k ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`); };
});
/* Me (settings) gets a back link to Saya */
{ const f = RENDER.me; RENDER.me = function () { f(); const el = $('#v-me'); if (el && !el.querySelector('.jsub')) el.insertAdjacentHTML('afterbegin', `<nav class="jsub"><a href="#saya">‹ ${tt('Back to Me','Kembali ke Saya')}</a></nav>`); }; }

/* ---- sync: merge per day so two phones never overwrite each other ---- */
function jlbMerge(k, local, remote) {
  if (!/^p:[^:]+:jlb:(day|learn|learn2|peti|roda|jalan|ren|rasa)$/.test(k)) return undefined;
  if (!local || !remote || typeof local !== 'object' || typeof remote !== 'object') return undefined;
  const m = Object.assign({}, local);
  const st = x => Math.max((x && x.at) || 0, (x && x.fl) || 0);   // a later 'fl' mark (Family Link done) must beat the older copy with the same 'at'
  Object.keys(remote).forEach(d => { const a = m[d], b = remote[d]; if (!a || st(b) >= st(a)) m[d] = b; });
  return m;
}

/* ---------- Ayat audio ----------
   Streams verse-by-verse recordings from everyayah.com (free for non-commercial use, reciter credited).
   The device voice never reads the Quran. */
let QARI = { name:'Syaikh Mishary Rashid Alafasy', sumber:'everyayah.com', base:'https://everyayah.com/data/Alafasy_128kbps/' }, JPLAY = null;
function qariOn(q) { QARI = q; document.body.classList.add('jaudio');
  document.documentElement.style.setProperty('--qari', JSON.stringify('Tilawah: ' + q.name + (q.sumber ? ' · ' + q.sumber : ''))); }
qariOn(QARI);
function listenBtn(a) { return a && a.s ? `<button type="button" class="jb ghost jlisten" data-listen="${a.s}:${a.a}:${a.b || a.a}" aria-pressed="false">Dengarkan</button><span class="jsrc jqari"></span>` : ''; }
const pad3 = n => String(n).padStart(3, '0');
function stopListen() { if (!JPLAY) return; JPLAY.au.pause(); JPLAY.btn.setAttribute('aria-pressed', 'false'); JPLAY.btn.textContent = 'Dengarkan'; JPLAY = null; }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-listen]'); if (!b || !QARI) return;
  if (JPLAY && JPLAY.btn === b) return stopListen();
  stopListen(); if ('speechSynthesis' in window) speechSynthesis.cancel();
  const [s, a, z] = b.dataset.listen.split(':').map(Number), list = [];
  for (let i = a; i <= z; i++) list.push(QARI.base + pad3(s) + pad3(i) + '.mp3');
  const au = new Audio(); let i = 0;
  JPLAY = { au, btn:b }; b.setAttribute('aria-pressed', 'true'); b.textContent = 'Berhenti';
  const put = k => (window.offSrc ? offSrc(list[k]) : Promise.resolve(list[k])).then(src => { if (!JPLAY || JPLAY.au !== au) return; if (au._blob) URL.revokeObjectURL(au._blob); au._blob = src.startsWith('blob:') ? src : null; au.src = src; au.play().catch(() => {}); });   // jlb87: dari simpanan Mode Offline bila ada
  au.onended = () => { if (JPLAY && JPLAY.au === au && ++i < list.length) put(i); else if (JPLAY && JPLAY.au === au) stopListen(); };
  au.onerror = () => { if (JPLAY && JPLAY.au === au) { stopListen(); jtoast(navigator.onLine ? 'Rekaman belum bisa diputar. Coba lagi sebentar.' : 'Unduh paket Murattal di Mode Offline dulu untuk mendengar tanpa internet.'); } };
  put(0);
});
addEventListener('hashchange', stopListen);

/* ---- jlb13: Jimon Teman Setia. In kid mode every screen loads js/jlb_buddy.js (companion, greetings, feelings,
   mission timers, eye rest) and tells it which screen is showing. ---- */
Object.keys(RENDER).forEach(k => {
  const f = RENDER[k];
  RENDER[k] = function () {
    if (isKidP() && !(JMOD.buddy && JMOD.buddy.done)) jmod('buddy').then(() => { JMOD.buddy.done = true; if (document.body.dataset.view === k) RENDER[k](); }).catch(() => {});
    const r = f.apply(this, arguments);
    if (typeof buddySync === 'function') buddySync(k);
    return r;
  };
});


/* ---- jlb54: perayaan pencapaian + kunci doa Kotak Ilmu ----
   Doa terbuka karena aktivitas: d.src (kisah 'kn:6'/'kr:12'), d.u: 'ls:u2-4' pelajaran, 'un:3' unit (5 langkah), 'tt:5' Titik ke-5 selesai.
   Pencapaian dibandingkan dengan daftar yang sudah dirayakan (jlb:cel). Pertama kali: daftar diisi diam-diam, tanpa pop-up. */
let CELD = null, CELQ = [], CELON = false, CELBUSY = false;
const celL2 = () => jget('learn2', {}) || {};
function doaOpen(d, L, J) {
  if ((J.doa || []).includes(d.id)) return true;
  if (d.src) return !!(L[typeof d.src === 'string' ? d.src : 'ka:' + d.src] || {}).done;
  const u = d.u; if (!u) return false;
  const [t, x] = u.split(':');
  if (t === 'kn' || t === 'kr') return !!(L[u] || {}).done;
  if (t === 'ls') return !!(L['s:' + x] || {}).done;
  if (t === 'un') { for (let i = 1; i <= 5; i++) if (!(L['s:u' + x + '-' + i] || {}).done) return false; return true; }
  if (t === 'tt') return (J.stop || 0) >= Number(x);
  return false;
}
const kUnlocked = d => doaOpen(d, celL2(), jget('jalan', {}) || {});
function celNow() {
  const L = celL2(), J = jget('jalan', {}) || {}, out = {};
  Object.keys(L).forEach(k => {
    const r = L[k] || {};
    if (/^k[arn]:/.test(k) && r.done) out[k] = ['kisah', k];
    else if (/^s:/.test(k) && r.done) out[k] = ['pelajaran', k];
    else if (/^[eb]:/.test(k) && r.mum) out[k] = ['ujian', k];
    else if (/^h:/.test(k) && r.ok) out[k] = ['hafalan', k];
  });
  const st = J.stop || 0, n = J.n || 0;
  for (let i = 0; i < st; i++) out['ts:' + i] = ['titik', i];
  [10, 20, 30].forEach(m => { if (n >= m) out['tm:' + st + ':' + m] = ['tanda', m]; });
  (CELD || []).forEach(d => { if (!isKidP() && (d.tag.indexOf('nikah') >= 0 || d.tag.indexOf('hamil') >= 0)) return; if (doaOpen(d, L, J)) out['doa:' + d.id] = ['doa', d.id]; });
  return out;
}
function celText(kind, ids, kid) {
  const nm = k => { try { if (/^k[arn]:/.test(k)) { const K = kaFind(k); return K ? K.t : ''; } } catch (e) {} return ''; };
  const stn = i => { try { return STOPS[i][1]; } catch (e) { return ''; } };
  const doaT = id => { const d = (CELD || []).find(x => x.id === id); return d ? d.t : ''; };
  if (kind === 'doa') { const ts = ids.map(doaT).filter(Boolean), more = ts.length > 2 ? ' dan ' + (ts.length - 2) + ' lainnya' : '', head = ts.slice(0, 2).join(', ') + more;
    return { h: ids.length > 1 ? ids.length + ' doa baru terbuka' : (kid ? 'Stiker doa baru!' : 'Doa baru terbuka'), t: kid ? 'Hore! ' + head + ' sekarang jadi milikmu!' : 'Alhamdulillah, ' + head + ' terbuka. Doa ini sekarang jadi bekalmu.', go: ['Lihat di Kotak Ilmu', '#kotak'], img: 'kotak/kt_harian.webp', pose: 'p_buka_kado' }; }
  if (kind === 'kisah') return { h: 'Kisah selesai', t: kid ? 'Hore! Kamu selesai membaca ' + (nm(ids[0]) || 'kisah ini') + '!' : 'Alhamdulillah, ' + (nm(ids[0]) || 'kisah ini') + ' selesai. Hikmahnya jadi bekalmu.', img: 'titik/lentera_nyala.webp', pose: 'p_lompat' };
  if (kind === 'pelajaran') { const n = ids.length > 1 ? ids.length + ' langkah' : 'satu langkah'; return { h: 'Pelajaran selesai', t: kid ? 'Hebat! ' + n + ' belajar selesai.' : 'Alhamdulillah, ' + n + ' belajar selesai.', img: 'titik/lentera_nyala.webp', pose: 'p_lompat' }; }
  if (kind === 'ujian') return { h: 'Ujian lulus', t: kid ? 'Luar biasa! Kamu lulus ujiannya!' : 'Alhamdulillah, ujian ini lulus. Teruskan perjalananmu.', img: 'titik/batu_tanda.webp', pose: 'p_peluk_bintang' };
  if (kind === 'hafalan') return { h: 'Hafalan tercatat', t: kid ? 'Hore! Hafalanmu tercatat!' : 'Alhamdulillah, hafalanmu tercatat. Ulangi pelan-pelan agar kuat.', img: 'titik/lentera_nyala.webp', pose: 'p_peluk_bintang' };
  if (kind === 'tanda') return { h: 'Penanda hari ke-' + ids[0], t: kid ? 'Wow, ' + ids[0] + ' hari! Kamu terus melangkah!' : 'Alhamdulillah, penanda hari ke-' + ids[0] + ' tercapai. Batu pijakanmu bersinar.', go: ['Buka Titik hari ini', '#titik'], img: 'titik/batu_tanda.webp', pose: 'p_kaget_senang' };
  if (kind === 'titik') return { h: 'Titik selesai', t: kid ? 'Hore! Titik ' + stn(ids[0]) + ' selesai!' : 'Alhamdulillah, Titik ' + stn(ids[0]) + ' selesai, 40 hari. Perjalanan berlanjut ke titik berikutnya.', go: ['Buka peta langit', '#perjalanan'], img: 'titik/batu_hari40.webp', pose: 'p_kaget_senang' };
  return null;
}
function celChime() {
  if (jget('hsuara', true) === false) return;
  try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = new A(), t0 = c.currentTime;
    [[659.25, 0], [880, 0.16], [1318.5, 0.34]].forEach(([f, d]) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(c.destination); g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(0.12, t0 + d + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 1.1); o.start(t0 + d); o.stop(t0 + d + 1.2); });
    setTimeout(() => { try { c.close(); } catch (e) {} }, 2000); } catch (e) {}
}
function celShow() {
  if (CELON || !CELQ.length) return;
  if (typeof JT !== 'undefined' && JT && JT.run) return;
  const it = CELQ.shift(), kid = isKidP(); CELON = true;
  let el = document.getElementById('jCel'); if (!el) { el = document.createElement('div'); el.id = 'jCel'; document.body.appendChild(el); }
  const go = it.go ? `<a class="jb gold block" href="${it.go[1]}" data-celx style="min-height:52px">${esc(it.go[0])}</a>` : '';
  const art = kid ? `<div class="cel-conf" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 6) * 0.12}s;background:${['#F2B705', '#2DB37E', '#E96B5B', '#5B7CF5', '#E96BA0', '#3AA6C8'][i % 6]}"></i>`).join('')}</div><img class="cel-jim" src="${jimg('jimon/pose/' + it.pose + '.webp')}" alt="" width="220" height="220" onerror="this.remove()">`
    : `<img class="cel-ic" src="${jimg(it.img)}" alt="" width="96" height="96" onerror="this.remove()">`;
  el.className = 'cel ' + (kid ? 'kid' : 'adult'); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', it.h);
  el.innerHTML = `<div class="cel-b"><span class="cel-k">${esc(kid ? 'Hore!' : it.h)}</span>${art}<b class="cel-h">${esc(kid ? it.h : it.t.split('. ')[0] + (it.t.includes('. ') ? '.' : ''))}</b><p class="cel-t">${esc(kid ? it.t : (it.t.includes('. ') ? it.t.slice(it.t.indexOf('. ') + 2) : ''))}</p>${go}<button class="jb ${it.go ? 'ghost' : 'gold'} block" data-celx style="min-height:${kid ? 60 : 48}px">Lanjut</button></div>`;
  el.classList.add('on'); celChime(); try { navigator.vibrate && navigator.vibrate([60, 40, 60]); } catch (e) {}
}
function celClose() { const el = document.getElementById('jCel'); if (el) { el.classList.remove('on'); el.innerHTML = ''; } CELON = false; setTimeout(celShow, 250); }
document.addEventListener('click', e => { if (e.target.closest('[data-celx]')) { const a = e.target.closest('a'); if (!a) e.preventDefault(); celClose(); } }, true);
function celQuiet() { try { const cur = celNow(), st = jget('cel', null); if (!st) return; jset('cel', { seen: Array.from(new Set([...(st.seen || []), ...Object.keys(cur)])) }); } catch (e) {} }
let CELDL = false;
function celDoaLater(quiet) {
  if (CELD || CELDL) return; CELDL = true;
  const go = () => fetch('js/jlb_doa.json?v=' + JLB_VER).then(r => r.json()).then(j => { CELD = (j.q || []).concat(j.h || []); if (quiet) celQuiet(); }).catch(() => { CELDL = false; });
  setTimeout(() => { if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout:6000 }); else go(); }, 6000);
}
function celSweep() {
  if (CELBUSY) return; CELBUSY = true;
  const run = () => { try {
    const cur = celNow(), store = jget('cel', null);
    if (!store) { jset('cel', { seen: Object.keys(cur) }); return; }
    const seen = new Set(store.seen || []), fresh = Object.keys(cur).filter(k => !seen.has(k));
    if (!fresh.length) return;
    jset('cel', { seen: Array.from(new Set([...seen, ...fresh])) });
    const by = {}; fresh.forEach(k => { const [kind, id] = cur[k]; (by[kind] = by[kind] || []).push(id); });
    ['titik', 'tanda', 'ujian', 'hafalan', 'kisah', 'pelajaran', 'doa'].forEach(kind => { if (by[kind]) { const x = celText(kind, by[kind], isKidP()); if (x) CELQ.push(x); } });
    celShow();
  } finally { CELBUSY = false; } };
  if (CELD) return run();
  /* jlb82: the doa list (138 KB) is fetched once the phone is idle, not while the first page is drawing.
     Until then the other celebrations still work. A list made before the doa arrived is topped up quietly,
     so unlocked doa from earlier do not all pop up at once. */
  const fresh = !jget('cel', null); run(); celDoaLater(fresh);
}
addEventListener('hashchange', () => setTimeout(celSweep, 700));
setInterval(() => { if (!document.hidden) celSweep(); }, 3000);
setTimeout(celSweep, 1500);
