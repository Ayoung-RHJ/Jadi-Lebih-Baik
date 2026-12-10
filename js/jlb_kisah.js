/* =========================================================
   Kisah Akhlak (anak): rak + Buku Kisahku, 8 halaman bergambar, Bacakan (suara HP, kalimat disorot),
   2 momen memilih, Pesan dari kisah ini, 10 soal (8 model), hasil dan renungan.
   Isi kisah ada di js/jlb_kisahdata.js (KA). Gambar: img/jlb/kisah/k<n>_<0..8>.webp (0 = sampul).
   Progres di jlb:learn2 'ka:<n>' (ikut gabung per kisah saat sinkron): done, mum, best, xp.
   XP: selesai pertama kali +10, Mumtaz (9–10 benar) pertama kali +5. Kisah Pilihan lama tidak dipakai lagi; XP-nya tetap.
   ========================================================= */
/* jlb15: the same reader serves three series. Akhlak ids are numbers (key 'ka:<n>'); Rasulullah and Para Nabi ids are strings
   'kr:<bab>' and 'kn:<nomor>' (their data: jlb_kisah_rasul.js KR, jlb_kisah_nabi.js KN). Pictures: img/jlb/kisah/<K.img>_p<1..8>.webp, cover = p1. */
const kaKey = n => typeof n === 'string' ? n : 'ka:' + n;
const kaAll = () => KA.concat(typeof KR !== 'undefined' ? KR : [], typeof KN !== 'undefined' ? KN : []);
const kaFind = n => kaAll().find(k => k.n === n);
const kaSer = n => typeof n === 'string' ? n.slice(0, 2) : 'ka';
const kaList = n => { const s = kaSer(n); return s === 'kr' ? (typeof KR !== 'undefined' ? KR : []) : s === 'kn' ? (typeof KN !== 'undefined' ? KN : []) : KA; };
const kaBack = n => '#belajar/' + kaSer(n);
const kaRoute = n => '#belajar/' + (typeof n === 'string' ? n.replace(':', '-') : 'ka-' + n);
const kaImg = (n, i) => { if (typeof n !== 'string') return jimg('kisah/k' + n + '_' + i + '.webp'); const K = kaFind(n); return jimg('kisah/' + (K ? K.img : 'kosong') + '_p' + Math.max(1, i) + '.webp'); };
const kaRec = n => L2()[kaKey(n)] || {};
const kaProg = () => jget('kaprog', {}) || {};
let KX = null;            // kisah yang sedang dibuka
let KAPET = 0;            // elus Jimon di rak
const KA_J0 = jimg('jimon/pose/p_membaca.webp');

