/* =========================================================
   Hafalan Juz 30 (jlb16). Rute: #belajar/hafalan (peta surat) dan #belajar/hf-<nomor surat>.
   Tahap per surat: Dengar, Ikuti, Tutup teks, Setor. Orang tua menyetujui hafal dengan PIN (+10 XP sekali).
   Murajaah: 1, 3, 7, 14 hari setelah disetujui, tanpa XP tambahan.
   Data js/jlb_juz30.json: teks Arab dan terjemah Kemenag dari quran-json, tidak diketik manual.
   Audio hanya rekaman Syaikh Alafasy lewat listenBtn. Jimon dan suara HP tidak membaca Al-Quran.
   Catatan tersimpan di learn2 dengan kunci 'h:<surat>': {ok, d, xp, rv, pr}.
   ========================================================= */
let JZ = null, HX = null;
const HF_RV = [1, 3, 7, 14];
const HF_PH = [['dengar', 'Dengar'], ['ikuti', 'Ikuti'], ['tutup', 'Tutup teks'], ['setor', 'Setor']];
const hfAdult = () => !isKidP();
const hfLoad = () => JZ ? Promise.resolve(JZ) : fetch('js/jlb_juz30.json?v=' + JLB_VER).then(r => r.json()).then(j => (JZ = j));
const hfRec = s => L2()['h:' + s] || {};
const hfSur = s => JZ.find(x => x.s === s);
const hfOrder = () => JZ.slice().sort((a, b) => b.s - a.s);
const hfDone = () => JZ.filter(x => hfRec(x.s).ok).length;
function hfDue(s) {
  const r = hfRec(s), i = r.rv || 0;
  return !!(r.ok && r.d && i < HF_RV.length && todayK() >= addDays(r.d, HF_RV[i]));
}
const hfShuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const hfImg = n => `<img class="hf-bg" src="img/jlb/hafalan/hf-${n}.webp" alt="" loading="lazy" decoding="async" onerror="this.remove()">`;
const hfWords = t => t.split(/\s+/).filter(Boolean);

function renderHafalan(a) {
  const mine = document.body.dataset.view === 'belajar';
  if (!JZ) { $('#v-belajar').innerHTML = '<div class="jload" aria-busy="true"><span></span></div>'; hfLoad().then(() => { if (document.body.dataset.view === 'belajar') renderHafalan(a); }).catch(() => { $('#v-belajar').innerHTML = '<p class="note">Hafalan belum bisa dimuat. Cek koneksi lalu coba lagi.</p>'; }); return; }
  const m = /^hf-(\d+)$/.exec(a || ''), s = m ? Number(m[1]) : 0;
  if (!s) { HX = null; return hfPeta(); }
  if (!hfSur(s)) { location.hash = '#belajar/hafalan'; return; }
  if (!HX || HX.s !== s) HX = { s, ph: 'dengar', i: 0, n: 0, lv: 1, pick: [], chips: null, peek: {}, ask: false, err: '', list: null };
  hfPaint();
}

function hfSay(t) { if (!isKidP()) return ''; return `<div class="jrow"><img src="${jimonFace('senang')}" alt="Jimon" width="56" height="62"><span class="jmsg">${t}</span></div>`; }

