/* jlb38: Kotak Ilmu · album stiker doa. 16 kategori (urutan dan jumlah mengikuti daftar doa NU Online).
   Teks Arab, terjemah, dan audio HANYA dari data ayat aplikasi (jlb_ayat.json). Doa yang datanya belum diperiksa ustadz tampil terkunci. */
const KCATS = [
  ['harian', 'Keseharian', 19, '#2DB37E'], ['rezeki', 'Rezeki', 9, '#F2B705'], ['tolak', 'Tolak Bala', 13, '#E96B5B'], ['sehat', 'Kesehatan', 5, '#3AA6C8'],
  ['jalan', 'Perjalanan', 7, '#5B7CF5'], ['ilmu', 'Ilmu', 9, '#9B6BE8'], ['waktu', 'Waktu Tertentu', 12, '#D98A00'], ['diri', 'Kualitas Diri', 10, '#E96BA0'],
  ['nikah', 'Pernikahan dan Rumah Tangga', 10, '#F28B5B'], ['hamil', 'Hamil dan Persalinan', 7, '#F0709A'], ['wudhu', 'Wudhu', 11, '#2450D6'], ['nabi', 'Doa para Nabi di Al-Quran', 14, '#16337F'],
  ['quran', 'Baca Al-Quran', 7, '#0E7C66'], ['sholat', 'Shalat', 20, '#A85705'], ['haji', 'Haji dan Umrah', 21, '#6B3FC4'], ['mati', 'Kematian', 6, '#5C6B80']
];
// Doa yang datanya sudah ada di aplikasi (ayat dari jlb_ayat.json). Status ustadz: tampilkan catatan pemeriksaan di kartu.
const KDOA = [
  ['kn:1', 'nabi', 'Doa Nabi Adam', 'kr_7_23_23', 'QS Al-A’raf 7:23'], ['kn:3', 'nabi', 'Doa Nabi Nuh', 'kr_23_29_29', 'QS Al-Mu’minun 23:29'],
  ['kn:8', 'nabi', 'Doa Nabi Ismail', 'kr_2_127_127', 'QS Al-Baqarah 2:127'], ['kn:9', 'nabi', 'Doa Nabi Ishaq', 'kr_14_39_39', 'QS Ibrahim 14:39'],
  ['kn:12', 'nabi', 'Doa Nabi Ayyub', 'kr_21_83_83', 'QS Al-Anbiya’ 21:83'], ['kn:14', 'nabi', 'Doa Nabi Musa', 'kr_20_25_28', 'QS Thaha 20:25–28'],
  ['kn:18', 'nabi', 'Doa Nabi Sulaiman', 'kr_27_19_19', 'QS An-Naml 27:19'], ['kn:21', 'nabi', 'Doa Nabi Yunus', 'kr_21_87_87', 'QS Al-Anbiya’ 21:87'],
  ['kr:2', 'harian', 'Doa untuk orang tua', 'kr_17_24_24', 'QS Al-Isra’ 17:24'], ['kr:6', 'ilmu', 'Doa minta tambahan ilmu', 'kr_20_114_114', 'QS Thaha 20:114'],
  ['kr:9', 'diri', 'Doa minta sabar dan keteguhan', 'kr_2_250_250', 'QS Al-Baqarah 2:250']
].map(([src, cat, t, key, ref]) => ({ id: src, src, cat, t, key, ref }));
const KI = { cat: null, open: null, dd: false };
const kcat = id => KCATS.find(c => c[0] === id);
const kOk = d => { try { return !!kaRec(d.src).done; } catch (e) { return false; } };
const kJudul = n => { try { const k = kaFind(n); return k ? k.t : ''; } catch (e) { return ''; } };
function kTotal() { return KDOA.filter(kOk).length; }
function renderKotak() {
  const kid = isKidP(), el = $('#v-kotak'); arabicFont();
  if (!AYAT) loadAyat().then(() => { if (document.body.dataset.view === 'kotak') renderKotak(); });
  const tot = KCATS.reduce((a, c) => a + c[2], 0), got = kTotal(), tilt = i => [-3, 2, -2, 3, -1, 2][i % 6];
  const head = `<div class="jrow sp" style="padding-top:8px">${back('#taman')}<h1>Kotak Ilmu</h1><span class="jpill">${got}/${tot}</span></div>
    <p class="jmut" style="margin:0 0 4px">${kid ? 'Kumpulkan stiker doa. Selesaikan kisahnya, stikernya terbuka!' : 'Kumpulan doa yang terbuka setelah kamu menyelesaikan kisah atau pelajarannya.'}</p>`;
  const bar = `<span class="nz-bar"><span style="width:${Math.round(100 * got / tot)}%"></span></span>`;
  if (!KI.cat) {
    const grid = KCATS.map((c, i) => { const n = KDOA.filter(d => d.cat === c[0] && kOk(d)).length;
      return `<button class="kst${kid ? ' kid' : ''}" data-kcat="${c[0]}" style="background:${c[3]};transform:rotate(${kid ? tilt(i) : 0}deg)" aria-label="${esc(c[1])}, ${n} dari ${c[2]} stiker"><b>${esc(c[1])}</b><span>${n}/${c[2]}</span></button>`; }).join('');
    el.innerHTML = `<div class="jw${kid ? ' jkidw' : ''}">${head}${bar}${kid ? '<div class="jcard" style="background:var(--jkidcard)"><span class="jmut">Jimon: Pilih satu album. Setiap kisah yang selesai membuka satu stiker.</span></div>' : ''}<div class="kgrid">${grid}</div>
      <p class="jmut" style="font-size:.78rem">Doa yang belum tampil sedang disiapkan dan diperiksa ustadz. Teks Arab hanya dari data aplikasi, tidak diketik ulang.</p></div>`;
    return;
  }
  const c = kcat(KI.cat), mine = KDOA.filter(d => d.cat === c[0]), locked = Math.max(0, c[2] - mine.length);
  const chips = KCATS.map(x => `<button class="jchip" data-kcat="${x[0]}" aria-pressed="${x[0] === c[0]}">${esc(x[1])}</button>`).join('');
  const dd = `<div class="kdd"><button class="jb ghost" data-kdd aria-expanded="${KI.dd}" style="width:100%;justify-content:space-between;min-height:48px">Kategori: ${esc(c[1])} ▾</button>${KI.dd ? `<div class="kddl" role="listbox">${KCATS.map(x => `<button role="option" aria-selected="${x[0] === c[0]}" data-kcat="${x[0]}">${esc(x[1])} <small>${x[2]}</small></button>`).join('')}<button data-kcat="">Semua kategori</button></div>` : ''}</div>`;
  const st = mine.map((d, i) => { const ok = kOk(d);
    return `<button class="kst${kid ? ' kid' : ''}${ok ? '' : ' lk'}" data-kopen="${d.id}" style="background:${ok ? c[3] : '#8C97A8'};transform:rotate(${kid ? tilt(i) : 0}deg)" aria-label="${esc(d.t)}${ok ? '' : ', terkunci'}"><b>${esc(d.t)}</b><span>${ok ? 'Buka' : 'Terkunci'}</span></button>`; }).join('')
    + Array.from({ length: locked }, (_, i) => `<div class="kst lk soon" style="background:#8C97A8" aria-label="Segera hadir"><b>Segera hadir</b><span>${I('lock')}</span></div>`).join('');
  const d = KI.open && KDOA.find(x => x.id === KI.open), card = d ? kCard(d) : '';
  el.innerHTML = `<div class="jw${kid ? ' jkidw' : ''}">${head}${bar}${dd}<div class="kchips" role="group" aria-label="Kategori">${chips}</div><h2 style="margin:6px 0 0">${esc(c[1])} · ${mine.filter(kOk).length}/${c[2]}</h2><div class="kgrid">${st}</div>${card}</div>`;
}
function kCard(d) {
  if (!kOk(d)) return `<section class="jcard"><b>${esc(d.t)}</b><span class="jmut">Terbuka setelah kamu menyelesaikan kisah ini.</span><a class="jb" href="${kaRoute(d.src)}" style="min-height:48px;display:flex;align-items:center;justify-content:center;text-decoration:none">Baca kisahnya</a></section>`;
  const j = kJudul(d.src);
  return `<section class="jcard" id="kCard" aria-label="${esc(d.t)}"><div class="jrow sp"><h2>${esc(d.t)}</h2><button class="nz-b" data-kopen="" aria-label="Tutup kartu">×</button></div>
    ${typeof ayatHTML === 'function' && AYAT ? ayatHTML(d.key) : '<span class="jmut">Memuat ayat…</span>'}
    <div class="jcard" style="background:var(--jsoft)"><b>Sumber doa ini</b><span class="jmut">${esc(d.ref)}. Terjemah Kemenag. Dalil dan terjemah diperiksa ustadz.</span>${j ? `<a href="${kaRoute(d.src)}" class="jb ghost" style="min-height:48px;display:flex;align-items:center;justify-content:center;text-decoration:none">Baca lagi: ${esc(j)}</a>` : ''}</div></section>`;
}
document.addEventListener('click', e => {
  if (document.body.dataset.view !== 'kotak') return;
  const c = e.target.closest('[data-kcat]'), o = e.target.closest('[data-kopen]'), dd = e.target.closest('[data-kdd]');
  if (c) { KI.cat = c.dataset.kcat || null; KI.dd = false; KI.open = null; renderKotak(); return window.scrollTo(0, 0); }
  if (dd) { KI.dd = !KI.dd; return renderKotak(); }
  if (o) { KI.open = o.dataset.kopen || null; renderKotak(); const k = $('#kCard'); if (k) k.scrollIntoView({ block: 'nearest' }); }
});