/* ---- suara HP: kalimat demi kalimat, tanpa teks Arab ---- */
function kaSents(t) {   // split into sentences without lookbehind (older iPhones)
  const s = t.replace(/\s+/g, ' ').trim(), out = []; let a = 0;
  const re = /[.!?…]["”’]?\s+(?=["“‘]?[A-Z0-9])/g; let m;
  while ((m = re.exec(s))) { const end = m.index + m[0].trimEnd().length; out.push(s.slice(a, end)); a = m.index + m[0].length; }
  out.push(s.slice(a)); return out.filter(Boolean);
}
const kaSpeakTxt = t => t.replace(/\s*ﷺ/g, '').replace(/[“”"]/g, '');
function kaStop() { if (KX) { KX.run = (KX.run || 0) + 1; KX.reading = false; KX.cur = -1; } try { speechSynthesis.cancel(); } catch (e) {} }
function kaSpeak(list, onSent, onEnd) {
  const run = KX.run = (KX.run || 0) + 1;
  const go = i => {
    if (!KX || KX.run !== run) return;
    if (i >= list.length) return onEnd && onEnd();
    onSent && onSent(i);
    try { const u = new SpeechSynthesisUtterance(kaSpeakTxt(list[i])); u.lang = 'id-ID'; u.rate = .92;
      u.onend = () => setTimeout(() => go(i + 1), 120); u.onerror = () => go(i + 1); speechSynthesis.speak(u); }
    catch (e) { setTimeout(() => go(i + 1), 1500); }
  };
  try { speechSynthesis.cancel(); } catch (e) {}
  go(0);
}
const kaTTS = () => 'speechSynthesis' in window;

/* ---- Jimon kecil di samping teks ---- */
function kaJimon(img, say, src, cls = '') {
  if (!isKidP()) return `<div class="ka-jim ${cls}"><div class="ka-bub">${say}${src ? `<span class="jsrc">${esc(src)}</span>` : ''}</div></div>`;
  return `<div class="ka-jim ${cls}"><img src="${img}" alt="Jimon" class="jbreathe" width="92" height="104"><div class="ka-bub">${say}${src ? `<span class="jsrc">${esc(src)}</span>` : ''}</div></div>`;
}
const kaJimonR = (...a) => isKidP() ? kaJimon(...a) : '';
const kaPoseFor = line => /\?$/.test(line) ? jimg('jimon/suasana/berpikir.webp') : /MasyaAllah|Hebat|Keren|hebat|keren|!$/.test(line) ? jimg('jimon/pose/p_lompat.webp') : jimonFace('senang');

/* ---------------- Rak dan Buku Kisahku ---------------- */
function renderKARak() {
  KX = null;
  const P = kaProg(), mum = KA.filter(k => kaRec(k.n).mum).length, done = KA.filter(k => kaRec(k.n).done).length;
  const say = KAPET ? (KAPET % 3 ? 'Prrr… aku suka dibacakan cerita!' : 'Hihihi, geli!') : done ? 'Mau baca kisah apa lagi hari ini? Aku temani!' : 'Mau baca kisah apa hari ini? Aku temani!';
  const covers = KA.map(k => kaRec(k.n).mum ? `<img src="${kaImg(k.n, 0)}" alt="Sampul ${esc(k.t)}" loading="lazy">` : `<i aria-hidden="true"></i>`).join('');
  const row = k => { const r = kaRec(k.n), pg = P[k.n];
    const st = r.mum ? ['Mumtaz ★', 'mum'] : r.done ? ['Selesai · ' + (r.best || 0) + '/10', 'done'] : pg ? ['Hal. ' + pg, 'now'] : ['Baru', 'new'];
    return `<a class="ka-row" href="#belajar/ka-${k.n}"><img src="${kaImg(k.n, 0)}" alt="" width="96" height="54" loading="lazy" decoding="async"><span class="ka-rt"><b>${esc(k.t)}</b><span class="jmut">8 halaman · 10 soal · ${esc(k.tema)}</span></span><span class="ka-st ${st[1]}">${st[0]}</span></a>`; };
  $('#v-belajar').innerHTML = `<div class="jw jkidw">
    <section class="ka-head"><img class="bg" src="${jimg('langit/sky_' + skyNow() + '.webp')}" alt="">
      <div class="jrow ka-top">${back('#belajar/kisah')}<b>Kisah Akhlak</b>${jsoundBtn()}</div>
      <div class="ka-say" aria-live="polite">${say}</div>
      <button class="ka-pet" data-kapet aria-label="Elus Jimon"><img src="${KA_J0}" alt="Jimon membaca" class="${KAPET ? 'jwig' : 'jbreathe'}"></button></section>
    <section class="jcard" style="background:var(--jkidcard)"><div class="jrow sp"><h2>Buku Kisahku</h2><span class="jpill">${mum} / ${KA.length} sampul</span></div>
      <div class="ka-covers">${covers}</div><span class="jmut">Selesaikan kisah dengan nilai Mumtaz (9 atau 10 benar) untuk mendapat sampulnya.</span></section>
    <h2>Pilih kisah</h2><div class="ka-list">${KA.map(row).join('')}</div>
    <p class="jmut">Selesai pertama kali +10 XP. Nilai Mumtaz pertama kali +5 XP.</p></div>`;
}

/* ---------------- Satu kisah ---------------- */
function kaOpen(n) {
  const K = kaFind(n); if (!K) return null;
  if (!KX || KX.n !== n) {
    const pg = Math.min(7, Math.max(0, (kaProg()[n] || 1) - 1));
    KX = { n, K, ph:'baca', pg, picked:{}, tried:{}, heard:{}, cur:-1, run:0, order:{} };
    K.pages.forEach((p, i) => { if (p.ch) KX.order[i] = shuffle(p.ch.o.map((t, j) => j)); });
    for (let i = 0; i < 9; i++) { const im = new Image(); im.decoding = 'async'; im.src = kaImg(n, i); }   // disimpan untuk dibaca tanpa internet
    jvoice('k_mulai');
  }
  return KX;
}
function renderKAStory(n) {
  if (!kaOpen(n)) { location.hash = kaBack(n); return; }
  if (KX.ph === 'gulung') return paintKAGulung();
  if (KX.ph === 'pesan') return paintKAPesan();
  if (KX.ph === 'soal') return paintKASoal();
  if (KX.ph === 'hasil') return paintKAHasil();
  paintKAPage();
}
function kaHead(sub) {
  return `<div class="jrow" style="padding-top:8px">${back(kaBack(KX.n), 'Ke daftar kisah')}<b class="ka-title">${esc(KX.K.t)}</b><span class="jmut ka-sub">${sub}</span>${jsoundBtn()}</div>`;
}
function paintKAPage() {
  const K = KX.K, i = KX.pg, P = K.pages[i], C = P.ch, solved = !C || KX.picked[i] === C.best, tried = KX.tried[i] || [];
  const all = [P.a, P.b]; let si = 0;
  const para = t => !t ? '' : `<p>${kaSents(t).map(s => `<span class="ka-s${KX.cur === si++ ? ' on' : ''}">${esc(s)}</span>`).join(' ')}</p>`;
  const dots = K.pages.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('');
  let jim = '';
  if (C) {
    const pk = KX.picked[i];
    jim = pk === undefined && !tried.length ? kaJimon(jimg('jimon/suasana/berpikir.webp'), 'Hmm… kalau kamu jadi tokohnya, apa yang kamu lakukan?')
      : solved ? kaJimon(jimg('jimon/pose/p_lompat.webp'), 'MasyaAllah, pilihan yang baik! Ayo lihat apa yang terjadi!', '', 'ka-hop')
      : kaJimon(jimonFace('peduli'), esc(C.nudge), C.nd ? 'dalil: ' + C.nd : '');
  } else if (KX.heard[i] && P.j) jim = kaJimonR(kaPoseFor(P.j), esc(P.j), P.jd ? 'dalil: ' + P.jd : '', 'ka-rise');
  else jim = kaJimonR(jimg('jimon/pose/p_duduk_dengar.webp'), KX.reading ? 'Aku ikut mendengarkan…' : i === 0 ? 'Tekan Bacakan, aku ikut dengar ceritanya!' : 'Lanjut! Kita baca halaman ini bersama.');
  const choice = C ? `<span class="ka-tag">Kamu yang memilih!</span><h2>${esc(C.q)}</h2>
    <div class="ka-opts">${KX.order[i].map(j => { const ok = solved && j === C.best, no = tried.includes(j);
      return `<button data-kach="${j}" class="${ok ? 'ok' : no ? 'no' : ''}" ${solved || no ? 'disabled' : ''} aria-pressed="${ok}">${esc(C.o[j])}</button>`; }).join('')}</div>` : '';
  $('#v-belajar').innerHTML = `<div class="jw jkidw ka-paper">${kaHead('Hal. ' + (i + 1) + ' / 8')}
    <div class="ka-dots" aria-hidden="true">${dots}</div>
    <div class="ka-pic"><img src="${kaImg(K.n, i + 1)}" alt="Gambar halaman ${i + 1}" width="1024" height="576" decoding="async" onload="if(this.naturalHeight>this.naturalWidth)this.parentNode.classList.add('ka-tall')"></div>
    <section class="ka-text" aria-label="Teks cerita">${all.map(para).join('')}</section>
    ${kaTTS() ? `<button class="jb gold block" data-karead aria-pressed="${!!KX.reading}">${KX.reading ? 'Berhenti' : 'Bacakan'}</button>` : ''}
    ${choice}${jim}
    ${i === 7 && solved && K.khutbah ? `<section class="jcard ka-gulbtn">${isKidP() ? `<img class="jbreathe" src="${jimg('jimon/pose/p_buka_gulungan.webp')}" alt="" width="64" height="80" style="flex:none;width:64px;height:auto">` : '<span class="ka-gi" aria-hidden="true"><i></i></span>'}<span><b>Pesan Terakhir Rasulullah</b><br><span class="jmut">Khutbah Wada di Arafah dan Mina, lengkap.</span></span>${jbtn('Buka gulungan', 'data-kagul', 'green')}</section>` : ''}
    <div class="jrow ka-nav">${jbtn('Sebelumnya', 'data-kaprev ' + (i ? '' : 'disabled'), 'ghost')}${solved ? jbtn(i === 7 ? 'Pesan dari kisah ini' : 'Berikutnya', 'data-kanext') : jbtn('Pilih dulu ya', 'disabled')}</div></div>`;
  if (!C && !KX.heard[i] && !KX.reading) { clearTimeout(KX.tm); const w = (P.a + ' ' + P.b).split(' ').length; KX.tm = setTimeout(() => { if (KX && KX.ph === 'baca' && KX.pg === i && !KX.reading) { KX.heard[i] = true; paintKAPage(); } }, Math.max(7000, w * 260)); }
}
function kaRead() {
  if (KX.reading) { kaStop(); return paintKAPage(); }
  const P = KX.K.pages[KX.pg], list = kaSents(P.a).concat(kaSents(P.b)), pg = KX.pg;
  KX.reading = true; clearTimeout(KX.tm); paintKAPage();
  kaSpeak(list, i => { KX.cur = i; if (KX.pg === pg && KX.ph === 'baca') paintKAPage(); },
    () => { if (!KX || KX.pg !== pg) return; KX.reading = false; KX.cur = -1; KX.heard[pg] = true; jvoice('meong_1'); paintKAPage(); });
}

/* ---------------- Gulungan: Pesan Terakhir (bab 23) ---------------- */
function paintKAGulung() {
  const H = KX.K.khutbah; if (!H) { KX.ph = 'baca'; return paintKAPage(); }
  let n = 0;
  $('#v-belajar').innerHTML = `<div class="jw jkidw">${kaHead('Pesan terakhir')}
    ${isKidP() ? `<img class="jbreathe" src="${jimg('jimon/pose/p_buka_gulungan.webp')}" alt="Jimon membuka gulungan" width="140" height="170" style="display:block;margin:0 auto;width:120px;height:auto">` : ''}
    <section class="jscroll" aria-label="${esc(H.judul)}"><i class="rod" aria-hidden="true"></i><div class="sc-body"><i class="tape" aria-hidden="true"></i>
      <h2>${esc(H.judul)}</h2><span class="sc-sub">${esc(H.sub)}</span>
      ${H.g.map(g => `<h3>${esc(g.h)}</h3><ol start="${n + 1}">${g.i.map(t => { n++; return `<li>${esc(t)}</li>`; }).join('')}</ol>`).join('')}
      <span class="sc-src">${esc(H.sumber)}</span></div><i class="rod" aria-hidden="true"></i></section>
    <button class="jb block jwshare" data-kagulshare>Bagikan ke WhatsApp</button>
    <div class="jrow ka-nav">${jbtn('Kembali ke cerita', 'data-kagulback', 'ghost')}${jbtn('Pesan dari kisah ini', 'data-kagulnext')}</div></div>`;
}
async function kaGulungImage() {
  const H = KX.K.khutbah, W = 1080, c = document.createElement('canvas'), x = c.getContext('2d'), F = (w, s) => `${w} ${s}px Georgia, 'Times New Roman', serif`;
  const wrap = (t, maxW, font) => { x.font = font; const out = []; let cur = ''; t.split(' ').forEach(w => { const m = cur ? cur + ' ' + w : w; if (x.measureText(m).width > maxW && cur) { out.push(cur); cur = w; } else cur = m; }); out.push(cur); return out; };
  const L = []; let y = 250, n = 0; const IW = W - 300;
  L.push(['t', H.judul, 76, '#5A3A12', y - 100]); L.push(['s', H.sub, 36, '#8A6B3A', y - 48]);
  H.g.forEach(g => { y += 30; L.push(['h', g.h, 40, '#A85705', y]); y += 58;
    g.i.forEach(t => { n++; wrap(n + '. ' + t, IW, F(500, 36)).forEach(l => { L.push(['p', l, 36, '#33261A', y]); y += 52; }); y += 18; }); });
  L.push(['s', H.sumber + ' · JLB · Jadi Lebih Baik', 30, '#8A6B3A', y + 30]);
  const HT = y + 110; c.width = W; c.height = HT;
  x.fillStyle = '#EAF3FF'; x.fillRect(0, 0, W, HT);
  x.fillStyle = '#FBF1D8'; x.shadowColor = 'rgba(60,40,10,.25)'; x.shadowBlur = 30; x.fillRect(90, 60, W - 180, HT - 120); x.shadowBlur = 0;
  x.fillStyle = '#C79A4B'; x.fillRect(60, 40, W - 120, 36); x.fillRect(60, HT - 76, W - 120, 36);
  x.fillStyle = '#E8C47A'; x.fillRect(60, 48, W - 120, 8); x.fillRect(60, HT - 68, W - 120, 8);
  L.forEach(([k, t, s, col, ly]) => { x.font = F(k === 't' || k === 'h' ? 700 : 500, s); x.fillStyle = col; x.textAlign = k === 't' || k === 's' ? 'center' : 'left'; x.fillText(t, k === 't' || k === 's' ? W / 2 : 150, ly); });
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
async function kaGulungShare() {
  const txt = 'Pesan terakhir Rasulullah (Khutbah Wada) dari JLB · Jadi Lebih Baik.';
  try {
    const blob = await kaGulungImage(), file = new File([blob], 'khutbah-wada.png', { type:'image/png' });
    if (navigator.canShare && navigator.canShare({ files:[file] })) { await navigator.share({ files:[file], title:'Khutbah Wada', text:txt }); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
    jtoast('Gambar tersimpan. Kirim lewat WhatsApp ya.');
  } catch (e) { if (e && e.name === 'AbortError') return; location.href = 'https://wa.me/?text=' + encodeURIComponent(txt); }
}

/* ---------------- Pesan dari kisah ini ---------------- */
function paintKAPesan() {
  if (!AYAT_L) loadAyatL().then(() => { if (KX && KX.ph === 'pesan' && document.body.dataset.view === 'belajar') paintKAPesan(); });
  const K = KX.K;
  const card = p => {
    if (p.k === 'h') return `<div class="ka-pes"><span class="ka-tag g">Hadits</span><p>${esc(p.t)}</p><span class="jsrc">${esc(p.ref)}</span></div>`;
    const A = AYAT_L && AYAT_L[p.key]; if (A) arabicFont();
    return `<div class="ka-pes"><span class="ka-tag g">Ayat</span>${A ? `<div class="jar" lang="ar">${A.ar.map(esc).join(' ۝ ')}</div>${listenBtn(A)}<p class="jtr">${A.id.map(esc).join(' ')}</p><span class="jsrc">${esc(p.ref)} · Terjemah Kemenag</span>` : '<div class="jload"><span></span></div>'}
      <p><b>Inti makna:</b> ${esc(p.t)}</p></div>`;
  };
  $('#v-belajar').innerHTML = `<div class="jw jkidw">${kaHead('Setelah hal. 8')}
    <section class="ka-pesan"><img src="${KA_J0}" alt="" class="ka-pj jbreathe" width="96" height="108"><span class="ka-tag">Pesan dari kisah ini</span>${K.pesan.map(card).join('')}
      ${kaJimonR(jimonFace('senang'), esc(K.jp))}</section>
    ${kaTTS() ? `<button class="jb gold block" data-kapread aria-pressed="${!!KX.reading}">${KX.reading ? 'Berhenti' : 'Bacakan maknanya'}</button>` : ''}
    <p class="jmut">Bacakan hanya membaca makna dalam bahasa Indonesia. Teks Arab tidak dibacakan suara HP; ayat punya tombol rekaman Syaikh Alafasy, hadits tanpa audio.</p>
    <div class="jrow ka-nav">${jbtn('Kembali ke cerita', 'data-kaback', 'ghost')}${jbtn('Lanjut ke soal', 'data-kasoal')}</div></div>`;
}

/* ---------------- Soal ---------------- */
const KA_TY = { pg:'Pilihan ganda', bs:'Benar atau salah?', ur:'Urutkan kejadian', sb:'Siapa yang berkata?', sa:'Sebab dan akibat', pt:'Perasaan tokoh', kb:'Kata baru', dl:'Dalil yang cocok' };
const KA_FACE = { senang:'M8 14c1 1.5 2.4 2.2 4 2.2s3-.7 4-2.2', sedih:'M8 16.5c1-1.5 2.4-2.2 4-2.2s3 .7 4 2.2', takut:'', marah:'M8 16h8', datar:'M8.5 15.5h7', tenang:'M9 15c.9.7 1.9 1 3 1s2.1-.3 3-1' };
const KA_FACE_RX = [
  ['senang', /senang|bangga|lega|gembira|bahagia|syukur|terima kasih|puas|cerah|tertarik|kagum|takjub|haru|sayang|lembut|penyayang/],
  ['sedih', /sedih|kecewa|malu|menangis|menyesal/],
  ['takut', /takut|cemas|khawatir|gemetar|gelisah|bingung/],
  ['marah', /marah|benci|kasar|mengeluh/],
  ['tenang', /tenang|sabar|tenteram|aman|sungguh|bersandar|memaafkan|menguatkan/]
];
function kaFace(label) {
  const l = label.toLowerCase();
  let k = 'datar', at = 1e9;
  KA_FACE_RX.forEach(([n, r]) => { const m = r.exec(l); if (m && m.index < at) { at = m.index; k = n; } });
  return `<svg aria-hidden="true" width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><circle cx="9" cy="10.5" r=".9" fill="currentColor"/><circle cx="15" cy="10.5" r=".9" fill="currentColor"/>${k === 'takut' ? '<ellipse cx="12" cy="15.5" rx="2" ry="2.4"/>' : `<path d="${KA_FACE[k]}"/>`}${k === 'marah' ? '<path d="M7 8.5l3 1.2M17 8.5l-3 1.2"/>' : ''}</svg>`;
}
function kaStartSoal() {
  kaStop();
  KX.ph = 'soal'; KX.qi = 0; KX.ok = 0; KX.res = [];
  KX.qs = KX.K.qs.map(q => Object.assign({}, q, {
    ord: q.ty === 'ur' ? shuffle(q.o.map((_, j) => j)) : q.ty === 'sa' ? shuffle(q.o.map((_, j) => j)) : q.ty === 'bs' || q.ty === 'pt' ? q.o.map((_, j) => j) : shuffle(q.o.map((_, j) => j)) }));
  kaNewQ(); jvoice('o_kuis');
}
function kaNewQ() { KX.sel = null; KX.seq = []; KX.pair = {}; KX.left = 0; KX.chk = false; KX.hint = null; }
const kaCanHint = q => !KX.chk && KX.hint == null && ['pg', 'sb', 'kb', 'dl', 'pt'].includes(q.ty) && q.o.length >= 3;
function kaRight(q) {
  if (q.ty === 'ur') return KX.seq.length === q.o.length && KX.seq.every((v, k) => v === k);
  if (q.ty === 'sa') return q.o.every((_, k) => KX.pair[k] === k);
  return KX.sel === q.r;
}
const kaReady = q => q.ty === 'ur' ? KX.seq.length === q.o.length : q.ty === 'sa' ? Object.keys(KX.pair).length === q.o.length : KX.sel !== null;
function paintKASoal() {
  const q = KX.qs[KX.qi], n = KX.qs.length, ok = KX.chk && kaRight(q);
  const bar = KX.qs.map((_, k) => `<i class="${k < KX.qi ? (KX.res[k] ? 'ok' : 'no') : k === KX.qi ? 'now' : ''}"></i>`).join('');
  const cls = j => { const on = KX.sel === j; if (!KX.chk) return (on ? 'sel' : '') + (KX.hint === j ? ' ka-gone' : ''); return j === q.r ? 'ok' : on ? 'no' : ''; };
  const gone = j => !KX.chk && KX.hint === j ? 'disabled' : '';
  let body = '';
  if (q.ty === 'ur') body = `<span class="jmut">Ketuk kejadian sesuai urutannya. Ketuk lagi untuk membatalkan.</span><div class="ka-opts">${q.ord.map(j => { const pos = KX.seq.indexOf(j), good = KX.chk && pos === j;
      return `<button data-kaur="${j}" class="ka-ur ${pos >= 0 ? 'sel' : ''} ${KX.chk ? (good ? 'ok' : 'no') : ''}" ${KX.chk ? 'disabled' : ''}><span class="ka-n">${pos >= 0 ? pos + 1 : ''}</span>${esc(q.o[j])}${KX.chk && !good ? `<small>urutan ke-${j + 1}</small>` : ''}</button>`; }).join('')}</div>`;
  else if (q.ty === 'sa') {
    const used = Object.values(KX.pair);
    body = `<span class="jmut">Ketuk perbuatan, lalu ketuk akibatnya.</span><div class="ka-sa">${q.o.map((p, k) => { const e = KX.pair[k], good = KX.chk && e === k;
        return `<button data-kasal="${k}" class="ka-cause ${KX.left === k ? 'sel' : ''} ${KX.chk ? (good ? 'ok' : 'no') : ''}" ${KX.chk ? 'disabled' : ''}><b>${esc(p[0])}</b><span class="ka-arrow">→ ${e !== undefined ? esc(q.o[e][1]) : '<i class="jmut">pilih akibatnya</i>'}</span>${KX.chk && !good ? `<small>Yang benar: ${esc(p[1])}</small>` : ''}</button>`; }).join('')}</div>
      ${KX.chk ? '' : `<div class="ka-pool">${q.ord.map(j => `<button data-kasar="${j}" class="jchip" ${used.includes(j) || KX.left === null ? 'disabled' : ''}>${esc(q.o[j][1])}</button>`).join('')}</div>`}`;
  }
  else if (q.ty === 'pt') body = `<div class="ka-faces">${q.ord.map(j => `<button data-kaopt="${j}" class="${cls(j)}" ${KX.chk ? 'disabled' : gone(j)} aria-pressed="${KX.sel === j}">${kaFace(q.o[j])}<b>${esc(q.o[j])}</b></button>`).join('')}</div>`;
  else body = `<div class="ka-opts ${q.ty === 'bs' ? 'two' : ''}">${q.ord.map(j => `<button data-kaopt="${j}" class="${cls(j)}" ${KX.chk ? 'disabled' : gone(j)} aria-pressed="${KX.sel === j}">${esc(q.o[j])}</button>`).join('')}</div>`;
  const qtext = q.ty === 'sb' ? `<b class="ka-qh">Siapa yang berkata seperti ini?</b><div class="ka-quote">${esc(q.q)}</div>`
    : q.ty === 'kb' ? `<b class="ka-qh">${esc(q.q).replace(esc(q.w), '<mark>' + esc(q.w) + '</mark>')}</b>` : `<b class="ka-qh">${esc(q.q)}</b>`;
  const tip = { pg:'Ingat lagi ceritanya. Pelan-pelan saja!', bs:'Benar atau salah, ya?', ur:'Ingat lagi urutan ceritanya.', sb:'Siapa ya yang berkata begitu?', sa:'Apa yang terjadi karena perbuatan itu?', pt:'Coba bayangkan jadi tokohnya saat itu…', kb:'Ingat kalimatnya di cerita.', dl:'Ingat Pesan dari kisah ini.' }[q.ty];
  const hinted = KX.hint != null;
  const fb = !KX.chk ? kaJimon(jimg('jimon/pose/p_' + (hinted ? 'menunjuk' : 'berpikir') + '.webp'), hinted ? 'Aku coret satu jawaban yang salah. Sekarang pilih yang paling tepat, ya!' : tip) : ok ? kaJimon(hinted ? jimg('jimon/pose/p_kaget_senang.webp') : jimonFace('tertawa'), (hinted ? 'Benar! Kamu mau bertanya dan berusaha. Itu hebat.' : jpick(['MasyaAllah, benar!', 'Tepat! Kamu menyimak dengan baik.', 'Hebat, kamu ingat!'])) + (q.ex ? ' ' + esc(q.ex[0].toUpperCase() + q.ex.slice(1)) + '.' : ''), '', 'ka-rise')
    : kaJimon(jimonFace('peduli'), 'Hampir! Lihat jawaban yang benar ya. Kita belajar bersama.' + (q.ex ? ' ' + esc(q.ex[0].toUpperCase() + q.ex.slice(1)) + '.' : ''), '', 'ka-rise');
  $('#v-belajar').innerHTML = `<div class="jw jkidw">${kaHead('Soal ' + (KX.qi + 1) + ' / ' + n)}<div class="ka-qbar" aria-hidden="true">${bar}</div>
    <section class="jcard ka-q" style="background:var(--jkidcard)"><span class="ka-tag b">${KA_TY[q.ty]}</span>${qtext}${body}</section>${fb}
    ${kaCanHint(q) ? jbtn('Minta petunjuk Jimon', 'data-kahint', 'ghost block') : ''}${!KX.chk ? jbtn('Periksa', 'data-kacheck ' + (kaReady(q) ? '' : 'disabled'), 'block') : KX.qi < n - 1 ? jbtn('Soal berikutnya', 'data-kaqn', 'block') : jbtn('Lihat hasil', 'data-kaqn', 'green block')}</div>`;
}

/* ---------------- Hasil dan renungan ---------------- */
function kaFinish() {
  const n = KX.n, before = kaRec(n), mum = KX.ok >= 9;
  let gain = 0, cover = false;
  l2put(kaKey(n), x => { x.best = Math.max(x.best || 0, KX.ok); x.tries = (x.tries || 0) + 1; x.last = todayK(); x.ti = KX.K.t; x.cv = typeof n === 'string' ? KX.K.img + '_p1' : 'k' + n + '_1';
    if (!x.done) { x.done = 1; x.d = todayK(); x.xp = (x.xp || 0) + 10; gain += 10; }
    if (mum && !x.mum) { x.mum = 1; x.md = todayK(); x.xp = (x.xp || 0) + 5; gain += 5; cover = true; } });
  const P = kaProg(); delete P[n]; jset('kaprog', P);
  KX.gain = gain; KX.cover = cover; KX.first = !before.done; KX.ph = 'hasil';
  if (typeof jbuddyReact === 'function') jbuddyReact('kisah', 2600);
  if (typeof jimonMood === 'function') jimonMood('kisah'); else { const J = jget('jimon', {}) || {}; J.kisah = todayK(); jset('jimon', J); }
  kidAutoMis('belajar');
  jvoice(mum ? 'b_mumtaz' : 'c_bagus'); bell && ding();
  paintKAHasil();
}
function paintKAHasil() {
  const K = KX.K, mum = KX.ok >= 9, R = (jget('ren', {}) || {})[K.n], LST = kaList(K.n), mumN = LST.filter(k => kaRec(k.n).mum).length;
  $('#v-belajar').innerHTML = `<div class="jw jkidw">
    <section class="ka-head tall"><img class="bg" src="${jimg('langit/sky_' + skyNow() + '.webp')}" alt="">
      <div class="ka-say c">${mum ? 'Mumtaz! Kamu menyimak ceritanya dengan sangat baik.' : 'Alhamdulillah, kisahnya selesai! Terima kasih sudah membaca bersamaku.'}</div>
      <img class="ka-cheer ${mum ? 'ka-hop' : 'jbreathe'}" src="${jimg(mum ? 'jimon/pose/p_lompat.webp' : 'jimon/suasana/bangga.webp')}" alt="Jimon ${mum ? 'melompat gembira' : 'bangga'}">
      ${mum ? '<span class="ka-star s1">★</span><span class="ka-star s2">★</span><span class="ka-star s3">★</span>' : ''}</section>
    <div class="jrow" style="justify-content:center"><span class="jpill">${KX.ok} / 10 benar</span>${KX.gain ? `<span class="jpill gold">+${KX.gain} XP</span>` : ''}</div>
    ${KX.cover ? `<div class="jcard ka-cover pop" style="flex-direction:row;align-items:center;background:var(--jkidcard)"><img src="${kaImg(K.n, 0)}" alt="" width="112" height="63" onerror="this.style.visibility='hidden'"><span><b>Sampul baru di Buku Kisahku!</b><br><span class="jmut">${esc(K.t)} · ${mumN} / ${LST.length} sampul</span></span></div>`
      : !mum ? `<p class="jmut" style="text-align:center">Mumtaz mulai 9 benar. Kamu bisa mencoba soalnya lagi kapan saja untuk mendapat sampulnya.</p>` : ''}
    ${kstkCard(K.n, KX.first)}
    <section class="ka-ren"><span class="ka-tag g">Renungan · tanpa nilai</span><label for="kaRen"><b>${esc(K.ren)}</b></label>
      <textarea id="kaRen" rows="3" maxlength="400" placeholder="Tulis atau ceritakan ke Ayah atau Ibu…">${esc((R && R.t) || '')}</textarea>
      <span class="jmut">Jawabanmu bisa dibaca Ayah dan Ibu di Ruang Orang Tua.</span>${jbtn(R && R.t ? 'Perbarui renungan' : 'Simpan renungan', 'data-karen', 'green block')}</section>
    <div class="jrow ka-nav">${mum ? '' : jbtn('Coba soal lagi', 'data-kasoal', 'ghost')}<a class="jb" href="${kaBack(K.n)}">Kembali ke daftar</a></div>
    ${kaBridge(K)}</div>`;
}

/* ---------------- route + events ---------------- */
function renderKA(a) {
  if (a === 'ka' || a === 'kp' || (a && a.startsWith('kp-'))) return renderKARak();
  if (a === 'kr') return renderKSeri('kr');
  if (a === 'kn') return renderKSeri('kn');
  if (/^k[rn]-\d+$/.test(a)) return renderKAStory(a.slice(0, 2) + ':' + a.slice(3));
  const n = Number(a.slice(3)); return renderKAStory(n);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-kapet],[data-karead],[data-kach],[data-kaprev],[data-kanext],[data-kapread],[data-kaback],[data-kasoal],[data-kaopt],[data-kaur],[data-kasal],[data-kasar],[data-kacheck],[data-kahint],[data-kaqn],[data-karen],[data-kagul],[data-kagulback],[data-kagulnext],[data-kagulshare]');
  if (!t || t.disabled) return;
  const ds = t.dataset;
  if (ds.kapet !== undefined) { KAPET++; jvoice(KAPET % 3 ? 'dengkur' : 'tertawa'); if (typeof jimonMood === 'function') jimonMood('elus'); return renderKARak(); }
  if (!KX) return;
  if (ds.kagul !== undefined) { kaStop(); KX.ph = 'gulung'; window.scrollTo(0, 0); return paintKAGulung(); }
  if (ds.kagulback !== undefined) { KX.ph = 'baca'; KX.pg = 7; window.scrollTo(0, 0); return paintKAPage(); }
  if (ds.kagulnext !== undefined) { KX.ph = 'pesan'; window.scrollTo(0, 0); return paintKAPesan(); }
  if (ds.kagulshare !== undefined) return kaGulungShare();
  if (ds.karead !== undefined) return kaRead();
  if (ds.kach !== undefined) { const i = KX.pg, C = KX.K.pages[i].ch, j = Number(ds.kach); kaStop();
    if (j === C.best) { KX.picked[i] = j; jvoice('k_hebat'); }
    else { KX.tried[i] = (KX.tried[i] || []).concat(j); jvoice('k_pilih'); }
    return paintKAPage(); }
  if (ds.kaprev !== undefined) { kaStop(); KX.pg = Math.max(0, KX.pg - 1); window.scrollTo(0, 0); return paintKAPage(); }
  if (ds.kanext !== undefined) { kaStop();
    if (KX.pg < 7) { KX.pg++; const P = kaProg(); P[KX.n] = KX.pg + 1; jset('kaprog', P); window.scrollTo(0, 0); return paintKAPage(); }
    KX.ph = 'pesan'; window.scrollTo(0, 0); return paintKAPesan(); }
  if (ds.kapread !== undefined) { if (KX.reading) { kaStop(); return paintKAPesan(); }
    const list = KX.K.pesan.flatMap(p => kaSents(p.t)).concat(kaSents(KX.K.jp)); KX.reading = true; stopListen(); paintKAPesan();
    kaSpeak(list, null, () => { if (KX) { KX.reading = false; if (KX.ph === 'pesan') paintKAPesan(); } }); return; }
  if (ds.kaback !== undefined) { kaStop(); KX.ph = 'baca'; KX.pg = 7; return paintKAPage(); }
  if (ds.kasoal !== undefined) { stopListen(); kaStartSoal(); window.scrollTo(0, 0); return paintKASoal(); }
  if (KX.ph !== 'soal' && ds.karen === undefined) return;
  const q = KX.qs && KX.qs[KX.qi];
  if (ds.kaopt !== undefined && !KX.chk) { KX.sel = Number(ds.kaopt); jvoice('meong_3'); return paintKASoal(); }
  if (ds.kaur !== undefined && !KX.chk) { const j = Number(ds.kaur), p = KX.seq.indexOf(j); if (p >= 0) KX.seq = KX.seq.filter(x => x !== j); else KX.seq.push(j); return paintKASoal(); }
  if (ds.kasal !== undefined && !KX.chk) { const k = Number(ds.kasal); if (KX.pair[k] !== undefined) { delete KX.pair[k]; KX.left = k; } else KX.left = KX.left === k ? null : k; return paintKASoal(); }
  if (ds.kasar !== undefined && !KX.chk && KX.left !== null) { KX.pair[KX.left] = Number(ds.kasar); const nx = q.o.findIndex((_, k) => KX.pair[k] === undefined); KX.left = nx >= 0 ? nx : null; return paintKASoal(); }
  if (ds.kahint !== undefined && kaCanHint(q) && !KX.chk) { const c = q.o.map((_, j) => j).filter(j => j !== q.r && j !== KX.sel); KX.hint = c[Math.floor(Math.random() * c.length)]; jvoice('meong_3'); return paintKASoal(); }
  if (ds.kacheck !== undefined) { if (!kaReady(q)) return; KX.chk = true; const ok = kaRight(q); KX.res[KX.qi] = ok; if (ok) KX.ok++;
    jvoice(ok ? jpick(['b_benar1', 'b_benar2', 'b_benar3']) : 'b_hampir1'); return paintKASoal(); }
  if (ds.kaqn !== undefined) { window.scrollTo(0, 0); if (KX.qi < KX.qs.length - 1) { KX.qi++; kaNewQ(); return paintKASoal(); } return kaFinish(); }
  if (ds.karen !== undefined) { const v = ($('#kaRen').value || '').trim(); if (!v) { jtoast('Tulis renunganmu dulu ya.'); return; }
    const R = Object.assign({}, jget('ren', {}) || {}); R[KX.n] = { t:v, at:Date.now(), d:todayK() }; jset('ren', R); jvoice('dengkur'); jtoast('Tersimpan. Terima kasih!'); t.textContent = 'Tersimpan. Terima kasih!'; return; }
});
addEventListener('hashchange', () => { if (!/^#belajar\/k[arn]-\d+/.test(location.hash) || (KX && location.hash !== kaRoute(KX.n))) { kaStop(); if (KX) clearTimeout(KX.tm); KX = null; } if (!location.hash.startsWith('#belajar/k')) KAPET = 0; });


/* ---------------- jlb15: pilih seri, daftar seri, jembatan ---------------- */
const KSERI = [
  ['ka', 'Kisah Akhlak', 'Cerita tentang sifat baik sehari-hari, ditemani Jimon.', 'k1_0'],
  ['kr', 'Kisah Rasulullah', 'Perjalanan hidup Nabi Muhammad saw., disesuaikan dengan usiamu.', 'rasul_b01_p1'],
  ['kn', 'Kisah Para Nabi', 'Kisah para nabi dari zaman ke zaman. Nabi dan Rasul tidak digambar: hanya siluet cahaya.', 'nabi_03_p1']];
const KNABI = ['Adam', 'Idris', 'Nuh', 'Hud', 'Shalih', 'Ibrahim', 'Luth', 'Ismail', 'Ishaq', 'Ya’qub', 'Yusuf', 'Ayyub', 'Syu’aib', 'Musa', 'Harun', 'Dzulkifli', 'Dawud', 'Sulaiman', 'Ilyas', 'Ilyasa’', 'Yunus', 'Zakaria', 'Yahya', 'Isa'];
const KTIER = [['4–6 tahun', 4, 6], ['7–9 tahun', 7, 9], ['10–12 tahun', 10, 12], ['13 tahun ke atas', 13, 99]];
let KTI = null;   // jenjang usia yang dipilih di Kisah Rasulullah
const kaBridge = K => `<section class="jcard" style="background:var(--jkidcard)"><b>Habis baca kisah, lanjut ke</b><div class="jrow" style="gap:8px;flex-wrap:wrap"><a class="jb ghost" href="#belajar/jalur">Pelajaran di Jalur</a><a class="jb ghost" href="#belajar/roda">Putar Roda Ilmu</a>${kaNext(K) ? `<a class="jb" href="${kaRoute(kaNext(K).n)}">Kisah berikutnya</a>` : ''}</div></section>`;
function kaNext(K) { const L = kaList(K.n), i = L.findIndex(k => k.n === K.n); return i >= 0 ? L[i + 1] : null; }
function renderSeriPilih() {
  KX = null;
  const A = L2(), cnt = pre => Object.keys(A).filter(k => k.startsWith(pre) && A[k].done).length;
  const nR = typeof KR !== 'undefined' ? KR.length : 0, nN = typeof KN !== 'undefined' ? KN.length : 0;
  const prog = { ka: Math.round(100 * cnt('ka:') / 10), kr: nR ? Math.round(100 * cnt('kr:') / nR) : 0, kn: nN ? Math.round(100 * cnt('kn:') / 24) : 0 };
  const info = { ka: '10 kisah · ' + cnt('ka:') + ' selesai', kr: nR ? nR + ' bab' + (isKidP() ? ' · 4 jenjang usia' : '') + ' · ' + cnt('kr:') + ' selesai' : '4 jenjang usia · segera hadir', kn: nN ? '24 kisah · ' + cnt('kn:') + ' selesai' : '24 kisah · segera hadir' };
  $('#v-belajar').innerHTML = `<div class="jw jkidw">${pintuNav('kisah')}
    ${isKidP() ? `<div class="jrow"><img src="${KA_J0}" alt="Jimon membaca" width="84" height="94" class="jbreathe"><span class="jmsg">Mau dengar kisah apa hari ini? Aku temani!</span></div>` : ''}
    <h2>Pilih seri kisah</h2><div class="kh-list">${KSERI.filter(x => isKidP() || x[0] !== 'ka').map(([k, t, d, im]) => `<a class="kh-c" href="#belajar/${k}"><span class="kh-cv">${im ? `<img src="${jimg('kisah/' + im + '.webp')}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span><span class="kh-ct"><b>${t}</b><span class="jmut">${d}</span><span class="jmut">${info[k]}</span><span class="nz-bar"><span style="width:${prog[k]}%"></span></span></span></a>`).join('')}</div>
    <section class="jcard" style="background:var(--jkidcard)"><b>Habis baca kisah, lanjut ke:</b><div class="jrow" style="gap:8px;flex-wrap:nowrap"><a class="jb kh-b" href="#belajar/jalur">Pelajaran di Jalur</a><a class="jb kh-b lt" href="#belajar/roda">Putar Roda Ilmu</a></div></section></div>`;
}

/* ---------------- jlb42: Kisah Rasulullah · silsilah, jenjang usia, garis hidup (sesuai wireframe R15_SeriRasul) ---------------- */
const KR_ERA = [  // gambar banner: img/jlb/era/rasul_era_1..4.webp (belum ada = pakai warna)
  ['Sebelum diutus', 'Kira-kira 570–610 M', 'linear-gradient(135deg,#F2B705,#6B3F00)', '#F2B705', [1, 5]],
  ['Di Mekah', 'Kira-kira 610–622 M', 'linear-gradient(135deg,#5B7CF5,#0F1D3D)', '#5B7CF5', [6, 14]],
  ['Hijrah dan Madinah', 'Kira-kira 622–630 M', 'linear-gradient(135deg,#2DB37E,#0B3B33)', '#2DB37E', [15, 22]],
  ['Akhir hayat', 'Kira-kira 630–632 M', 'linear-gradient(135deg,#9B6BE8,#2B1450)', '#9B6BE8', [23, 25]]
];
const KR_LAM = ['tahun Gajah', 'dusun di padang pasir', 'rumah kakek dan paman', 'barang titipan yang terjaga', 'batu dan sehelai kain', 'gua dan cahaya', 'rumah Al-Arqam', 'bukit Shafa', 'sabar', 'perjalanan mencari aman', 'hujan dan pelukan', 'kebun dan doa', 'perjalanan di malam hari', 'janji setia', 'unta dan gua Tsur', 'masjid dan persaudaraan', 'gulungan piagam', 'lembah Badar', 'bukit Uhud', 'parit', 'perjanjian di bawah pohon', 'Ka’bah dan pemaafan', 'Arafah', 'pesan terakhir', 'cahaya yang dikenang'];
const KR_HINT = ['Seluruh perjalanan hidup Rasulullah saw. dari lahir sampai wafat, dalam bab yang singkat dan lembut. Tanpa kisah peperangan.', 'Perjalanan yang sama sampai wafat, lebih rinci: awal wahyu, dakwah, hijrah, dan teladan sabar serta tolong-menolong.', 'Sirah lebih utuh sampai wafat, termasuk perjuangan di Madinah, dibahas lewat akhlak: sabar, jujur, dan memaafkan.', 'Sirah lengkap berurutan sampai wafat, dengan latar peristiwa dan hikmahnya, siap dibahas bersama keluarga.'];
// nama, keterangan, nomor kisah di seri Para Nabi (0 = tidak ada), tampil ringkas (true = nama besar)
const KR_CH = [['Ibrahim a.s.', 'Nabi', 6, 1], ['Ismail a.s.', 'Nabi', 8, 1], ['GAP'], ['Adnan', '', 0, 1], ['Ma’ad'], ['Nizar'], ['Mudhar'], ['Ilyas'], ['Mudrikah'], ['Khuzaimah'], ['Kinanah'], ['An-Nadhr'], ['Malik'], ['Fihr', 'Quraisy', 0, 1], ['Ghalib'], ['Lu’ay'], ['Ka’ab'], ['Murrah'], ['Kilab'], ['Qushay', '', 0, 1], ['Abdu Manaf'], ['Hasyim', 'Bani Hasyim', 0, 1], ['Abdul Muthalib', 'kakek Nabi', 0, 1], ['Abdullah', 'ayah Nabi', 0, 1], ['Muhammad saw.', 'Rasulullah', 0, 1]];
const KRS = { all: false, v: false, vz: 0 };
function krChainHtml() {
  const hidden = KR_CH.filter(c => c[0] !== 'GAP' && !c[3]).length;
  const list = KR_CH.filter(c => c[0] === 'GAP' || c[3] || KRS.all).map(c => {
    if (c[0] === 'GAP') return `<div class="kr-n"><span class="kr-d" style="background:#C9A24A;left:4px;top:14px;width:10px;height:10px"></span><div class="kr-gap">Beberapa generasi di sini, namanya diperselisihkan ahli nasab</div></div>`;
    const big = !!c[3], gold = c[0] === 'Muhammad saw.', href = c[2] ? kaRoute('kn:' + c[2]) : '';
    const inner = `<span style="flex:1">${esc(c[0])}</span><small>${esc(c[1] || '')}</small>`, cls = 'kr-nd' + (big ? ' big' : '') + (gold ? ' gold' : '');
    return `<div class="kr-n"><span class="kr-d" style="background:${gold ? '#F2B705' : big ? '#2450D6' : '#9AB0E0'};${big ? 'left:4px;top:16px;width:10px;height:10px' : 'left:5px;top:12px;width:8px;height:8px'}"></span>${href ? `<a class="${cls}" href="${href}">${inner}</a>` : `<div class="${cls}">${inner}</div>`}</div>`;
  }).join('');
  return `<section class="jcard kr-sil" aria-label="Silsilah Rasulullah"><b style="font-size:1.05rem">Silsilah Rasulullah saw.</b>
    <span class="jmut" style="font-size:.8rem">Dari Nabi Ibrahim a.s. sampai Nabi Muhammad saw. Ketuk nama Nabi Ibrahim atau Nabi Ismail untuk membuka kisahnya di seri Para Nabi.</span>
    <div class="kr-ch">${list}</div>
    <button class="jb ghost" data-krall aria-pressed="${KRS.all}">${KRS.all ? 'Ringkas silsilah' : 'Tampilkan semua leluhur (' + hidden + ' lagi)'}</button>
    <button class="jb ghost" data-nzv="openr">Lihat gambar lengkap</button>
    <span class="jmut" style="font-size:.74rem">Garis dari Adnan sampai Nabi Muhammad saw. disebutkan dalam riwayat sirah. Antara Nabi Ismail dan Adnan ada banyak generasi yang namanya diperselisihkan, jadi tidak ditulis. Nama Ilyas dalam silsilah ini leluhur Nabi, bukan Nabi Ilyas a.s. Diperiksa ustadz sebelum rilis.</span></section>`;
}
function krPageHtml(L) {
  const kid = isKidP(), T = KTI, cnt = t => L.filter(k => !k.ages || k.ages.includes(t)).length;
  const rows = L.filter(k => !k.ages || k.ages.includes(T));
  const tier = kid ? `<section class="jcard kr-tier" aria-label="Pilih jenjang usia"><div class="kr-glow" aria-hidden="true"><i></i><i></i><span>Ilustrasi siluet cahaya, tanpa wajah. Satu gambar untuk semua jenjang.</span></div>
    <b style="font-size:1rem">Pilih jenjang usia</b><div class="jtick" role="group" aria-label="Jenjang usia" style="flex-wrap:nowrap;gap:6px">${KTIER.map((t, i) => `<button class="kr-tb" data-ktier="${i}" aria-pressed="${T === i}"><span>${t[0].replace(' tahun ke atas', '+').replace(' tahun', '')}</span><small>${cnt(i)} bab</small></button>`).join('')}</div>
    <div class="kr-hint">${KR_HINT[T]}</div><span class="jmut" style="font-size:.8rem">Jenjang ikut umur di profil, dan boleh diganti kapan saja.</span></section>` : '';
  const card = k => { const no = Number(k.n.split(':')[1]), r = kaRec(k.n), pg = kaProg()[k.n], st = r.mum ? ['Mumtaz ★', 'mum'] : r.done ? ['Selesai', 'done'] : pg ? ['Lanjut', 'now'] : ['Baru', 'new'];
    return `<a class="nz-cd kr-cd${st[1] === 'now' ? ' now' : ''}" href="${kaRoute(k.n)}" aria-label="Bab ${no}: ${esc(k.t)}"><span class="nz-cv"><img src="${kaImg(k.n, 1)}" alt="" loading="lazy" onerror="this.remove()"><span class="nz-no">${no}</span><span class="ka-st ${st[1]} nz-st">${st[0]}</span></span><span class="nz-ct"><b>${esc(k.t)}</b><span class="jmut">Bab ${no} · lambang: ${esc(KR_LAM[no - 1] || '')}</span></span></a>`; };
  const era = KR_ERA.map(([title, time, grad, col, rg]) => { const ch = rows.filter(k => { const no = Number(k.n.split(':')[1]); return no >= rg[0] && no <= rg[1]; }); if (!ch.length) return '';
    return `<div class="nz-er kr-er"><div class="nz-eh" style="background:linear-gradient(0deg,rgba(0,0,0,.5),rgba(0,0,0,0) 65%),url(${jimg('era/rasul_era_' + (KR_ERA.findIndex(e => e[0] === title) + 1) + '.webp')}) center/cover,${grad}"><b>${esc(title)}</b><span>${esc(time)}</span></div>${ch.map(card).join('')}</div>`; }).join('');
  return `${krChainHtml()}${tier}
    <section aria-label="Garis kehidupan Rasulullah"><h2 style="margin:14px 0 2px">Perjalanan hidup Rasulullah saw.</h2><p class="jmut" style="margin:0 0 8px">Gulir dari lahir sampai wafat. Waktu hanya perkiraan.</p>${era || '<p class="note">Bab untuk jenjang ini segera hadir.</p>'}</section>
    <p class="jmut" style="font-size:.78rem">Judul dan pembagian jenjang disusun bersama ustadz berdasarkan sirah yang sahih. Semua jenjang menceritakan perjalanan hidup sampai wafat; yang bertambah adalah kedalamannya. Bab tentang peperangan baru muncul mulai 10–12 tahun, dengan fokus pada akhlak.</p>`;
}
function renderKSeri(ser) {
  KX = null;
  const rasul = ser === 'kr', L = rasul ? (typeof KR !== 'undefined' ? KR : []) : (typeof KN !== 'undefined' ? KN : []), age = Number(PROF && PROF.age) || 9;
  if (rasul && !isKidP()) KTI = 3;
  else if (rasul && KTI === null) KTI = Math.max(0, KTIER.findIndex(t => age >= t[1] && age <= t[2]));
  const rows = rasul ? L.filter(k => !k.ages || k.ages.includes(KTI)) : L;
  const row = k => { const r = kaRec(k.n), pg = kaProg()[k.n], st = r.mum ? ['Mumtaz ★', 'mum'] : r.done ? ['Selesai · ' + (r.best || 0) + '/10', 'done'] : pg ? ['Hal. ' + pg, 'now'] : ['Baru', 'new'];
    return `<a class="ka-row" href="${kaRoute(k.n)}"><i style="width:96px;height:54px;border-radius:10px;overflow:hidden;display:block;background:linear-gradient(135deg,#0F1D3D,#2450D6)"><img src="${kaImg(k.n, 1)}" alt="" width="96" height="54" loading="lazy" onerror="this.remove()" style="width:100%;height:100%;object-fit:cover"></i><span class="ka-rt"><b>${esc(k.t)}</b><span class="jmut">8 halaman · 10 soal${k.tema ? ' · ' + esc(k.tema) : ''}</span></span><span class="ka-st ${st[1]}">${st[0]}</span></a>`; };
  const nabi = () => KNABI.map((nm, i) => { const k = L.find(x => x.n === 'kn:' + (i + 1)); return k ? row(k) : `<div class="ka-row" style="opacity:.5"><i style="width:96px;height:54px;border-radius:10px;background:#DCE1EC;display:block"></i><span class="ka-rt"><b>Nabi ${esc(nm)} a.s.</b><span class="jmut">Kisah ${i + 1} dari 24</span></span><span class="ka-st new">Segera</span></div>`; }).join('');
  $('#v-belajar').innerHTML = `<div class="jw jkidw">${pintuNav('kisah')}
    <div class="jrow ka-top">${back('#belajar/kisah')}<b>${rasul ? 'Kisah Rasulullah' : 'Kisah Para Nabi'}</b>${jsoundBtn()}</div>
    <p class="jmut">Nabi dan Rasul tidak digambar. Gambarnya hanya siluet cahaya. Isi diperiksa ustadz.</p>
    ${rasul ? krPageHtml(L) + '<div id="nzV" hidden></div>' : '<div class="ka-list"></div>' + nabiZaman(L)}</div>`;
  if (!rasul) setTimeout(nzCenter, 0);
}
document.addEventListener('click', e => { if (e.target.closest('[data-krall]')) { KRS.all = !KRS.all; return renderKSeri('kr'); } const b = e.target.closest('[data-ktier]'); if (!b) return; KTI = Number(b.dataset.ktier); renderKSeri('kr'); });


/* ---------------- jlb38: Kisah Para Nabi · silsilah dan garis zaman ---------------- */
const NZ = { z: 2, sel: 'ibrahim', v: false, vz: 0, k: 'n' };
const NZ_ZS = [0.5, 0.75, 1, 1.3], NZ_VS = [1, 1.5, 2.2];
const NZ_W = 88, NZ_H = 36;
// nama, x, y, lebar (opsional), nomor kisah (urutan KNABI)
const NZ_N = {
  adam: ['Adam', 436, 0, 0, 1], idris: ['Idris', 436, 80, 0, 2], nuh: ['Nuh', 436, 160, 0, 3], hud: ['Hud', 20, 240, 0, 4], shalih: ['Shalih', 120, 240, 0, 5], ibrahim: ['Ibrahim', 436, 240, 0, 6],
  ismail: ['Ismail', 330, 320, 0, 8], ishaq: ['Ishaq', 520, 320, 0, 9], luth: ['Luth (keponakan)', 650, 320, 120, 7], syuaib: ['Syu’aib', 790, 320, 0, 13],
  muhammad: ['Nabi Muhammad saw.', 230, 400, 148, 0], yaqub: ['Ya’qub', 520, 400, 0, 10], ayyub: ['Ayyub', 800, 400, 0, 12],
  yusuf: ['Yusuf', 300, 480, 0, 11], yunus: ['Yunus', 396, 480, 0, 21], musa: ['Musa', 492, 480, 0, 14], harun: ['Harun', 588, 480, 0, 15], daud: ['Dawud', 684, 480, 0, 17], dzulkifli: ['Dzulkifli', 800, 480, 0, 16],
  ilyas: ['Ilyas', 540, 560, 0, 19], ilyasa: ['Ilyasa’', 636, 560, 0, 20], sulaiman: ['Sulaiman', 780, 560, 0, 18], zakariya: ['Zakaria', 560, 640, 0, 22], isa: ['Isa (melalui Maryam)', 700, 640, 140, 24], yahya: ['Yahya', 560, 720, 0, 23]
};
// induk, anak, putus-putus (1) atau penuh (0)
const NZ_E = [['adam', 'idris', 1], ['idris', 'nuh', 1], ['nuh', 'hud', 1], ['nuh', 'shalih', 1], ['nuh', 'ibrahim', 1], ['ibrahim', 'ismail', 0], ['ibrahim', 'ishaq', 0], ['ibrahim', 'luth', 1], ['ibrahim', 'syuaib', 1], ['ismail', 'muhammad', 1], ['ishaq', 'yaqub', 0], ['ishaq', 'ayyub', 1], ['ayyub', 'dzulkifli', 1], ['yaqub', 'yusuf', 0], ['yaqub', 'yunus', 1], ['yaqub', 'musa', 1], ['yaqub', 'harun', 1], ['yaqub', 'daud', 1], ['harun', 'ilyas', 1], ['harun', 'ilyasa', 1], ['daud', 'sulaiman', 0], ['zakariya', 'yahya', 0]];
const NZ_ERA = [
  ['Awal manusia', 'Sangat lama sebelum sejarah tertulis', 'linear-gradient(135deg,#2DB37E,#0B3B33)', '#2DB37E', [1, 2]],
  ['Zaman banjir besar', 'Waktunya tidak diketahui pasti', 'linear-gradient(135deg,#5B7CF5,#0F1D3D)', '#5B7CF5', [3]],
  ['Kaum-kaum terdahulu', 'Sebelum zaman Ibrahim', 'linear-gradient(135deg,#D98A00,#4A2B00)', '#D98A00', [4, 5]],
  ['Zaman Ibrahim dan keluarganya', 'Kira-kira 2000 SM', 'linear-gradient(135deg,#F2B705,#6B3F00)', '#F2B705', [6, 7, 8, 9, 10, 11]],
  ['Zaman Fir’aun dan Bani Israil', 'Kira-kira 1300 SM', 'linear-gradient(135deg,#9B6BE8,#2B1450)', '#9B6BE8', [12, 13, 14, 15, 16]],
  ['Kerajaan Bani Israil', 'Kira-kira 1000 SM dan sesudahnya', 'linear-gradient(135deg,#3AA6C8,#0B3B50)', '#3AA6C8', [17, 18, 19, 20, 21]],
  ['Menjelang Rasulullah saw.', 'Sekitar awal Masehi', 'linear-gradient(135deg,#E96BA0,#4A1430)', '#E96BA0', [22, 23, 24]]
];
function nzTreeHtml() {
  const sc = NZ_ZS[NZ.z], seg = [];
  const line = (l, t, w, h, d) => seg.push(`<i class="nz-ln${d ? ' d' : ''}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"></i>`);
  NZ_E.forEach(([a, b, d]) => {
    const A = NZ_N[a], B = NZ_N[b], aw = A[3] || NZ_W, bw = B[3] || NZ_W;
    const ax = A[1] + aw / 2, ay = A[2] + NZ_H, bx = B[1] + bw / 2, by = B[2], my = ay + (by - ay) / 2;
    line(ax - 1, ay, 2, my - ay, d); line(Math.min(ax, bx) - 1, my - 1, Math.abs(bx - ax) + 2, 2, d); line(bx - 1, my, 2, by - my, d);
  });
  const nodes = Object.keys(NZ_N).map(k => { const n = NZ_N[k], cls = 'nz-nd' + (NZ.sel === k ? ' on' : '') + (k === 'muhammad' ? ' ras' : '') + (k === 'isa' || k === 'luth' ? ' alt' : '');
    return `<button class="${cls}" data-nznode="${k}" aria-pressed="${NZ.sel === k}" style="left:${n[1]}px;top:${n[2]}px;width:${n[3] || NZ_W}px">${esc(n[0])}</button>`; });
  return `<div style="position:relative;width:${Math.round(920 * sc)}px;height:${Math.round(800 * sc)}px"><div style="position:absolute;left:0;top:0;width:920px;height:800px;transform:scale(${sc});transform-origin:0 0">${seg.join('')}${nodes.join('')}</div></div>`;
}
function nzSelHtml() {
  const n = NZ_N[NZ.sel], ras = NZ.sel === 'muhammad', nm = n[0].replace(' (melalui Maryam)', '').replace(' (keponakan)', '');
  const href = ras ? '#belajar/kr' : (typeof KN !== 'undefined' && KN[n[4] - 1] ? kaRoute(KN[n[4] - 1].n) : '#belajar/kn');
  return `<span class="nz-sn">${ras ? 'Nabi Muhammad saw. (seri Rasulullah)' : 'Nabi ' + esc(nm) + ' a.s.'}</span><a class="jb" href="${href}">Buka kisahnya</a>`;
}
function nzCenter() {
  const t = $('#nzTree'); if (!t) return; const n = NZ_N[NZ.sel], sc = NZ_ZS[NZ.z];
  t.scrollLeft = (n[1] + (n[3] || NZ_W) / 2) * sc - t.clientWidth / 2; t.scrollTop = (n[2] + NZ_H / 2) * sc - t.clientHeight / 2;
}
function nzPaint(center) {
  const t = $('#nzTree'), s = $('#nzSel'), zt = $('#nzZt'); if (!t) return;
  const sl = t.scrollLeft, st = t.scrollTop; t.innerHTML = nzTreeHtml(); t.scrollLeft = sl; t.scrollTop = st; if (center) nzCenter();
  if (s) s.innerHTML = nzSelHtml(); if (zt) zt.textContent = Math.round(NZ_ZS[NZ.z] * 100) + '%';
}
function nzViewerHtml() {
  const R = NZ.k === 'r', f = NZ_VS[NZ.vz], src = jimg(R ? 'silsilah_rasul.svg' : 'silsilah_jlb.svg'), nmN = R ? 'Rasulullah saw.' : 'para nabi';
  return `<div class="nz-vw" role="dialog" aria-modal="true" aria-label="Gambar silsilah ${nmN} lengkap"><div class="nz-vh"><b>Silsilah ${nmN}, lengkap</b><button class="nz-b" data-nzv="close" aria-label="Tutup gambar">×</button></div>
    <div class="nz-vb" role="group" aria-label="Gambar, bisa digeser dan diperbesar"><img src="${src}" alt="Silsilah ${nmN} lengkap" style="width:${Math.round(100 * f)}%;max-width:none;height:auto;display:block"></div>
    <div class="nz-vf"><button class="nz-b" data-nzv="out" aria-label="Perkecil gambar">−</button><span class="nz-zt">${Math.round(f * 100)}%</span><button class="nz-b on" data-nzv="in" aria-label="Perbesar gambar">+</button>
      <a class="jb ghost" href="${src}" download="silsilah-${R ? 'rasulullah' : 'para-nabi'}-jlb.svg">Simpan gambar</a><button class="jb" data-nzv="share">Bagikan</button></div>
    <p class="jmut" style="margin:6px 14px 12px;font-size:.78rem">Geser untuk melihat bagian lain. Gambar dibuat dari data silsilah dan diperiksa ustadz.</p></div>`;
}
function nabiZaman(L) {
  const doneN = L.filter(k => kaRec(k.n).done).length, tot = L.length || 24;
  const card = (k, no) => { const r = kaRec(k.n), pg = kaProg()[k.n], st = r.mum ? ['Mumtaz ★', 'mum'] : r.done ? ['Selesai', 'done'] : pg ? ['Lanjut', 'now'] : ['Baru', 'new'], nm = (KNABI[no - 1] || '');
    return `<a class="nz-cd${st[1] === 'now' ? ' now' : ''}" href="${kaRoute(k.n)}" aria-label="Nabi ${esc(nm)} a.s., kisah ${no} dari ${tot}"><span class="nz-cv"><img src="${kaImg(k.n, 1)}" alt="" loading="lazy" onerror="this.remove()"><span class="nz-no">${no}</span><span class="ka-st ${st[1]} nz-st">${st[0]}</span></span><span class="nz-ct"><b>Nabi ${esc(nm)} a.s.</b><span class="jmut">${esc(k.t.replace(/^Nabi [^:]+:\s*/, ''))}</span><span class="jmut">Kisah ${no} dari ${tot}${k.tema ? ' · ' + esc(k.tema) : ''}</span></span></a>`; };
  const era = NZ_ERA.map(([title, time, grad, col, idx]) => `<div class="nz-er"><div class="nz-eh" style="background:linear-gradient(0deg,rgba(0,0,0,.5),rgba(0,0,0,0) 65%),url(${jimg('era/era_' + (NZ_ERA.findIndex(e => e[0] === title) + 1) + '.webp')}) center/cover,${grad}"><b>${esc(title)}</b><span>${esc(time)}</span></div>${idx.map(i => { const k = L.find(x => x.n === 'kn:' + i); return k ? card(k, i) : ''; }).join('')}</div>`).join('');
  return `<section class="jcard nz-sum"><div class="jrow" style="gap:8px"><b style="flex:1;font-size:1.05rem">${tot} kisah, urut zaman</b><span class="jmut">${doneN} selesai</span></div>
    <span class="nz-bar"><span style="width:${Math.round(100 * doneN / tot)}%"></span></span>
    <span class="jmut" style="font-size:.8rem">Dari Nabi Adam sampai Nabi Isa a.s. Kisah Nabi Muhammad saw. ada di seri Kisah Rasulullah. Gambar hanya lambang cerita dan siluet cahaya, bukan wajah.</span></section>
  <section class="jcard nz-sil" aria-label="Silsilah para nabi"><div class="jrow" style="gap:6px"><b style="flex:1;font-size:1.05rem">Silsilah para nabi</b>
    <button class="nz-b" data-nzz="-1" aria-label="Perkecil">−</button><span class="nz-zt" id="nzZt">${Math.round(NZ_ZS[NZ.z] * 100)}%</span><button class="nz-b on" data-nzz="1" aria-label="Perbesar">+</button></div>
    <div id="nzTree" class="nz-tree" role="group" aria-label="Pohon silsilah, bisa digeser dan diperbesar">${nzTreeHtml()}</div>
    <div id="nzSel" class="nz-sel">${nzSelHtml()}</div>
    <button class="jb ghost" data-nzv="open">Lihat gambar lengkap</button>
    <span class="jmut" style="font-size:.74rem">Garis penuh: anak langsung. Garis putus-putus: ada beberapa generasi di antaranya, atau letaknya menurut sebagian ahli nasab. Nabi Luth adalah keponakan Nabi Ibrahim. Silsilah digambar sendiri dan diperiksa ustadz.</span></section>
  <section aria-label="Garis zaman"><h2 style="margin:14px 0 2px">Garis zaman</h2><p class="jmut" style="margin:0 0 8px">Gulir ke bawah dari zaman paling awal. Waktu hanya perkiraan, para ahli berbeda pendapat.</p>${era}</section>
  <div id="nzV" hidden></div>`;
}
document.addEventListener('click', e => {
  const n = e.target.closest('[data-nznode]'); if (n) { NZ.sel = n.dataset.nznode; return nzPaint(); }
  const z = e.target.closest('[data-nzz]'); if (z) { NZ.z = Math.max(0, Math.min(3, NZ.z + Number(z.dataset.nzz))); return nzPaint(true); }
  const v = e.target.closest('[data-nzv]'); if (!v) return; const a = v.dataset.nzv, box = $('#nzV'); if (!box) return;
  if (a === 'open' || a === 'openr') { NZ.k = a === 'openr' ? 'r' : 'n'; NZ.vz = 0; box.hidden = false; box.innerHTML = nzViewerHtml(); return; }
  if (a === 'close') { box.hidden = true; box.innerHTML = ''; return; }
  if (a === 'in' || a === 'out') { NZ.vz = Math.max(0, Math.min(2, NZ.vz + (a === 'in' ? 1 : -1))); const b = box.querySelector('.nz-vb img'), t = box.querySelector('.nz-zt'); if (b) b.style.width = Math.round(100 * NZ_VS[NZ.vz]) + '%'; if (t) t.textContent = Math.round(NZ_VS[NZ.vz] * 100) + '%'; return; }
  if (a === 'share') { const u = location.origin + '/' + jimg(NZ.k === 'r' ? 'silsilah_rasul.svg' : 'silsilah_jlb.svg'); if (navigator.share) navigator.share({ title: (NZ.k === 'r' ? 'Silsilah Rasulullah' : 'Silsilah para nabi') + ' · Jadi Lebih Baik', url: u }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(u).then(() => jtoast('Tautan gambar disalin.')); }
});