function hfPeta() {
  const O = hfOrder(), done = hfDone(), due = O.filter(x => hfDue(x.s));
  const nxt = O.find(x => !hfRec(x.s).ok);
  const tile = x => {
    const r = hfRec(x.s), st = r.ok ? (hfDue(x.s) ? 'due' : 'ok') : (r.pr ? 'go' : '');
    const lab = r.ok ? (st === 'due' ? 'Waktunya diulang' : 'Sudah hafal') : (r.pr ? 'Sedang dihafal' : 'Belum');
    return `<a class="hf-tile ${st}" href="#belajar/hf-${x.s}" aria-label="${esc(x.n)}, ${esc(x.m)}, ${x.v.length} ayat, ${lab}">${hfImg(x.s)}<b>${x.s}</b><span>${esc(x.n)}</span><em>${esc(x.m)}</em><small>${x.v.length} ayat</small><i aria-hidden="true">${r.ok ? (st === 'due' ? '⟳' : '✓') : ''}</i></a>`;
  };
  $('#v-belajar').innerHTML = `<div class="jw jkidw"><div class="jrow sp" style="padding-top:8px"><span class="jrow" style="gap:6px">${back('#belajar', 'Ke Belajar')}<h1>Hafalan Juz 30</h1></span>${jsoundBtn()}</div>
    ${hfSay(due.length ? 'Ada ' + due.length + ' surat yang waktunya diulang. Yuk murajaah dulu!' : nxt ? 'Mulai dari yang pendek ya. Coba surat ' + esc(nxt.n) + '.' : 'MasyaAllah, semua surat sudah hafal!')}
    <section class="jcard" style="background:var(--jkidcard)"><div class="jrow sp"><b>${done} dari ${JZ.length} surat hafal</b><span class="jpill">+10 XP per surat</span></div>
      <div class="jbar" role="progressbar" aria-valuemin="0" aria-valuemax="${JZ.length}" aria-valuenow="${done}"><i style="width:${Math.round(done / JZ.length * 100)}%"></i></div>
      ${due.length ? `<div class="jrow" style="flex-wrap:wrap;gap:6px">${due.map(x => `<a class="jchip" href="#belajar/hf-${x.s}" data-hfmur="${x.s}">Ulang ${esc(x.n)}</a>`).join('')}</div>` : ''}</section>
    <div class="hf-grid">${O.map(tile).join('')}</div>
    <p class="jmut">Urutan dari An-Nas ke belakang, karena surat pendek lebih mudah dulu. Boleh pilih surat mana saja. Teks dan terjemah dari data Al-Quran Kemenag, rekaman Syaikh Alafasy.</p></div>`;
}

function hfHead(S) {
  const r = hfRec(S.s);
  return `<div class="jrow sp" style="padding-top:8px"><span class="jrow" style="gap:6px">${back('#belajar/hafalan', 'Ke peta surat')}<span><b>${esc(S.n)}</b><br><span class="jmut">QS ${S.s} · ${S.v.length} ayat · ${esc(S.m)}</span></span></span>${jsoundBtn()}</div>
    <div class="hf-ban">${hfImg(S.s)}<div><b>${esc(S.n)}</b><span>${esc(S.m)}</span></div></div>
    <details class="hf-sum"><summary>Rangkuman surat</summary><ul>${(S.r || []).map(t => '<li>' + esc(t) + '</li>').join('')}</ul><p class="jmut">Ringkasan pengantar, bukan terjemah. Terjemah resmi ada di bawah setiap ayat.</p></details>
    ${r.ok ? '<p class="jmut" style="margin:0">✓ Sudah hafal. Boleh diulang kapan saja.</p>' : ''}
    <div class="jtick" role="group" aria-label="Tahap hafalan">${HF_PH.map(([k, n]) => `<button class="jchip" data-hfph="${k}" aria-pressed="${HX.ph === k}">${n}</button>`).join('')}</div>`;
}

function hfPaint() {
  arabicFont();
  const S = hfSur(HX.s), el = $('#v-belajar');
  let body = '';
  if (HX.ph === 'dengar') body = hfDengar(S);
  else if (HX.ph === 'ikuti') body = hfIkuti(S);
  else if (HX.ph === 'tutup') body = hfTutup(S);
  else if (HX.ph === 'rv') body = hfRv(S);
  else body = hfSetor(S);
  el.innerHTML = `<div class="jw jkidw">${hfHead(S)}${body}</div>`;
}

const hfAyat = (S, i, extra = '') => `<div class="jcard hf-ay"><span class="jpill">${i + 1}</span><div class="jar" lang="ar">${esc(S.v[i][0])}</div><p class="jtr">${esc(S.v[i][1])}</p>${listenBtn({ s: S.s, a: i + 1, b: i + 1 })}${extra}</div>`;

function hfDengar(S) {
  return `${hfSay('Dengarkan dulu pelan-pelan. Putar satu ayat, lalu putar lagi.')}
    <section class="jcard"><b>Dengarkan satu surat penuh</b>${listenBtn({ s: S.s, a: 1, b: S.v.length })}</section>
    ${S.v.map((v, i) => hfAyat(S, i)).join('')}
    <p class="jmut">Jika tombol Dengarkan tidak muncul, nyalakan suara di tombol suara di atas.</p>
    ${jbtn('Lanjut ke Ikuti', 'data-hfph="ikuti"', 'gold block')}`;
}

