/* jlb39: Kotak Ilmu · album stiker doa. Data dari js/jlb_doa.json:
   - Doa Al-Qur'an (75): Arab dan terjemah Kemenag RI dari paket quran-json (CC BY 4.0), audio EveryAyah.
   - Doa harian dari hadith sahih (33): Arab dari edisi kitab aslinya, terjemah dari edisi Indonesia, dataset hadith-api.
   Satu doa boleh punya beberapa tag. Doa yang terkait kisah terbuka setelah kisahnya selesai; yang lain langsung terbuka.
   Kategori tanpa doa tidak tampil, tidak ada kartu "segera hadir". */
const KCATS = [
  ['harian', 'Keseharian', '#2DB37E'], ['rezeki', 'Rezeki', '#F2B705'], ['tolak', 'Tolak Bala', '#E96B5B'], ['sehat', 'Kesehatan', '#3AA6C8'],
  ['jalan', 'Perjalanan', '#5B7CF5'], ['ilmu', 'Ilmu', '#9B6BE8'], ['waktu', 'Waktu Tertentu', '#D98A00'], ['diri', 'Kualitas Diri', '#E96BA0'],
  ['nikah', 'Pernikahan dan Rumah Tangga', '#F28B5B'], ['hamil', 'Hamil dan Persalinan', '#F0709A'], ['wudhu', 'Wudhu', '#2450D6'], ['nabi', 'Doa para Nabi', '#16337F'],
  ['quran', 'Baca Al-Quran', '#0E7C66'], ['sholat', 'Shalat', '#A85705'], ['haji', 'Haji dan Umrah', '#6B3FC4'], ['mati', 'Kematian', '#5C6B80']
];
const KI = { cat: null, open: null, dd: false };
let KDATA = null;
const kLoad = () => KDATA ? Promise.resolve(KDATA) : fetch('js/jlb_doa.json?v=' + JLB_VER).then(r => r.json())
  .then(j => (KDATA = j.q.map(d => Object.assign({ k: 'q' }, d)).concat(j.h.map(d => Object.assign({ k: 'h' }, d)))));
