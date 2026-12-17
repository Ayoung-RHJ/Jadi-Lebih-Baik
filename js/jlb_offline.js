/* =========================================================
   jlb87 · Mode Offline
   - Paket dipilih sendiri (semua manual) di #offline: Inti app, 3 Kisah, Foto Tafakur, Murattal Juz 30, Murattal ayat pilihan.
   - Daftar file per paket: js/jlb_offline.json (dibuat ulang setiap rilis yang menambah atau mengganti gambar).
   - File disimpan di cache gambar yang sama dengan sw.js (OFFC harus sama dengan IMG di sw.js), jadi gambar yang
     pernah dibuka tidak diunduh ulang, dan sw.js langsung memakainya saat offline.
   - Kode app (js, css, json, font) selalu tersimpan saat app dipasang (PRE di sw.js), jadi app tetap bisa dibuka.
   - Status per HP disimpan di localStorage 'jlb_off' (tidak ikut sinkron keluarga).
   - Murattal everyayah: dicoba CORS dulu (rekaman bisa diputar dari simpanan sebagai blob); kalau server menolak,
     disimpan tanpa CORS dan sw.js yang menyajikannya. Perlu dicek di HP asli.
   ========================================================= */
const OFFC = 'jlb-img-v7';
const OFFK = 'jlb_off';
const OFF = { M:null, st:null, busy:false, stop:false, prog:null, del:0, opaque:false };
const offGet = () => { try { return Object.assign({ sel:{}, done:{}, warn:[] }, JSON.parse(localStorage.getItem(OFFK) || '{}')); } catch (e) { return { sel:{}, done:{}, warn:[] }; } };
const offSet = o => { try { localStorage.setItem(OFFK, JSON.stringify(o)); } catch (e) {} };
const offAbs = u => new URL(u, location.href).href;
const offMB = b => (b / 1e6 >= 10 ? Math.round(b / 1e6) : Math.round(b / 1e5) / 10).toString().replace('.', ',') + ' MB';
const offOK = () => 'caches' in window;
function offManifest() {
  return OFF.M ? Promise.resolve(OFF.M) : fetch('js/jlb_offline.json?v=' + JLB_VER).then(r => r.json()).then(j => (OFF.M = j));
}
async function offScan() {
  const M = await offManifest(), c = await caches.open(OFFC), keys = new Set((await c.keys()).map(r => r.url)), st = {};
  M.packs.forEach(p => { let n = 0; p.f.forEach(u => { if (keys.has(offAbs(u))) n++; }); st[p.id] = { n, t:p.f.length }; });
  OFF.st = st; offSummary(); return st;
}
/* ringkasan untuk kartu di Saya / Ruang Orang Tua, tanpa membaca cache */
function offSummary() {
  if (!OFF.M || !OFF.st) return;
  const o = offGet(), sel = OFF.M.packs.filter(p => o.sel[p.id]);
  const want = sel.reduce((a, p) => a + p.b, 0), have = sel.reduce((a, p) => a + p.b * OFF.st[p.id].n / Math.max(1, OFF.st[p.id].t), 0);
  o.warn = OFF.M.packs.filter(p => o.done[p.id] && OFF.st[p.id].n < OFF.st[p.id].t * .95).map(p => p.id);
  o.sum = { pct:want ? Math.round(have / want * 100) : 0, any:sel.length };
  offSet(o);
}
function offCard() {
  if (!offOK()) return '';
  const o = offGet(), s = o.sum || { pct:0, any:0 }, w = (o.warn || []).length;
  const tag = w ? '<span class="offtag warn">Simpanan berkurang</span>' : !s.any || !s.pct ? '<span class="offtag no">Belum disimpan</span>' : s.pct >= 100 ? '<span class="offtag ok">Siap offline ✓</span>' : `<span class="offtag ok">Siap offline ${s.pct}%</span>`;
  return `<a class="jcard offcard" href="#offline"><span class="offic" aria-hidden="true">📥</span><span class="offtx"><b>Mode Offline</b><span class="jmut">Simpan isi app supaya tetap jalan tanpa internet</span></span>${tag}<b class="offgo" aria-hidden="true">›</b></a>`;
}
async function offDownload(ids) {
  const M = await offManifest(), c = await caches.open(OFFC), keys = new Set((await c.keys()).map(r => r.url)), todo = [];
  M.packs.filter(p => ids.includes(p.id)).forEach(p => p.f.forEach(u => { if (!keys.has(offAbs(u))) todo.push([p.id, u]); }));
  OFF.busy = true; OFF.stop = false; OFF.prog = { n:0, t:todo.length, fail:0 };
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  let i = 0;
  const one = async ([id, u]) => {
    let res = null;
    if (/^https?:/.test(u)) {
      try { res = await fetch(u, { mode:'cors', credentials:'omit' }); } catch (e) { res = null; }
      if (!res || !res.ok) { try { res = await fetch(u, { mode:'no-cors', credentials:'omit' }); OFF.opaque = true; } catch (e) { res = null; } }
    } else { try { res = await fetch(u, { cache:'no-cache' }); } catch (e) { res = null; } }
    if (res && (res.ok || res.type === 'opaque')) { try { await c.put(u, res); OFF.st[id].n++; return; } catch (e) { if (e && e.name === 'QuotaExceededError') OFF.stop = 'full'; } }
    OFF.prog.fail++;
  };
  const worker = async () => { while (i < todo.length && !OFF.stop && navigator.onLine) { const job = todo[i++]; await one(job); OFF.prog.n++; } };
  const tick = setInterval(() => { if (document.body.dataset.view === 'offline') offRender(); }, 400);
  await Promise.all([worker(), worker(), worker(), worker()]);
  clearInterval(tick); OFF.busy = false;
  const o = offGet(); M.packs.forEach(p => { if (OFF.st[p.id].n >= OFF.st[p.id].t) o.done[p.id] = 1; }); if (OFF.opaque) o.opaque = 1; offSet(o); offSummary();
  const p = OFF.prog;
  jtoast(OFF.stop === 'full' ? 'Ruang penyimpanan HP penuh. Sebagian paket belum tersimpan.' : OFF.stop ? 'Unduhan dihentikan. Yang sudah terunduh tetap tersimpan.' : !navigator.onLine ? 'Internet terputus. Lanjutkan unduhan saat tersambung lagi.' : p.fail ? `Tersimpan, ${p.fail} file belum berhasil. Ketuk Unduh lagi untuk mencoba ulang.` : '✓ Tersimpan untuk offline');
  OFF.prog = null; if (document.body.dataset.view === 'offline') offRender();
}
async function offDelete() {
  const M = await offManifest(), c = await caches.open(OFFC);
  for (const p of M.packs) for (const u of p.f) await c.delete(u);
  const o = offGet(); o.done = {}; o.warn = []; offSet(o); await offScan(); jtoast('Simpanan offline dihapus'); offRender();
}
/* rekaman murattal: putar dari simpanan bila bisa dibaca (CORS), selain itu pakai alamat aslinya (sw.js yang menyajikan) */
window.offSrc = async function (u) {
  try { if (!offOK()) return u; const hit = await caches.match(u, { ignoreVary:true }); if (hit && hit.type !== 'opaque' && hit.ok) return URL.createObjectURL(await hit.blob()); } catch (e) {}
  return u;
};
/* ---------- halaman #offline ---------- */
function offRender() {
  const el = $('#v-offline'); if (!el) return;
  const back = isKidP() || (typeof ageKid === 'function' && ageKid()) ? ['#ortu', 'Kembali ke Ruang Orang Tua'] : ['#saya', 'Kembali ke Saya'];
  const head = `<div class="jw"><nav class="jsub"><a href="${back[0]}">‹ ${back[1]}</a></nav><h1>Mode Offline</h1>`;
  if (!offOK()) { el.innerHTML = head + '<section class="jcard"><p>Browser ini belum mendukung penyimpanan offline. Coba buka JLB di Chrome atau Safari terbaru.</p></section></div>'; return; }
  if (!OFF.M || !OFF.st) { el.innerHTML = head + '<div class="jload"><span></span></div></div>'; offScan().then(() => { if (document.body.dataset.view === 'offline') offRender(); }).catch(() => { el.innerHTML = head + '<section class="jcard"><p>Daftar paket belum bisa dimuat. Sambungkan internet sekali, lalu buka lagi halaman ini.</p></section></div>'; }); return; }
  const o = offGet(), M = OFF.M, st = OFF.st, P = OFF.prog;
  const sel = M.packs.filter(p => o.sel[p.id]);
  const want = sel.reduce((a, p) => a + p.b, 0), have = sel.reduce((a, p) => a + p.b * st[p.id].n / Math.max(1, st[p.id].t), 0), need = Math.max(0, want - have);
  const pct = want ? Math.round(have / want * 100) : 0;
  const rows = M.packs.map(p => {
    const s = st[p.id], full = s.n >= s.t, part = s.n > 0 && !full, warn = (o.warn || []).includes(p.id), pc = Math.round(s.n / Math.max(1, s.t) * 100);
    const lab = OFF.busy && o.sel[p.id] && !full ? `<span class="offst dl">Mengunduh ${pc}%</span>` : warn ? '<span class="offst warn">Terhapus sebagian oleh HP · unduh lagi</span>' : full ? '<span class="offst ok">✓ Tersimpan</span>' : part ? `<span class="offst part">Sebagian tersimpan · ${pc}%</span>` : '<span class="offst no">Belum diunduh</span>';
    return `<label class="offrow"><input type="checkbox" data-offsel="${p.id}" ${o.sel[p.id] ? 'checked' : ''} ${OFF.busy ? 'disabled' : ''}><span class="offrt"><span class="jrow sp"><b>${esc(p.n)}</b><span class="jmut">${p.est ? '±' : ''}${offMB(p.b)}</span></span>${lab}<span class="jmut offd">${esc(p.d)}</span>${OFF.busy && o.sel[p.id] && !full ? `<i class="offbar"><i style="width:${pc}%"></i></i>` : ''}</span></label>`;
  }).join('');
  const on = navigator.onLine;
  const mainBtn = OFF.busy ? `<div class="offbusy"><b>Mengunduh… ${P ? Math.round(P.n / Math.max(1, P.t) * 100) : 0}%</b><span class="jmut">${P ? P.n + ' dari ' + P.t + ' file' : ''}</span></div>${jbtn('Berhenti', 'data-offstop', 'ghost block')}`
    : !on ? '<p class="note">Sambungkan internet untuk mengunduh. Yang sudah tersimpan tetap bisa dipakai.</p>'
    : !sel.length ? '<p class="jmut" style="text-align:center">Centang paket yang ingin disimpan.</p>'
    : need < 1e5 ? jbtn('Semua yang dipilih sudah tersimpan ✓', 'data-offdl disabled', 'block')
    : jbtn(`Unduh yang dipilih (${(sel.some(p => p.est) ? '±' : '') + offMB(need)} lagi)`, 'data-offdl', 'block');
  el.innerHTML = head + `<section class="jcard"><div class="jrow sp"><h2>Simpan untuk offline</h2>${sel.length ? `<span class="offtag ${pct >= 100 ? 'ok' : 'no'}">Siap offline ${pct}%</span>` : ''}</div>
    <span class="jmut">Simpan isi app di HP ini supaya tetap bisa dipakai saat internet mati. Catatan tetap tersimpan dan dikirim ke keluarga begitu internet nyala.</span>
    <div class="offlist">${rows}</div>
    <div class="jrow sp offsum"><span>Dipilih <b>${(sel.some(p => p.est) ? '±' : '') + offMB(want)}</b> · tersimpan <b>${offMB(have)}</b></span><span class="jmut" id="offQuota"></span></div>
    ${mainBtn}
    <div class="jrow" style="gap:8px">${jbtn('Periksa pembaruan', 'data-offchk' + (OFF.busy ? ' disabled' : ''), 'ghost')}${jbtn(OFF.del ? 'Ketuk lagi untuk menghapus' : 'Hapus simpanan', 'data-offdel' + (OFF.busy ? ' disabled' : ''), 'ghost offdel')}</div>
    <span class="jmut">Saran: unduh lewat Wi-Fi. Simpanan diminta agar tidak dibersihkan HP. Di iPhone, buka app minimal sekali sebulan supaya simpanan tidak terhapus.${o.opaque ? ' Rekaman murattal disimpan dalam mode terbatas; kalau tidak bisa diputar saat offline di HP ini, kabari kami.' : ''}</span></section>
    <section class="jcard"><b>Yang tetap butuh internet</b><span class="jmut">Sinkron keluarga (catatan menunggu lalu terkirim otomatis), persetujuan Peti dari HP lain, link sumber artikel Tafakur, dan versi baru app.</span></section></div>`;
  if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then(e => { const q = $('#offQuota'); if (!q || !e.quota) return; const free = e.quota - (e.usage || 0); q.textContent = free > need * 1.2 ? 'Ruang HP cukup' : 'Ruang HP mungkin kurang'; }).catch(() => {});
}
RENDER.offline = () => offRender();
if (typeof JTAB_OF === 'object') JTAB_OF.offline = 'saya';
(function () { const main = document.querySelector('main'); if (main && !$('#v-offline')) { const s = document.createElement('section'); s.id = 'v-offline'; s.className = 'view'; s.hidden = true; main.appendChild(s); } })();
document.addEventListener('change', e => {
  const t = e.target.closest('[data-offsel]'); if (!t) return;
  const o = offGet(); if (t.checked) o.sel[t.dataset.offsel] = 1; else delete o.sel[t.dataset.offsel]; offSet(o); offSummary(); offRender();
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-offdl],[data-offstop],[data-offchk],[data-offdel]'); if (!t || t.disabled || document.body.dataset.view !== 'offline') return;
  if (t.dataset.offdl !== undefined) { const o = offGet(); offDownload(Object.keys(o.sel)); offRender(); return; }
  if (t.dataset.offstop !== undefined) { OFF.stop = true; return; }
  if (t.dataset.offchk !== undefined) { OFF.M = null; offScan().then(() => { offRender(); const o = offGet(); const miss = OFF.M.packs.filter(p => o.sel[p.id] && OFF.st[p.id].n < OFF.st[p.id].t).length; jtoast(miss ? miss + ' paket punya file baru atau hilang. Ketuk Unduh untuk melengkapi.' : '✓ Simpanan offline sudah lengkap'); }); return; }
  if (t.dataset.offdel !== undefined) { if (!OFF.del) { OFF.del = 1; offRender(); setTimeout(() => { OFF.del = 0; if (document.body.dataset.view === 'offline') offRender(); }, 4000); return; } OFF.del = 0; offDelete(); }
});
/* ---------- penanda Offline / Tersambung ---------- */
const offDirty = () => (typeof DIRTY !== 'undefined' && DIRTY && DIRTY.size) || 0;
function offPill(txt, cls, ms) {
  let el = $('#offPill');
  if (!el) { el = document.createElement('button'); el.id = 'offPill'; el.type = 'button'; document.body.appendChild(el);
    el.onclick = () => { const o = offGet(); if (!navigator.onLine && (!o.sum || o.sum.pct < 100)) location.hash = '#offline'; el.remove(); }; }
  el.className = 'offpill ' + cls; el.textContent = txt; clearTimeout(el._t); if (ms) el._t = setTimeout(() => el.remove(), ms);
}
let OFF_N0 = 0, OFF_TM = null;
function offShow() {
  const n = offDirty(); OFF_N0 = Math.max(OFF_N0, n);
  offPill(typeof isKidP === 'function' && isKidP() ? 'Internet lagi istirahat, catatanmu Jimon simpan dulu ya!' : '⚡ Offline' + (n ? ' · ' + n + ' catatan menunggu internet' : ' · catatan tetap tersimpan di HP'), 'off');
}
addEventListener('offline', () => { OFF_N0 = offDirty(); offShow(); clearInterval(OFF_TM); OFF_TM = setInterval(() => { if (!navigator.onLine) offShow(); }, 4000); if (document.body.dataset.view === 'offline') offRender(); });
addEventListener('online', () => {
  clearInterval(OFF_TM); const n0 = Math.max(OFF_N0, offDirty());
  if (typeof syncSoon === 'function') syncSoon(300);
  setTimeout(() => { const left = offDirty(), sent = Math.max(0, n0 - left); offPill('✓ Tersambung lagi' + (sent ? ' · ' + sent + ' catatan terkirim' : left ? ' · catatan sedang dikirim' : ''), 'on', 4000); OFF_N0 = 0; }, 2500);
  if (document.body.dataset.view === 'offline') offRender();
});
/* ---------- gambar yang belum tersimpan saat offline ---------- */
const OFF_PH = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" rx="18" fill="#EEF2F8"/><text x="160" y="96" text-anchor="middle" font-family="Saira,sans-serif" font-size="30">🖼️</text><text x="160" y="132" text-anchor="middle" font-family="Saira,sans-serif" font-size="15" font-weight="700" fill="#6B7A99">Gambar tersedia saat online</text></svg>');
document.addEventListener('error', e => {
  const t = e.target; if (!t || t.tagName !== 'IMG' || navigator.onLine || t.dataset.offph || t.getAttribute('onerror')) return;
  t.dataset.offph = 1; t.src = OFF_PH;
}, true);
/* ---------- cek simpanan saat app dibuka (setelah tenang) ---------- */
addEventListener('load', () => { if (!navigator.onLine) setTimeout(() => { offShow(); clearInterval(OFF_TM); OFF_TM = setInterval(() => { if (!navigator.onLine) offShow(); }, 4000); }, 1200); });
addEventListener('load', () => setTimeout(() => {
  if (!offOK()) return;
  const o = offGet(); if (!Object.keys(o.done || {}).length && !Object.keys(o.sel || {}).length) return;
  offScan().then(() => { const w = offGet().warn || []; if (w.length && !sessionStorage.getItem('jlb_offwarn')) { sessionStorage.setItem('jlb_offwarn', 1);
    const n = OFF.M.packs.filter(p => w.includes(p.id)).map(p => p.n).join(', '); jtoast('Simpanan offline berkurang: ' + n + '. Unduh lagi di Saya → Mode Offline saat ada Wi-Fi.'); } }).catch(() => {});
}, 6000));