function hfIkuti(S) {
  const i = HX.i, last = i >= S.v.length - 1, dots = [0, 1, 2].map(k => `<span class="hf-dot ${k < HX.n ? 'on' : ''}" aria-hidden="true"></span>`).join('');
  return `${hfSay('Putar ayatnya, lalu ikuti bacaannya 3 kali. Ketuk tombol setiap selesai.')}
    <div class="jrow sp"><b>Ayat ${i + 1} dari ${S.v.length}</b><span class="hf-dots" role="img" aria-label="Diikuti ${HX.n} dari 3 kali">${dots}</span></div>
    ${hfAyat(S, i)}
    ${HX.n < 3 ? jbtn('Sudah kuikuti (' + HX.n + '/3)', 'data-hfn', 'gold block') : jbtn(last ? 'Lanjut ke Tutup teks' : 'Ayat berikutnya', 'data-hfnext', 'gold block')}
    <div class="jrow ka-nav">${i > 0 ? jbtn('Ayat sebelumnya', 'data-hfprev', 'ghost') : ''}</div>`;
}

/* Tutup teks: tingkat 1 sebagian kata ditutup, tingkat 2 hanya kata pertama, tingkat 3 susun kata */
function hfBlank(S, idx, lv) {
  const W = hfWords(S.v[idx][0]);
  return W.map((w, k) => {
    const hide = lv === 1 ? k % 3 === 2 : k > 0, key = idx + ':' + k;
    if (!hide || HX.peek[key]) return `<span class="hf-w">${esc(w)}</span>`;
    return `<button class="hf-w hf-hide" data-hfpeek="${key}" aria-label="Kata ke-${k + 1} ditutup, ketuk untuk melihat">• • •</button>`;
  }).join(' ');
}
function hfSusun(S, idx) {
  const W = hfWords(S.v[idx][0]);
  if (!HX.chips) { HX.chips = hfShuffle(W.map((w, k) => k)); HX.pick = []; }
  const used = HX.pick;
  return `<div class="jar hf-built" lang="ar" aria-live="polite">${used.map(k => `<span class="hf-w">${esc(W[k])}</span>`).join(' ') || '<span class="jmut" style="font-size:1rem">Ketuk kata sesuai urutan ayat</span>'}</div>
    <div class="hf-chips" lang="ar">${HX.chips.map(k => `<button class="jchip hf-chip" data-hfchip="${k}" ${used.includes(k) ? 'disabled' : ''}>${esc(W[k])}</button>`).join('')}</div>
    <p id="hfErr" class="jmut" role="alert">${esc(HX.err)}</p>`;
}
function hfTutup(S) {
  const i = HX.i, lv = HX.lv;
  const lab = lv === 1 ? 'Tingkat 1: sebagian kata ditutup' : lv === 2 ? 'Tingkat 2: hanya kata pertama' : 'Tingkat 3: susun kata';
  let m = '';
  if (lv < 3) m = `<div class="jcard hf-ay"><div class="jar" lang="ar">${hfBlank(S, i, lv)}</div>${listenBtn({ s: S.s, a: i + 1, b: i + 1 })}<p class="jmut">Bacakan ayatnya. Ketuk • • • kalau perlu mengintip.</p></div>${jbtn('Aku bisa, lanjut', 'data-hflv', 'gold block')}`;
  else m = `<div class="jcard hf-ay"><p class="jtr">${esc(S.v[i][1])}</p>${hfSusun(S, i)}${listenBtn({ s: S.s, a: i + 1, b: i + 1 })}</div>`;
  return `${hfSay('Teksnya makin sedikit. Kamu pasti bisa!')}
    <div class="jrow sp"><b>Ayat ${i + 1} dari ${S.v.length}</b><span class="jpill">${lab}</span></div>${m}
    <div class="jrow ka-nav">${i > 0 || lv > 1 ? jbtn('Mundur', 'data-hfprev', 'ghost') : ''}</div>`;
}