const kcat = id => KCATS.find(c => c[0] === id);
const kAdult = d => d.tag.indexOf('nikah') >= 0 || d.tag.indexOf('hamil') >= 0;       // tidak tampil di mode anak
const kVis = () => { const kid = isKidP(); return (KDATA || []).filter(d => !(kid && kAdult(d))); };
const kOk = d => kUnlocked(d);   // jlb53: semua doa terkunci sampai aktivitasnya selesai (aturan di jlb_core.js doaOpen)
const kJudul = n => { try { const k = kaFind(n); return k ? k.t : ''; } catch (e) { return ''; } };
const kSort = (a, b) => a.k !== b.k ? (a.k === 'q' ? -1 : 1) : a.k === 'q' ? (a.s - b.s || a.a - b.a) : a.no - b.no;
const kRef = d => d.k === 'q' ? `QS ${d.sn} ${d.s}:${d.a}${d.b > d.a ? '–' + d.b : ''}` : `HR. ${d.kit} no. ${d.no}`;
function renderKotak() {
  const kid = isKidP(), el = $('#v-kotak'); arabicFont();
  if (!KDATA) { el.innerHTML = '<div class="jw"><p class="jmut" style="padding:24px 0">Memuat doa…</p></div>'; kLoad().then(() => { if (document.body.dataset.view === 'kotak') renderKotak(); }).catch(() => { el.innerHTML = '<div class="jw"><p class="jmut" style="padding:24px 0">Doa belum bisa dimuat. Periksa internet lalu buka lagi.</p></div>'; }); return; }
  const all = kVis(), tot = all.length, got = all.filter(kOk).length, tilt = i => [-3, 2, -2, 3, -1, 2][i % 6];
  const head = `<div class="jrow sp" style="padding-top:8px">${back('#taman')}<h1>Kotak Ilmu</h1><span class="jpill">${got}/${tot}</span></div>
    <p class="jmut" style="margin:0 0 4px">${kid ? 'Kumpulkan stiker doa. Selesaikan kisah dan pelajarannya, stikernya terbuka!' : 'Setiap doa adalah bekal dari yang sudah kamu kerjakan. Selesaikan kisah, pelajaran, atau Titik untuk membukanya.'}</p>`;
  const bar = `<span class="nz-bar"><span style="width:${tot ? Math.round(100 * got / tot) : 0}%"></span></span>`;
  const cats = KCATS.map(c => ({ c, list: all.filter(d => d.tag.indexOf(c[0]) >= 0) })).filter(x => x.list.length);
  if (!KI.cat) {
    const grid = cats.map(({ c, list }, i) => { const n = list.filter(kOk).length;
      return `<button class="kst${kid ? ' kid' : ''}" data-kcat="${c[0]}" style="background:${c[2]};transform:rotate(${kid ? tilt(i) : 0}deg)" aria-label="${esc(c[1])}, ${n} dari ${list.length} stiker"><img src="${jimg('kotak/kt_' + c[0] + '.webp')}" alt="" width="72" height="72" loading="lazy" onerror="this.remove()"><b>${esc(c[1])}</b><span>${n}/${list.length}</span></button>`; }).join('');
    el.innerHTML = `<div class="jw${kid ? ' jkidw' : ''}">${head}${bar}${kid ? '<div class="jcard" style="background:var(--jkidcard)"><span class="jmut">Jimon: Pilih satu album. Setiap kisah yang selesai membuka satu stiker.</span></div>' : ''}<div class="kgrid">${grid}</div>
      <p class="jmut" style="font-size:.78rem">Satu doa bisa ada di beberapa album. Hitungan di atas memakai tiap doa satu kali.</p></div>`;
    return;
  }
  const cur = cats.find(x => x.c[0] === KI.cat) || cats[0]; if (!cur) { KI.cat = null; return renderKotak(); }
  const c = cur.c, mine = cur.list.slice().sort(kSort);
  const chips = cats.map(x => `<button class="jchip" data-kcat="${x.c[0]}" aria-pressed="${x.c[0] === c[0]}">${esc(x.c[1])}</button>`).join('');
  const dd = `<div class="kdd"><button class="jb ghost" data-kdd aria-expanded="${KI.dd}" style="width:100%;justify-content:space-between;min-height:48px">Kategori: ${esc(c[1])} ▾</button>${KI.dd ? `<div class="kddl" role="listbox">${cats.map(x => `<button role="option" aria-selected="${x.c[0] === c[0]}" data-kcat="${x.c[0]}">${esc(x.c[1])} <small>${x.list.length}</small></button>`).join('')}<button data-kcat="">Semua kategori</button></div>` : ''}</div>`;
  const st = mine.map((d, i) => { const ok = kOk(d);
    return `<button class="kst${kid ? ' kid' : ''}${ok ? '' : ' lk'}" data-kopen="${d.id}" style="background:${ok ? c[2] : '#8C97A8'};transform:rotate(${kid ? tilt(i) : 0}deg)" aria-label="${esc(d.t)}${ok ? '' : ', terkunci'}"><b>${esc(d.t)}</b><span>${ok ? (d.k === 'q' ? 'Al-Qur’an' : 'Hadith') : 'Terkunci'}</span></button>`; }).join('');
  const d = KI.open && KDATA.find(x => x.id === KI.open), card = d ? kCard(d) : '';
  el.innerHTML = `<div class="jw${kid ? ' jkidw' : ''}">${head}${bar}${dd}<div class="kchips" role="group" aria-label="Kategori">${chips}</div><h2 style="margin:6px 0 0">${esc(c[1])} · ${mine.filter(kOk).length}/${mine.length}</h2><div class="kgrid">${st}</div>${card}</div>`;
}
function kTags(d) {
  return `<div class="kchips" role="group" aria-label="Juga ada di album">${d.tag.map(t => { const c = kcat(t); return c ? `<button class="jchip" data-kcat="${t}" aria-pressed="${t === KI.cat}">${esc(c[1])}</button>` : ''; }).join('')}</div>`;
}
function kLockCard(d) {
  const u = d.u || '', [t, x] = u ? u.split(':') : ['kisah', d.src];
  let why = 'Terbuka setelah kamu menyelesaikan kisah ini.', go = ['Baca kisahnya', d.src ? kaRoute(d.src) : '#belajar/kisah'];
  try {
    if (t === 'kisah' || t === 'kn' || t === 'kr') { const k = u ? x : d.src, kk = u ? t + ':' + x : d.src; why = 'Terbuka setelah kamu menyelesaikan kisah <b>' + esc(kJudul(kk) || 'ini') + '</b>.'; go = ['Baca kisahnya', kaRoute(kk)]; }
    else if (t === 'ls') { const l = LESSONS.find(z => z.id === x); why = 'Terbuka setelah kamu menyelesaikan pelajaran <b>' + esc(l ? l.n : '') + '</b> di Jalur Belajar.'; go = ['Buka Jalur Belajar', '#belajar/jalur']; }
    else if (t === 'un') { why = 'Terbuka setelah kamu menyelesaikan semua pelajaran unit <b>' + esc(UNITS[Number(x) - 1][0]) + '</b> di Jalur Belajar.'; go = ['Buka Jalur Belajar', '#belajar/jalur']; }
    else if (t === 'tt') { why = 'Terbuka setelah Titik ' + x + ' <b>' + esc(STOPS[Number(x) - 1][1]) + '</b> selesai (40 hari).'; go = ['Buka Perjalanan', Number(x) === 1 ? '#titik' : '#perjalanan']; }
  } catch (e) {}
  return `<section class="jcard" id="kCard"><div class="jrow sp"><b>${esc(d.t)}</b><button class="nz-b" data-kopen="" aria-label="Tutup kartu">×</button></div><span class="jmut">${why}</span><a class="jb" href="${go[1]}" style="min-height:48px;display:flex;align-items:center;justify-content:center;text-decoration:none">${esc(go[0])}</a></section>`;
}
function kCard(d) {
  if (!kOk(d)) return kLockCard(d);
  const j = d.src ? kJudul(d.src) : '';
  const kisah = j ? `<a href="${kaRoute(d.src)}" class="jb ghost" style="min-height:48px;display:flex;align-items:center;justify-content:center;text-decoration:none">Baca lagi: ${esc(j)}</a>` : '';
  const close = `<div class="jrow sp"><h2>${esc(d.t)}</h2><button class="nz-b" data-kopen="" aria-label="Tutup kartu">×</button></div>`;
  if (d.k === 'q') {
    return `<section class="jcard" id="kCard" aria-label="${esc(d.t)}">${close}
      <div class="jcard"><div class="jar" lang="ar">${d.ar.map(esc).join(' ۝ ')}</div><p class="jtr">${d.tr.map(esc).join(' ')}</p><span class="jsrc">${esc(kRef(d))} · Terjemah Kemenag RI</span>${listenBtn({ s: d.s, a: d.a, b: d.b })}</div>
      ${kTags(d)}<div class="jcard" style="background:var(--jsoft)"><b>Sumber doa ini</b><span class="jmut">${esc(kRef(d))}. Teks Arab dan terjemah dari Quran Encyclopedia lewat paket quran-json. Dalil dan terjemah diperiksa ustadz.</span>${kisah}</div></section>`;
  }
  return `<section class="jcard" id="kCard" aria-label="${esc(d.t)}">${close}
    <div class="jcard"><b>Kapan dibaca</b><span>${esc(d.w)}</span>${d.ex ? `<p class="jtr">${esc(d.ex)}</p>` : ''}<span class="jsrc">${esc(kRef(d))} · ${esc(d.d)}</span>
      <details><summary class="jb ghost" style="min-height:48px;display:flex;align-items:center;justify-content:center;cursor:pointer">Lihat teks hadith lengkap</summary>
        <div class="jar" lang="ar" style="font-size:1.35rem;line-height:2.1">${esc(d.ar)}</div><p class="jtr">${esc(d.idn)}</p></details></div>
    ${kTags(d)}<div class="jcard" style="background:var(--jsoft)"><b>Sumber doa ini</b><span class="jmut">${esc(kRef(d))}, derajat ${esc(d.d)}. Arab dari edisi kitab aslinya, terjemah dari edisi bahasa Indonesia (dataset hadith-api). Penomoran mengikuti dataset, bisa berbeda dari kitab cetak. Tulisan Latin mengikuti edisi terjemah, rujuklah teks Arab. Diperiksa ustadz.</span>${kisah}</div></section>`;
}
document.addEventListener('click', e => {
  if (document.body.dataset.view !== 'kotak') return;
  const c = e.target.closest('[data-kcat]'), o = e.target.closest('[data-kopen]'), dd = e.target.closest('[data-kdd]');
  if (c) { KI.cat = c.dataset.kcat || null; KI.dd = false; KI.open = null; renderKotak(); return window.scrollTo(0, 0); }
  if (dd) { KI.dd = !KI.dd; return renderKotak(); }
  if (o) { KI.open = o.dataset.kopen || null; renderKotak(); const k = $('#kCard'); if (k) k.scrollIntoView({ block: 'nearest' }); }
});