function hfSetor(S) {
  const r = hfRec(S.s);
  if (r.ok) return `${hfSay('Surat ini sudah hafal. MasyaAllah! Ulang lagi supaya tidak lupa.')}
    <section class="jcard"><b>Murajaah</b><p class="jmut">${hfDue(S.s) ? 'Sudah waktunya diulang hari ini.' : 'Ulang kapan saja kamu mau.'}</p>${jbtn('Mulai murajaah', 'data-hfrv="' + S.s + '"', 'gold block')}</section>`;
  if (!isKidP()) return `<section class="jcard"><b>Setor hafalan</b><p class="jmut">Bacakan seluruh surat ${esc(S.n)} dari ingatan tanpa melihat teks. Jika sudah lancar, catat sebagai hafal. XP didapat sekali: +10.</p>${jbtn('Saya sudah hafal', 'data-hfok', 'navy block')}</section><p class="jmut">Belum yakin? Kembali ke tahap Tutup teks dan ulangi dulu.</p>`;
  return `${hfSay('Kalau sudah hafal, bacakan dari ingatan kepada Ayah atau Ibu.')}
    <section class="jcard"><b>Setor hafalan</b>
      <p class="jmut">Bacakan seluruh surat ${esc(S.n)} tanpa melihat teks. Ayah atau Ibu menyimak, lalu memasukkan PIN untuk menyetujui. XP didapat sekali: +10.</p>
      ${HX.ask ? `<label for="hfPin"><b>PIN Ayah atau Ibu</b></label><input id="hfPin" class="inp" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><p id="hfErr" class="jmut" role="alert">${esc(HX.err)}</p>${jbtn('Setujui hafal', 'data-hfok', 'navy block')}${jbtn('Batal', 'data-hfask="0"', 'ghost block')}`
        : jbtn('Aku sudah hafal, minta disimak', 'data-hfask="1"', 'gold block')}</section>
    <p class="jmut">Belum yakin? Kembali ke tahap Tutup teks dan ulangi dulu.</p>`;
}

function hfRv(S) {
  const L = HX.list, k = HX.k || 0, i = L[k];
  if (!HX.chips) { HX.chips = null; }
  return `${hfSay('Murajaah: susun kata dari ayat acak. Mengulang membuat hafalan kuat.')}
    <div class="jrow sp"><b>Ayat ${i + 1} (${k + 1} dari ${L.length})</b></div>
    <div class="jcard hf-ay"><p class="jtr">${esc(S.v[i][1])}</p>${hfSusun(S, i)}${listenBtn({ s: S.s, a: i + 1, b: i + 1 })}</div>`;
}

function hfRvStart(s) {
  const S = hfSur(s), n = Math.min(3, S.v.length), all = S.v.map((v, i) => i);
  HX = { s, ph: 'rv', i: 0, n: 0, lv: 3, pick: [], chips: null, peek: {}, ask: false, err: '', list: hfShuffle(all).slice(0, n), k: 0 };
  hfPaint();
}

function hfSave(S, upto) { l2put('h:' + S.s, x => { x.pr = Math.max(x.pr || 0, upto); }); }
function hfSayJimon() { if (isKidP() && typeof jbuddyReact === 'function') jbuddyReact('kisah', 2200); }

async function hfApprove() {
  const S = hfSur(HX.s);
  if (isKidP()) {
    const pin = ($('#hfPin') && $('#hfPin').value || '').trim();
    if (!/^\d{4}$/.test(pin)) { HX.err = 'PIN harus 4 angka.'; return hfPaint(); }
    if (typeof ortu !== 'function' || typeof ortuHash !== 'function') { HX.err = 'Muat ulang halaman, lalu coba lagi.'; return hfPaint(); }
    const O = ortu();
    if (!O.pin) { HX.err = 'PIN orang tua belum dibuat. Buat dulu di Saya, Untuk Ayah dan Ibu.'; return hfPaint(); }
    const h = await ortuHash(pin);
    if (h !== O.pin) { HX.err = 'PIN salah.'; return hfPaint(); }
  }
  let first = false;
  l2put('h:' + S.s, x => { if (!x.ok) { x.ok = 1; x.d = todayK(); x.rv = 0; x.xp = (x.xp || 0) + 10; first = true; } });
  HX.ask = false; HX.err = '';
  hfSayJimon(); jvoice('b_mumtaz'); if (typeof bell !== 'undefined' && bell) ding();
  jtoast(first ? (isKidP() ? 'MasyaAllah! Surat ' : 'Alhamdulillah. Surat ') + S.n + ' hafal. +10 XP' : 'Sudah tercatat hafal.');
  hfPaint();
}

document.addEventListener('click', e => {
  if (document.body.dataset.view !== 'belajar' || !HX) {
    const m0 = e.target.closest('[data-hfmur]'); if (m0) { const s = Number(m0.dataset.hfmur); e.preventDefault(); location.hash = '#belajar/hf-' + s; setTimeout(() => { if (JZ) hfRvStart(s); }, 350); }
    return;
  }
  const t = e.target.closest('[data-hfph],[data-hfn],[data-hfnext],[data-hfprev],[data-hflv],[data-hfpeek],[data-hfchip],[data-hfask],[data-hfok],[data-hfrv]');
  if (!t) return;
  const S = hfSur(HX.s), ds = t.dataset;
  if (ds.hfph) { HX.ph = ds.hfph; HX.i = 0; HX.n = 0; HX.lv = 1; HX.chips = null; HX.peek = {}; HX.err = ''; HX.ask = false; return hfPaint(); }
  if (t.hasAttribute('data-hfn')) { HX.n = Math.min(3, HX.n + 1); return hfPaint(); }
  if (t.hasAttribute('data-hfnext')) { if (HX.i >= S.v.length - 1) { hfSave(S, S.v.length); HX.ph = 'tutup'; HX.i = 0; HX.n = 0; HX.lv = 1; HX.peek = {}; } else { HX.i++; HX.n = 0; hfSave(S, HX.i); } return hfPaint(); }
  if (t.hasAttribute('data-hfprev')) { if (HX.ph === 'ikuti') { HX.i = Math.max(0, HX.i - 1); HX.n = 0; } else if (HX.lv > 1) { HX.lv--; HX.chips = null; } else { HX.i = Math.max(0, HX.i - 1); HX.lv = 1; HX.chips = null; } return hfPaint(); }
  if (t.hasAttribute('data-hflv')) { HX.lv = Math.min(3, HX.lv + 1); HX.chips = null; HX.err = ''; return hfPaint(); }
  if (ds.hfpeek) { HX.peek[ds.hfpeek] = true; return hfPaint(); }
  if (ds.hfchip !== undefined) {
    const idx = Number(ds.hfchip), ay = HX.ph === 'rv' ? HX.list[HX.k] : HX.i, W = hfWords(S.v[ay][0]);
    if (W[idx] !== W[HX.pick.length]) { HX.err = 'Belum tepat. Coba lagi.'; return hfPaint(); }
    HX.pick.push(idx); HX.err = '';
    if (HX.pick.length === W.length) {
      jtoast('Tepat!');
      if (HX.ph === 'rv') {
        if (HX.k < HX.list.length - 1) { HX.k++; HX.chips = null; HX.pick = []; return hfPaint(); }
        l2put('h:' + S.s, x => { x.rv = (x.rv || 0) + 1; x.rl = todayK(); });
        jtoast('Murajaah selesai. Barakallahu fiik!'); jvoice('c_bagus'); HX.ph = 'setor'; HX.chips = null; return hfPaint();
      }
      if (HX.i >= S.v.length - 1) { hfSave(S, S.v.length); HX.ph = 'setor'; HX.chips = null; HX.lv = 1; return hfPaint(); }
      HX.i++; HX.lv = 1; HX.chips = null; HX.pick = []; HX.peek = {}; hfSave(S, HX.i);
    }
    return hfPaint();
  }
  if (ds.hfask !== undefined) { HX.ask = ds.hfask === '1'; HX.err = ''; return hfPaint(); }
  if (t.hasAttribute('data-hfok')) return hfApprove();
  if (ds.hfrv) return hfRvStart(Number(ds.hfrv));
});
