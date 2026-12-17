/* =========================================================
   JLB kids (6-12): Beranda, Misi, Peti Jumat, cat room, parents' corner
   ========================================================= */
/* p = kelompok, t = waktu (SLOTS), h = catatan untuk orang tua, auto = tercentang sendiri dari Gerak/Belajar.
   Ibadah missions are Islamic content: wording reviewed by the ustadz (Lembar Periksa bagian 12). */
const MISSIONS = {
  dzikir_pagi:{ n:'Dzikir pagi bersama Ayah/Ibu', ic:'dzikir', p:'ibadah', t:'subuh', h:'Dibaca bersama setelah Subuh. Mulai dengan Radhitu billahi rabba, wabil islami dina, wabi Muhammadin nabiyya. Bila sudah lancar, tambah Al-Ikhlas, Al-Falaq, dan An-Nas, masing-masing 3 kali.' },
  dhuha:{ n:'Sholat Dhuha 2 rakaat', ic:'dhuha', p:'ibadah', t:'pagi', h:'Setelah matahari naik sampai sebelum Dzuhur. Di hari sekolah bisa saat istirahat.' },
  sedekah:{ n:'Sedekah atau berbagi', ic:'sedekah', p:'ibadah', t:'siang', h:'Uang, makanan, mainan, atau senyuman kepada orang lain. Senyum kepada saudara juga sedekah (HR. Tirmidzi).' },
  hafalan:{ n:'Hafalan 1 ayat', ic:'surat_harian', fb:'tilawah', p:'ibadah', t:'maghrib', h:'Menghafal atau mengulang 1 ayat bersama Ayah atau Ibu.' },
  wudhu_tidur:{ n:'Wudhu dan doa sebelum tidur', ic:'wudhu', p:'ibadah', t:'isya', h:'Tidur dalam keadaan suci, lalu membaca doa sebelum tidur.' },
  istighfar:{ n:'Istighfar sebelum tidur', ic:'istighfar', p:'ibadah', t:'isya', h:'Membaca Astaghfirullah beberapa kali sebelum tidur.' },
  puasa:{ n:'Belajar puasa', ic:'belajar_puasa', fb:'puasa', p:'ibadah', t:'subuh', h:'Hanya muncul di hari puasa sunnah. Boleh setengah hari.' },
  baca:{ n:'Membaca atau Iqro 1 halaman', ic:'baca', p:'ilmu', t:'maghrib' },
  pr:{ n:'Kerjakan PR tepat waktu', ic:'belajar', p:'ilmu', t:'sore' },
  belajar:{ n:'Belajar Seru 1 langkah', ic:'ilmu', p:'ilmu', t:'sore', auto:'#belajar', h:'Tercentang sendiri setelah anak menyelesaikan 1 langkah atau ujian di Belajar Seru.' },
  kisah:{ n:'Dengar kisah Nabi', ic:'kajian', p:'ilmu', t:'isya' },
  buku:{ n:'Baca buku cerita 10 menit', ic:'cerita_anak', p:'ilmu', t:'isya' },
  rapikan:{ n:'Rapikan tempat tidur', ic:'rapikan', p:'akhlak', t:'subuh' },
  baik:{ n:'Berbuat baik kepada saudara', ic:'berbuat_baik', p:'akhlak', t:'siang' },
  santun:{ n:'Tidak berkata kasar hari ini', ic:'muhasabah', p:'akhlak', t:'siang' },
  salam:{ n:'Ucapkan salam saat masuk rumah', ic:'peluk_keluarga', p:'akhlak', t:'siang' },
  bantu:{ n:'Bantu pekerjaan rumah', ic:'bantu_rumah', p:'akhlak', t:'sore' },
  telepon:{ n:'Telepon kakek atau nenek', ic:'telepon', p:'akhlak', t:'sore' },
  makan_hp:{ n:'Makan bersama tanpa HP', ic:'makan_bersama', fb:'tanpa_hp', p:'akhlak', t:'maghrib' },
  peluk:{ n:'Peluk Ayah dan Ibu', ic:'ngobrol_pasangan', fb:'berbuat_baik', p:'akhlak', t:'isya' },
  doa_bangun:{ n:'Doa bangun tidur', ic:'doa_bangun', p:'jasad', t:'subuh' },
  sikat:{ n:'Sikat gigi pagi dan malam', ic:'sikat_gigi', p:'jasad', t:'subuh' },
  sarapan:{ n:'Sarapan sehat', ic:'sarapan', p:'jasad', t:'pagi' },
  minum:{ n:'Minum air 6 gelas', ic:'minum', p:'jasad', t:'siang' },
  gerak:{ n:'Gerak bersama Jimon', ic:'ninja', p:'jasad', t:'sore', auto:'#home', h:'Tercentang sendiri setelah anak menyelesaikan 1 sesi Gerak bersama Jimon.' },
  jalan:{ n:'Main di luar 20 menit', ic:'jalan', p:'jasad', t:'sore' },
  tidur:{ n:'Tidur tepat waktu', ic:'tidur', p:'jasad', t:'isya' }
};
const KPIL = [['ibadah', 'Ibadah'], ['ilmu', 'Ilmu'], ['akhlak', 'Akhlak'], ['jasad', 'Jasad'], ['own', 'Misi keluarga']];
const KSLOT = { subuh:'Bangun pagi', pagi:'Pagi', siang:'Siang', sore:'Sore', maghrib:'Maghrib', isya:'Sebelum tidur' };
const KSLOT_K = Object.keys(KSLOT);
const KDEF_MIS = ['doa_bangun', 'sikat', 'minum', 'rapikan', 'bantu', 'baca', 'baik', 'jalan', 'tidur'];   // the 9 on before jlb8; new ones start off
const ortu = id => Object.assign({ cap:240, chat:true, missions:KDEF_MIS.slice(), marks:{}, own:[] }, pget(id || CUR, 'jlb:ortu', {}) || {}, { libur:liburOf(id || CUR) || undefined });
/* A mission by id: built-in, or one the family added in Ruang Orang Tua */
const kmDef = (id, O) => MISSIONS[id] || (() => { const x = ((O || ortu()).own || []).find(o => o.id === id); return x ? { n:x.n, ic:null, p:'own', t:x.t || 'sore', own:1 } : null; })();
const kmIcon = (m, sz = 54) => m.ic ? `<img src="${jimg('ikon/' + m.ic + '.webp')}" alt="" width="${sz}" height="${sz}" loading="lazy"${m.fb ? ` onerror="this.onerror=null;this.src='${jimg('ikon/' + m.fb + '.webp')}'"` : ''}>` : `<img src="${jimg('anak/star_jar.webp')}" alt="" width="${sz}" height="${sz}" loading="lazy">`;
const kidMisList = O => { O = O || ortu(); return kidMissionsToday(O.missions.filter(m => kmDef(m, O))); };
const kidMisGate = () => { const l = kidMisList(), d = dayOf(todayK()), done = l.filter(m => (d.m || {})[m]).length, need = Math.min(5, Math.ceil(l.length / 2)); return { ok:done >= need, done, need }; };
const BADGES_K = [
  ['subuh7', 'Subuh 7 hari', 'emas', 'sholat'], ['lengkap7', 'Sholat lengkap 7 hari', 'emas', 'sunnah'], ['doabangun', 'Doa bangun 14 kali', 'perak', 'doa_bangun'],
  ['pembantu', 'Pembantu hebat', 'perunggu', 'bantu_rumah'], ['iqro', 'Iqro 10 hari', 'perak', 'baca'], ['fatihah', 'Hafal Al-Fatihah', 'perak', 'tilawah'],
  ['puasa', 'Puasa pertama', 'emas', 'puasa'], ['roda', 'Roda Ilmu 10x', 'perunggu', 'roda'], ['unit', 'Unit pertama', 'perunggu', 'ilmu'],
  ['ninja', 'Ninja 10 sesi', 'perunggu', 'ninja'], ['bersih', 'Jimon bersih 30 hari', 'perak', 'wudhu'], ['ramadan', 'Ramadan penuh', 'emas', 'puasa'],
  ['subuh14', 'Subuh 14 hari', 'perak', 'sholat'], ['subuh30', 'Subuh 30 hari', 'emas', 'sholat'], ['lengkap30', 'Sholat lengkap 30 hari', 'emas', 'sunnah'],
  ['misi50', '50 misi selesai', 'perak', 'rapikan'], ['misi100', '100 misi selesai', 'emas', 'rapikan'], ['kisah5', '5 kisah akhlak', 'perak', 'cerita_anak'],
  ['kisah10', '10 kisah akhlak', 'emas', 'cerita_anak'], ['doa30', 'Doa bangun 30 kali', 'emas', 'doa_bangun'], ['iqro30', 'Iqro 30 hari', 'emas', 'baca'],
  ['level5', 'Level 5', 'perak', 'belajar'], ['level10', 'Level 10', 'emas', 'belajar'], ['ninja30', 'Ninja 30 sesi', 'perak', 'ninja']
];
const kaDone = id => { const A = pget(id, 'jlb:learn2', {}) || {}; return Object.keys(A).filter(k => k.startsWith('ka:') && A[k].done).length; };
function badgesGot(id) {
  id = id || CUR; const days = pget(id, 'jlb:day', {}), O = ortu(id), learn = pget(id, 'jlb:learn', {}), roda = pget(id, 'jlb:roda', {}), log = pget(id, 'log', []);
  const run = test => { let best = 0, cur = 0; for (let i = 120; i >= 0; i--) { const d = days[dkey(jAdd(new Date(), -i))]; if (d && test(d)) { cur++; best = Math.max(best, cur); } else cur = 0; } return best; };
  const cnt = m => Object.values(days).filter(d => (d.m || {})[m]).length;
  const lit = d => PR.some(p => d.s && d.s[p] && d.s[p].f);
  const puasa = Object.values(pget(id, 'puasa', {}) || {}).some(x => x && (x.s === 'y' || x.s === 'half'));
  return new Set([
    run(d => d.s && d.s.subuh && d.s.subuh.f) >= 7 && 'subuh7', run(d => PR.every(p => d.s && d.s[p] && d.s[p].f)) >= 7 && 'lengkap7',
    cnt('doa_bangun') >= 14 && 'doabangun', cnt('bantu') >= 20 && 'pembantu', cnt('baca') >= 10 && 'iqro', O.marks.fatihah && 'fatihah',
    (O.marks.puasa || puasa) && 'puasa', Object.values(roda).reduce((a, x) => a + (!x ? 0 : x.n === undefined ? (x.ok ? 1 : 0) : (x.ok || 0)), 0) >= 10 && 'roda', (Object.keys(learn).some(k => /-6$/.test(k) && learn[k].done) || Object.keys(pget(id, 'jlb:learn2', {}) || {}).some(k => k.startsWith('e:') && pget(id, 'jlb:learn2', {})[k].mum)) && 'unit',
    log.length >= 10 && 'ninja', run(lit) >= 30 && 'bersih', O.marks.ramadan && 'ramadan',
    run(d => d.s && d.s.subuh && d.s.subuh.f) >= 14 && 'subuh14', run(d => d.s && d.s.subuh && d.s.subuh.f) >= 30 && 'subuh30', run(d => PR.every(p => d.s && d.s[p] && d.s[p].f)) >= 30 && 'lengkap30',
    Object.values(days).reduce((a, d) => a + Object.keys((d && d.m) || {}).filter(m => d.m[m]).length, 0) >= 50 && 'misi50',
    Object.values(days).reduce((a, d) => a + Object.keys((d && d.m) || {}).filter(m => d.m[m]).length, 0) >= 100 && 'misi100',
    kaDone(id) >= 5 && 'kisah5', kaDone(id) >= 10 && 'kisah10', cnt('doa_bangun') >= 30 && 'doa30', cnt('baca') >= 30 && 'iqro30',
    levelOf(xpTotal(id)).l >= 5 && 'level5', levelOf(xpTotal(id)).l >= 10 && 'level10', log.length >= 30 && 'ninja30'
  ].filter(Boolean));
}
const JWORD = { 0:'', 1:'Kemarin kita tidak bertemu, aku jadi berdebu.', 2:'Aku kangen kamu… bulu-buluku jadi kusam.' };

/* ---------------- Beranda anak ---------------- */
/* jlb34: kartu pengingat wudhu dan sholat. Hanya saat waktu sholat berjalan sudah masuk dan lenteranya belum menyala.
   "Sudah wudhu" hanya mengganti gambar kartu (tidak disimpan). Tidak ada poin dan suara baru. */
let KWUDHU = '';
function wudhuCard(P, d) {
  if (P.cur < 0) return '';
  const p = PR[P.cur]; if (d.s && d.s[p] && d.s[p].f) return '';
  const done = KWUDHU === todayK() + p;
  return `<section class="jcard jk-wudhu" style="background:var(--jkidcard);flex-direction:row;align-items:center"><img class="jbreathe" src="${jimg('jimon/pose/p_' + (done ? 'bawa_sajadah' : 'cuci_tangan') + '.webp')}" alt="${done ? 'Jimon membawa sajadah' : 'Jimon mencuci tangan'}" width="64" height="84"><span style="flex:1"><b>${done ? 'Siap sholat ' + PRN[p] + '?' : PRN[p] + ' sudah masuk!'}</b><br><span class="jmut">${done ? 'Bawa sajadah, lalu sholat ya.' : 'Wudhu dulu, yuk.'}</span><br>${done ? jbtn('Buka lentera sholat', 'data-kwgo', 'block') : jbtn('Sudah wudhu', 'data-kwudhu="' + p + '"', 'green block')}</span></section>`;
}
/* jlb77: kotak XP di Beranda anak punya dua tab, Bintang dan Penukaran */
let KTOP = 'bintang', OTAB = 'ringkas';
function topleHTML(pt, fri) {
  const rows = petiRows(CUR), seen = jget('decSeen', 0) || 0, fresh = KTOP !== 'tukar' && rows.some(([, r]) => r.st !== 'req' && r.at > seen), wait = rows.filter(([, r]) => r.st === 'req').reduce((a, [, r]) => a + r.min, 0);
  const tab = (k, n, dot) => `<button role="tab" class="jchip" data-ktop="${k}" aria-selected="${KTOP === k}" aria-pressed="${KTOP === k}">${n}${dot ? '<i class="jdot" aria-label="ada keputusan baru"></i>' : ''}</button>`;
  const head = `<div class="jtick jtabs2" role="tablist" aria-label="Kotak XP">${tab('bintang', 'Bintang')}${tab('tukar', 'Penukaran', fresh)}</div>`;
  if (KTOP === 'tukar') {
    const last = rows.slice(0, 3).map(([, r]) => { const st = RST[r.st], d = new Date(r.at); return `<div class="jrow sp jptr"><span><b>${esc(dkey(d) === todayK() ? 'Hari ini' : RDAY[d.getDay()] + ' ' + niceDate(d))}</b><br><span class="jmut">${r.min} menit · ${r.st === 'req' ? 'XP ditahan' : r.st === 'no' ? 'XP kembali' : '−' + r.min + ' XP'}</span></span><span class="jpill" style="background:${st[2]};color:${st[3]}">${st[1]}</span></div>`; }).join('');
    return `<section class="jcard" style="background:var(--jkidcard)">${head}<div class="jstat3"><div><b>${pt.bal}</b><span>XP saldo</span></div><div><b>${pt.left}</b><span>${pt.libur ? 'menit sisa hari ini' : 'menit sisa pekan'}</span></div><div class="${wait ? 'warn' : ''}"><b>${wait}</b><span>menit menunggu</span></div></div>
      ${last || `<p class="jmut">Belum ada penukaran. ${pt.libur ? 'Selama libur, peti buka setiap hari.' : 'Peti terbuka Jumat, Sabtu, dan Minggu.'}</p>`}
      <div class="jrow" style="gap:8px"><a class="jb ghost" href="#riwayat" style="flex:1;text-align:center;text-decoration:none">Semua riwayat</a><a class="jb" href="#peti" style="flex:1;text-align:center;text-decoration:none">Buka Peti</a></div></section>`;
  }
  return `<section class="jcard" style="background:var(--jkidcard)">${head}<a href="#peti" style="text-decoration:none;color:inherit;display:flex;flex-direction:row;align-items:center;gap:10px"><img src="${jimg('anak/star_jar.webp')}" alt="" width="70" height="70"><span><h2>Toples bintang: ${pt.bal} XP</h2><span class="jmut">${fri ? 'Hari ini Jumat! Peti Jumat terbuka.' : 'Tukar jadi waktu main di Peti Jumat'}</span></span></a></section>`;
}
function renderKidHome() {
  if (!jget('jimon', {}).since) jset('jimon', Object.assign({}, jget('jimon', {}), { since:todayK() }));
  const now = new Date(), tk = todayK(), d = dayOf(tk), P = prayerNow(now), J = jget('jimon', {}), dirt = jimonDirt(), pt = petiState();
  const lit = PR.filter(p => d.s && d.s[p] && d.s[p].f).length;
  setTimeout(() => kidBerandaVoice(P), 1200);
  const lan = PR.map((p, i) => { const on = d.s && d.s[p] && d.s[p].f, lock = P.cur >= 0 && i > P.cur, cur = i === (P.cur < 0 ? 4 : P.cur);
    return `<button data-klan="${p}" class="${on ? 'lit' : ''} ${lock ? 'lock' : ''}" ${lock ? 'disabled' : ''} aria-pressed="${!!on}" aria-label="Lentera ${PRN[p]} ${on ? 'menyala' : lock ? 'belum waktunya' : 'belum menyala'}">
      <img src="${jimg('anak/lantern_' + (on ? 'lit' : cur ? 'wait' : 'off') + '.webp')}" alt="" width="44" height="58">${PRN[p]}<small class="jmut">${hm(P.t[p])}</small></button>`; }).join('');
  const face = dirt ? null : lit >= 5 ? 'tertawa' : lit ? 'senang' : 'dengar';
  const fri = now.getDay() === 5;
  const surat = typeof suratOpen === 'function' && suratOpen() && (fri || ([6, 0].includes(now.getDay()) && suratSticker()));
  $('#v-taman').innerHTML = `<div class="jw jkidw">
  <section class="jhero" style="min-height:330px;justify-content:flex-start"><img class="bg kid" src="${jimg('langit/kid_' + skyNow(now) + '.webp')}" alt="" fetchpriority="high">
    <div class="jrow" style="justify-content:space-between"><span class="jpill">${pt.bal} XP</span><span class="jpill">Level ${levelOf(xpTotal()).l}</span></div>
    <h1 style="margin-top:10px">Halo, ${esc(PROF.name)}!</h1><span style="opacity:.9">${hijriTxt(hijri(now))}</span>
    <a href="#saya" style="position:absolute;left:50%;bottom:0;transform:translateX(-50%)" aria-label="Ke kamar Jimon">${dirt ? `<img src="${jimg('jimon/keadaan/j_debu.webp')}" alt="Jimon berdebu" width="170" height="165">` : jimonHTML({ face, wear:jWear(J.wear), w:160, blink:true, cls:'jbreathe' })}</a>
    ${dirt ? `<span style="position:absolute;left:12px;bottom:120px;max-width:150px;background:#fff;color:#0F1D3D;border-radius:16px;padding:8px 10px;font-size:.85rem">${JWORD[Math.min(2, dirt)]}</span>` : ''}</section>
  ${pt.libur ? `<a class="jcard jk-libur" href="#peti"><img src="${jimg('main2/j_liburan.webp')}" alt="Jimon berlibur" width="80" height="92" class="jbreathe"><span><b>Mode Libur aktif! 🏖️</b><span>Peti buka <b>setiap hari</b>${pt.libur.to ? ' sampai ' + niceDate(new Date(pt.libur.to + 'T00:00')) : ''}.</span><span>Sisa hari ini <b>${pt.left} menit</b> · pekan ini <b>${jamTxt(Math.max(0, pt.cap - pt.weekMin))}</b></span><span class="jk-lbtn">Buka peti →</span></span></a>` : ''}
  ${surat ? `<a class="jcard jk-surat" href="#surat"><img src="${jimg('jimon/pose/p_menulis.webp')}" alt="" width="70" height="83" class="jbreathe"><span><b>${fri ? 'Hari ini Jumat! Ada surat dari Jimon' : 'Surat Jumat dari Jimon'}</b><br><span class="jmut">${suratSticker() ? 'Baca suratnya dan ambil stiker pekan ini' : 'Baca lagi suratnya'}</span></span></a>` : ''}
  ${wudhuCard(P, d)}
  ${typeof rasaCard === 'function' ? rasaCard() : ''}
  <section class="jcard" id="jlantSec" style="background:var(--jkidcard)"><div class="jrow sp"><h2>Lentera sholat</h2><span class="jpill">${lit} dari 5</span></div><div class="jlant">${lan}</div>
    <span class="jmut">Nyalakan lentera setelah sholat. Setiap lentera +10 XP.</span></section>
  <div class="jgrid3">
    <a class="jcard" href="#amal" style="text-decoration:none;color:inherit;background:var(--jkidcard)">${jicon('rapikan')}<b>Misi</b><span class="jmut">${(() => { const l = kidMisList(); return l.filter(m => (d.m || {})[m]).length + '/' + l.length; })()} selesai</span></a>
    <a class="jcard" href="#belajar" style="text-decoration:none;color:inherit;background:var(--jkidcard)">${jicon('ilmu')}<b>Belajar</b><span class="jmut">Seru</span></a>
    <a class="jcard" href="#home" style="text-decoration:none;color:inherit;background:var(--jkidcard)">${jicon('ninja')}<b>Gerak</b><span class="jmut">+10 XP</span></a>
    <a class="jcard" href="#jimon" style="text-decoration:none;color:inherit;background:var(--jkidcard)">${jicon('telepon')}<b>Ngobrol</b><span class="jmut">Dengan Jimon</span></a>
    <a class="jcard" href="#belajar/kisah" style="text-decoration:none;color:inherit;background:var(--jkidcard)">${jicon('cerita_anak', '', 'baca')}<b>Kisah</b><span class="jmut">${(() => { const A = jget('learn2', {}) || {}; return Object.keys(A).filter(k => k.startsWith('ka:') && A[k].done).length; })()}/10 kisah</span></a>
    <a class="jcard" href="#main" style="text-decoration:none;color:inherit;background:var(--jkidcard)"><img class="jic" src="${jimg('jimon/barang/b_bola_benang.webp')}" alt="" width="44" height="44"><b>Main</b><span class="jmut">${typeof jimonState === 'function' ? jimonState().left + ' kali lagi' : '3 kali'}</span></a></div>
  ${topleHTML(pt, fri)}
  </div>`;
}

/* ---------------- Misi (papan stiker) ---------------- */
function renderMisi() {
  const O = ortu(), d = dayOf(todayK()), list = kidMisList(O), dm = d.m || {};
  const n = list.filter(m => dm[m]).length;
  let sn = slotNow(new Date()); if (!KSLOT[sn]) sn = 'subuh';
  const i0 = KSLOT_K.indexOf(sn), order = KSLOT_K.slice(i0).concat(KSLOT_K.slice(0, i0));
  const card = m => { const M = kmDef(m, O), on = !!dm[m];
    return `<button data-kmis="${m}" aria-pressed="${on}"${M.auto && !on ? ` data-kgo="${M.auto}"` : ''}>${kmIcon(M)}${esc(M.n)}${M.auto && !on ? '<small class="jmut">Selesaikan di aplikasi</small>' : ''}</button>`; };
  const groups = order.map((t, j) => { const l = list.filter(m => kmDef(m, O).t === t); if (!l.length) return '';
    const past = j > 0 && KSLOT_K.indexOf(t) < i0, k = l.filter(m => dm[m]).length;
    return `<div class="jrow sp jmslot${past ? ' past' : ''}"><h2>${KSLOT[t]}</h2><span class="jpill">${t === sn ? 'Sekarang · ' : past ? 'Tadi · ' : ''}${k}/${l.length}</span></div><div class="jstk">${l.map(card).join('')}</div>`; }).join('');
  $('#v-amal').innerHTML = `<div class="jw jkidw"><div class="jrow sp" style="padding-top:8px"><h1>Misi hari ini</h1><span class="jpill">${n} dari ${list.length}</span></div>
    <div class="jbar"><i style="width:${list.length ? n / list.length * 100 : 0}%"></i></div>
    ${groups || '<p class="jmut">Belum ada misi. Minta Ayah atau Ibu memilih misi di Ruang Orang Tua.</p>'}
    <p class="jmut">Setiap misi +5 XP. Selesaikan 1 misi untuk bisa memandikan Jimon.</p></div>`;
}

/* ---------------- Kamar Jimon (Saya anak) ---------------- */
let OWNT = 'sore';
/* jlb74: Beranda anak: prayer time has come, Ramadan is near or on (each once a day, never over the first greeting) */
function kidBerandaVoice(P) {
  jpreload(['j_misi_satu', 'j_misi_semua', 'j_lentera_nyala', 'j_lentera_penuh', 'j_waktu_sholat']);
  if (document.body.dataset.view !== 'taman' || !jsoundOn() || (typeof jbS === 'function' && jbS().greet !== todayK())) return;
  const now = new Date(), m = now.getHours() * 60 + now.getMinutes(), h = hijri(now);
  if (h.m === 9) { if (jday('puasatemani')) return jvoice('j_puasa_temani'); }
  else { let near = false; for (let i = 1; i <= 10; i++) { const x = hijri(jAdd(now, i)); if (x.m === 9 && x.d === 1) { near = true; break; } } if (near && jday('ramdekat')) return jvoice('j_ramadan_dekat'); }
  if (P && P.cur >= 0 && m - P.t[PR[P.cur]] <= 25 && jday('sholat' + P.cur)) jvoice('j_waktu_sholat');
}
let KACC = 0, KPET = 0, KBATH = false, KPOP = null, KVOICE = '';
function renderKamar(fed) {
  if (!jget('jimon', {}).since) jset('jimon', Object.assign({}, jget('jimon', {}), { since:todayK() }));
  const J = jget('jimon', {}), dirt = KBATH ? 0 : jimonDirt(), xp = xpTotal(), L = levelOf(xp), got = badgesGot(), d = dayOf(todayK()), missDone = Object.keys(d.m || {}).length > 0;
  const wear = jWear(J.wear), tidur = jTidur(J), worn = Object.keys(wear).length;
  { const seen = J.badgeSeen; if (!seen) jset('jimon', Object.assign({}, J, { badgeSeen:[...got] })); else if ([...got].some(b => !seen.includes(b))) { jset('jimon', Object.assign({}, jget('jimon', {}), { badgeSeen:[...got] })); setTimeout(() => jvoice('j_lencana', () => { if (typeof jOwned === 'function' && jOwned().includes('rak_buku')) jvoice('j_buku_nambah'); }), 700); } }
  if (dirt && !KBATH && KVOICE !== 'debu' + todayK()) { KVOICE = 'debu' + todayK(); jvoice('j_debu'); }
  const canBath = !KBATH && !tidur && (dirt ? missDone : J.bath !== todayK());
  if (!JSLOTS[KACC]) KACC = 0;
  const accTabs = `<div class="jsub jacct" role="tablist" aria-label="Bagian hiasan">${JSLOTS.map(([sl, sn], i) => `<button role="tab" class="jchip" data-kacctab="${i}" aria-selected="${i === KACC}" aria-pressed="${i === KACC}">${sn}${wear[sl] ? ' ●' : ''}</button>`).join('')}</div>`;
  const acc = (() => { const [sl, sn] = JSLOTS[KACC], ks = Object.keys(JACC).filter(k => JACC[k].slot === sl);
    return `<div class="jaccg">${ks.length > 1 ? '<small>Pilih satu</small>' : ''}<div class="jacc">${ks.map(k => { const A = JACC[k], lock = L.l < A.lv, on = wear[sl] === k;
      return `<button data-kwear="${k}" aria-pressed="${on}" ${lock ? 'disabled' : ''}><img src="${jimg('jimon/hiasan/a_' + k + '.webp')}" alt="" loading="lazy">${A.n}<small>${on ? 'dipakai' : lock ? 'Level ' + A.lv : 'terbuka'}</small></button>`; }).join('')}</div></div>`; })();
  $('#v-saya').innerHTML = `<div class="jw jkidw">
  ${jimonRoomHTML({ bath:KBATH, dirt, pet:KPET, lv:L.l, canBath, missDone, fed })}
  ${typeof jbKamarExtra === 'function' ? jbKamarExtra() : ''}
  ${dirt && !KBATH ? `<section class="jcard" style="background:#FFF4D6;color:#3D2C00"><b>${dirt >= 2 ? 'Jimon berdebu sekali' : 'Jimon sedikit berdebu'}</b><span>Selesaikan 1 misi hari ini, lalu mandikan Jimon supaya bersih dan wangi lagi.</span>
    ${missDone ? '' : '<a class="jb ghost block" href="#amal">Ke Misi</a>'}</section>` : ''}
  <section class="jcard" style="background:var(--jkidcard)"><div class="jrow sp"><h2>Level ${L.l}</h2><span class="jpill">${xp} XP</span></div><div class="jbar"><i style="width:${L.pct}%"></i></div>
    <span class="jmut">${L.next ? (L.next - xp) + ' XP lagi ke Level ' + (L.l + 1) : 'Level tertinggi. MasyaAllah!'}</span><span class="jmut" style="font-size:.78rem">Level dihitung dari semua XP yang pernah didapat. Menukar waktu main tidak menurunkan level.</span></section>
  <section class="jcard" style="background:var(--jkidcard)"><div class="jrow sp"><h2>Hiasan Jimon</h2><span class="jrow" style="gap:6px">${worn ? '<button class="jchip" data-kwear="lepas">Lepas semua</button>' : ''}<button class="jchip" data-kwear="tidur" aria-pressed="${tidur}">${tidur ? 'Bangun' : 'Tidur'}</button></span></div>
    <span class="jmut">Pilih bagian, lalu pilih hiasannya. Tiap bagian bisa dipakai bersamaan.</span>${accTabs}${acc}
    <span class="jmut">Hiasan yang dipakai ikut terlihat di Beranda dan saat ngobrol dengan Jimon.</span></section>
  <section class="jcard" style="background:var(--jkidcard)"><div class="jrow sp"><h2>Rak lencanaku</h2><span class="jmut">${got.size} dari ${BADGES_K.length}</span></div>
    <div class="jgrid6">${BADGES_K.map(([k, n, m, ic]) => { const g = got.has(k); return `<div style="text-align:center;opacity:${g ? 1 : .4};filter:${g ? 'none' : 'grayscale(1)'}"><span style="position:relative;display:inline-block;width:44px;height:55px"><img src="${jimg('anak/medali_' + m + '.webp')}" alt="" width="44" height="55" loading="lazy"><img src="${jimg('ikon/' + ic + '.webp')}" alt="" style="position:absolute;left:10px;top:8px;width:24px;height:24px;border-radius:50%" loading="lazy"></span><small style="display:block;font-size:.62rem;line-height:1.15">${n}</small></div>`; }).join('')}</div></section>
  <a class="jcard" href="#tentang" style="text-decoration:none;color:inherit;background:var(--jkidcard)"><b>Tentang dan kontak</b><span class="jmut">Tentang JLB dan donasi dakwah</span></a>
  ${ageKid() ? '<a href="#ortu" class="jmut" style="text-align:center;padding:12px">Untuk Ayah dan Ibu (PIN)</a>' : modeCard()}
  </div>${KPOP !== null ? `<div class="jsheet" data-kpop><div role="dialog" aria-modal="true" style="align-items:center;text-align:center"><span class="jmut" style="font-weight:800;letter-spacing:.06em">NAIK LEVEL!</span><h1>Level ${L.l}</h1>
    <span class="jlvup"><img src="${jimg('jimon/pose/p_peluk_bintang.webp')}" alt="Jimon memeluk bintang" class="ka-hop"><i>✦</i><i>✦</i><i>✦</i></span>
    ${KPOP ? `<img src="${jimg('jimon/hiasan/a_' + KPOP + '.webp')}" alt="" height="80" style="height:80px;width:auto" class="jwig"><p>Hiasan baru terbuka: <b>${JACC[KPOP].n}</b></p>${jbtn('Pakaikan ke Jimon', 'data-kwear="' + KPOP + '"', 'block')}` : '<p>MasyaAllah, terus berbuat baik ya!</p>'}${jbtn(KPOP ? 'Nanti saja' : 'Terima kasih, Jimon!', 'data-kpop', 'ghost block')}</div></div>` : ''}`;
}
const STOPS_KID_NAME = () => { const n = ['Yaqazah', 'Taubah', 'Muhasabah', 'Istiqamah', 'Ikhlas', 'Sabar', 'Syukur', 'Tawakkal', 'Muraqabah', 'Mahabbah', 'Ridha']; return n[(jget('jalan', {}).stop) || 0]; };
function checkLevelUp() {   // show the level-up sheet once per new level
  const L = levelOf(xpTotal()).l, J = jget('jimon', {});
  if ((J.seenLv || 1) < L) { const k = Object.keys(JACC).find(x => JACC[x].lv === L); jset('jimon', Object.assign({}, J, { seenLv:L })); KPOP = k || ''; jvoice('c_naik', () => jvoice('j_level')); }
}

/* ---------------- Peti Akhir Pekan (jlb15): terbuka Jumat, Sabtu, Minggu ---------------- */
const petiOpen = (d = new Date()) => [5, 6, 0].includes(d.getDay()) || !!liburOn(ortu(), d);   // jlb83: setiap hari selama Mode Libur
let KPK = 60;   // pilihan menit sebelum dikirim
function renderPeti() {
  if (!isKidP()) return renderPetiTeen();   // jlb84: remaja (tampilan Dewasa) mendapat Peti gaya dewasa
  if (new Date().getDay() === 5 && KVOICE !== 'jumat' + todayK()) { KVOICE = 'jumat' + todayK(); jvoice('j_jumat'); }
  else if (jday('peti')) jvoice(petiOpen() ? 'j_peti_buka' : 'j_toples');
  const S = petiState(), open = petiOpen(), pend = Object.entries(S.reqs).filter(([, r]) => r && r.st === 'req'), dow = new Date().getDay();
  const can = Math.min(S.bal, S.left), opts = [30, 60, 120].filter(m => m <= can).concat([10, 20, 90].filter(m => m <= can && ![30, 60, 120].includes(m))).sort((a, b) => a - b);
  if (!opts.includes(KPK)) KPK = opts.includes(60) ? 60 : opts[0] || 0;
  const days = [[5, 'Jumat'], [6, 'Sabtu'], [0, 'Minggu']], order = [5, 6, 0], ix = order.indexOf(dow);
  const LB = S.libur, toTxt = LB && LB.to ? niceDate(new Date(LB.to + 'T00:00')) : '';
  const strip = LB ? `<span class="jpill" style="background:#E9C77B;color:#3D2C00">Libur${toTxt ? ' sampai ' + toTxt : ''}</span><span class="jpill">Hari ini · sisa ${S.left} menit</span><span class="jpill">Pekan ini · sisa ${jamTxt(Math.max(0, S.cap - S.weekMin))}</span>` : days.map(([d, n], i) => { const now = d === dow, past = open ? i < ix : false; return `<span class="jpill" style="${now ? 'background:#E9C77B;color:#3D2C00' : past ? 'opacity:.55' : ''}">${n}${now ? ' · hari ini' : past ? ' · lewat' : ''}</span>`; }).join('');
  const after = S.bal - KPK;
  $('#v-peti').innerHTML = `<div class="jw jkidw"><div class="jrow" style="padding-top:8px">${back('#taman')}<h1>${LB ? 'Peti Liburan' : 'Peti Akhir Pekan'}</h1></div>
    <section class="jcard ${LB ? 'jk-petilb' : ''}" style="align-items:center;text-align:center;${LB ? `background-image:url(${jimg('main2/bg_peti_liburan.webp')})` : 'background:var(--jkidcard)'}">${LB ? `<img src="${jimg('main2/j_liburan_peti.webp')}" alt="Jimon dan peti liburan" width="150" height="145" class="jbreathe">` : `<img src="${jimg('anak/chest.webp')}" alt="" width="120" height="120" style="opacity:${open ? 1 : .5}">`}<h2>${LB ? 'Peti buka setiap hari selama libur' : open ? 'Peti terbuka hari ini' : 'Peti terbuka Jumat, Sabtu, dan Minggu'}</h2>
      <div class="jrow" style="gap:6px;flex-wrap:wrap;justify-content:center">${strip}</div><span class="jmut">10 XP = 10 menit · Saldo ${S.bal} XP</span></section>
    ${open ? `<section class="jcard" style="background:var(--jkidcard)"><h2>Mau pakai berapa?</h2>${opts.length ? `<div class="jtick">${opts.map(m => `<button class="jchip" data-kpick="${m}" aria-pressed="${KPK === m}">${m} mnt</button>`).join('')}</div>
        <b style="color:#0F1D3D">Kalau ditukar ${KPK} menit: saldo jadi ${after} XP</b>
        ${jbtn('Minta ' + KPK + ' menit ke Ayah atau Ibu', 'data-kpeti="' + KPK + '"', 'block')}
        <span class="jmut">Ayah atau Ibu menyetujui dengan PIN. XP ditahan sampai ada keputusan, dan kembali kalau ditolak. Level tidak turun saat XP ditukar.</span>` : '<p class="jmut">XP atau sisa batas pekan ini belum cukup.</p>'}</section>`
      : `<section class="jcard" style="background:var(--jkidcard)"><p>Peti dibuka hari <b>Jumat, Sabtu, dan Minggu</b>. Kumpulkan XP dulu ya!</p><span class="jmut">Ayah atau Ibu sudah menyalakan Mode Libur? Pastikan HP ini tersambung internet, lalu ketuk tombol di bawah.</span>${jbtn('Cek pengaturan terbaru', 'data-ksync', 'ghost block')}</section>`}
    ${pend.map(([, r]) => `<section class="jcard" style="background:#FFF4D6;color:#3D2C00">Menunggu persetujuan: ${r.min} menit</section>`).join('')}
    ${LB ? `<section class="jcard" style="background:var(--jkidcard)"><b>Batas dari Ayah dan Ibu: ${jamTxt(S.day)} per hari, ${jamTxt(S.cap)} per pekan</b><span class="jmut">Hari ini sudah ${S.dayMin} menit · pekan ini ${S.weekMin} menit · sisa ${S.left} menit.</span></section>` : `<section class="jcard" style="background:var(--jkidcard)"><b>Batas pekan dari Ayah dan Ibu: ${S.cap / 60} jam</b><span class="jmut">Sudah ditukar pekan ini ${S.weekMin} menit · sisa ${S.left} menit.</span></section>`}
    <a class="jcard" href="#riwayat" style="text-decoration:none;color:inherit;background:var(--jkidcard)"><b>Lihat riwayat penukaran ›</b></a>
    <a class="jcard" href="#keluarga" style="text-decoration:none;color:inherit;background:var(--jkidcard)"><b>Lihat Rekap Keluarga pekan ini</b></a></div>`;
}
/* ---- jlb84: Peti Remaja. Aturan dan tombol sama dengan anak (data-kpick, data-kpeti, data-ksync), tampilan dewasa tanpa Jimon. ---- */
function renderPetiTeen() {
  const S = petiState(), open = petiOpen(), pend = Object.entries(S.reqs).filter(([, r]) => r && r.st === 'req'), LB = S.libur, toTxt = LB && LB.to ? niceDate(new Date(LB.to + 'T00:00')) : '';
  if (!petiTeen()) { $('#v-peti').innerHTML = `<div class="jw"><div class="jrow" style="padding-top:8px">${back('#taman')}<h1>Peti</h1></div><section class="jcard"><p>Peti penukaran waktu main untuk anak dan remaja di bawah 18 tahun.</p></section></div>`; return; }
  const can = Math.min(S.bal, S.left), opts = [30, 60, 90, 120].filter(m => m <= can);
  if (!opts.includes(KPK)) KPK = opts.includes(60) ? 60 : opts[0] || 0;
  const wkLeft = Math.max(0, S.cap - S.weekMin), stat = (a, b) => `<div><b>${a}</b><span>${b}</span></div>`;
  $('#v-peti').innerHTML = `<div class="jw"><div class="jrow" style="padding-top:8px">${back('#taman')}<h1>Peti</h1></div>
    <section class="tpeti-hero"><span class="tpeti-k">PETI · REMAJA</span><b>${LB ? 'Peti Liburan' : 'Peti Akhir Pekan'}</b>
      <span>${LB ? 'Buka setiap hari' + (toTxt ? ' sampai ' + toTxt : '') : open ? 'Terbuka hari ini (Jumat sampai Minggu)' : 'Terbuka Jumat, Sabtu, dan Minggu'} · 10 XP = 10 menit</span>
      <div class="tpeti-st">${stat(S.bal, 'XP saldo')}${LB ? stat(S.left, 'menit sisa hari ini') : ''}${stat(LB ? jamTxt(wkLeft) : S.left + ' mnt', 'sisa pekan')}</div></section>
    ${open ? `<section class="jcard"><h2>Mau pakai berapa?</h2>${opts.length ? `<div class="jtick">${opts.map(m => `<button class="jchip" data-kpick="${m}" aria-pressed="${KPK === m}">${m} mnt</button>`).join('')}</div>
        <b>Saldo jadi ${S.bal - KPK} XP</b>${jbtn('Kirim permintaan ' + KPK + ' menit', 'data-kpeti="' + KPK + '"', 'block')}
        <span class="jmut">Ayah atau Ibu menyetujui dengan PIN. XP ditahan sampai ada keputusan, dan kembali kalau ditolak.</span>` : '<p class="jmut">XP atau sisa batas belum cukup.</p>'}</section>`
      : `<section class="jcard"><p>Peti dibuka hari <b>Jumat, Sabtu, dan Minggu</b>.</p><span class="jmut">Ayah atau Ibu sudah menyalakan Mode Libur? Pastikan HP tersambung internet, lalu periksa.</span>${jbtn('Cek pengaturan terbaru', 'data-ksync', 'ghost block')}</section>`}
    ${pend.map(([, r]) => `<section class="jcard" style="background:#FFF4D6;color:#3D2C00">Menunggu persetujuan: ${r.min} menit</section>`).join('')}
    <section class="jcard"><b>Batas dari Ayah dan Ibu: ${LB ? jamTxt(S.day) + ' per hari, ' : ''}${jamTxt(S.cap)} per pekan</b><span class="jmut">${LB ? 'Hari ini sudah ' + S.dayMin + ' menit · ' : ''}pekan ini ${S.weekMin} menit.</span></section>
    <a class="jcard" href="#riwayat" style="text-decoration:none;color:inherit;flex-direction:row;justify-content:space-between"><b>Riwayat penukaran</b><b style="color:var(--jb,#2450D6)">›</b></a></div>`;
}
function teenPetiCard() {   // kartu Beranda dewasa untuk remaja
  if (!petiTeen()) return '';
  const S = petiState(), LB = S.libur, wait = Object.values(S.reqs).filter(r => r && r.st === 'req').reduce((a, r) => a + r.min, 0), wkLeft = Math.max(0, S.cap - S.weekMin);
  return `<section class="jcard tpeti-card"><div class="jrow sp"><b>Penukaran waktu main</b>${LB ? `<span class="jpill" style="background:#E9C77B;color:#3D2C00">Libur${LB.to ? ' s.d. ' + niceDate(new Date(LB.to + 'T00:00')) : ''}</span>` : ''}</div>
    <div class="tpeti-st light"><div><b>${S.bal}</b><span>XP saldo</span></div>${LB ? `<div><b>${S.left}</b><span>menit sisa hari ini</span></div>` : ''}<div><b>${LB ? jamTxt(wkLeft) : S.left + ' mnt'}</b><span>sisa pekan</span></div></div>
    ${wait ? `<span class="jmut">Menunggu persetujuan: ${wait} menit</span>` : ''}<a class="jb block" href="#peti" style="text-align:center;text-decoration:none">${petiOpen() ? 'Minta waktu main →' : 'Lihat Peti →'}</a></section>`;
}
/* ---- jlb83: Mode Libur (Ruang Orang Tua > Pengaturan). Berlaku untuk semua anak di perangkat keluarga. ---- */
const jamTxt = m => (m % 60 ? (m / 60).toFixed(1).replace('.', ',') : m / 60) + ' jam';
let OLIB = null;   // jlb84: perubahan Mode Libur yang belum disimpan
const kid0 = () => ((typeof ortuKids === 'function' && ortuKids()[0]) || { id:CUR }).id;
function liburCard() {
  const saved = Object.assign({}, LIBUR_DEF, liburOf(kid0()) || {}), L = Object.assign({}, saved, OLIB || {}), act = !!liburOn({ libur:L }), t = todayK();
  const from = L.from || t, to = L.to || '';
  return `<section class="jcard" id="oLibur"><div class="jrow sp"><h2>Mode Libur</h2><label class="jsw"><input type="checkbox" data-olib="on" ${L.on ? 'checked' : ''}><span>${L.on ? (act ? 'Aktif' : 'Terjadwal') : 'Mati'}</span></label></div>
    <span class="jmut">Selama tanggal ini, Peti buka setiap hari, bukan hanya Jumat sampai Minggu. Setelah tanggal selesai, kembali seperti biasa dengan sendirinya. Berlaku untuk semua anak dan remaja di bawah 18 tahun.</span>
    <div class="jrow" style="gap:8px;flex-wrap:nowrap"><label style="flex:1"><span class="jmut">Mulai</span><input class="inp" type="date" data-olib="from" value="${from}"></label><label style="flex:1"><span class="jmut">Selesai</span><input class="inp" type="date" data-olib="to" value="${to}"></label></div>
    <span class="jmut"><b>Batas per hari</b></span><div class="jtick">${[60, 90, 120, 180, 240].map(m => `<button class="jchip" data-olibd="${m}" aria-pressed="${L.day === m}">${jamTxt(m)}</button>`).join('')}<label class="jrow" style="gap:6px"><input class="inp" style="width:84px" type="text" inputmode="decimal" data-olib="dayj" value="${String(L.day / 60).replace('.', ',')}" aria-label="Batas per hari dalam jam"><span class="jmut">jam</span></label></div>
    <span class="jmut"><b>Batas per pekan</b></span><div class="jtick">${[420, 600, 840, 1050].map(m => `<button class="jchip" data-olibw="${m}" aria-pressed="${L.week === m}">${jamTxt(m)}</button>`).join('')}<label class="jrow" style="gap:6px"><input class="inp" style="width:84px" type="text" inputmode="decimal" data-olib="weekj" value="${String(L.week / 60).replace('.', ',')}" aria-label="Batas per pekan dalam jam"><span class="jmut">jam</span></label></div>
    ${jbtn(OLIB ? 'Simpan pengaturan' : 'Tersimpan ✓', 'data-olibsave' + (OLIB ? '' : ' disabled'), 'block')}
    <span class="jmut">${OLIB ? '<b style="color:#A85705">Ada perubahan yang belum disimpan.</b> ' : ''}Perubahan berlaku setelah disimpan. Setiap permintaan tetap menunggu persetujuan Ayah atau Ibu.</span></section>`;
}
function setLibur(patch) {   // tulis ke semua anak supaya satu saklar cukup
  const ids = (typeof ortuKids === 'function' ? ortuKids().map(k => k.id) : [CUR]);
  ids.forEach(id => pset(id, 'jlb:libur', Object.assign({}, LIBUR_DEF, liburOf(id) || {}, patch, { at:Date.now() })));
  if (typeof syncSoon === 'function') syncSoon(600);   // langsung kirim ke HP anak
}
const libDraft = patch => { OLIB = Object.assign({}, OLIB || {}, patch); };
addEventListener('hashchange', e => { if (OLIB && /#ortu/.test(e.oldURL || '') && !/#ortu/.test(location.hash)) { jtoast('Pengaturan Mode Libur belum disimpan. Buka lagi Ruang Orang Tua lalu ketuk Simpan.'); } });
/* ---- Riwayat penukaran ---- */
let KRF = 'semua';
const RST = { req:['menunggu', 'Menunggu', '#FFF1D2', '#6B4A00'], ok:['disetujui', 'Disetujui', '#E3F6EF', '#0B6B57'], no:['ditolak', 'Ditolak', '#FBE4E4', '#8A1F1F'] };
const RDAY = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
function petiRows(id) { return Object.entries(petiState(id).reqs).filter(([, r]) => r && RST[r.st]).sort((a, b) => b[1].at - a[1].at); }
function petiRowHTML(r) {
  const s = RST[r.st], d = new Date(r.at), ds = dkey(d) === todayK() ? 'Hari ini' : RDAY[d.getDay()] + ' ' + niceDate(d);
  const xp = r.st === 'no' ? '0 XP' : '−' + r.min + ' XP', sal = r.b0 !== undefined ? ' · Saldo ' + r.b0 + ' → ' + (r.st === 'no' ? r.b0 : r.b0 - r.min) + ' XP' : '';
  return `<div class="jcard" style="background:var(--jkidcard)"><div class="jrow sp"><b>${esc(ds)}</b><span class="jpill" style="background:${s[2]};color:${s[3]}">${s[1]}</span></div>
    <div class="jrow sp"><span>${r.min} menit</span><b>${xp}</b></div><span class="jmut">${r.st === 'req' ? 'XP ditahan sampai ada keputusan' : r.st === 'no' ? 'XP dikembalikan' : 'XP dipotong'}${sal.replace(/^ · /, ' · ')}</span></div>`;
}
function renderRiwayat() {
  const S = petiState(), all = petiRows(), ok = all.filter(([, r]) => r.st === 'ok' && r.wk === S.wk).reduce((a, [, r]) => a + r.min, 0), wait = all.filter(([, r]) => r.st === 'req').reduce((a, [, r]) => a + r.min, 0);
  const rows = all.filter(([, r]) => KRF === 'semua' || RST[r.st][0] === KRF), F = [['semua', 'Semua'], ['menunggu', 'Menunggu'], ['disetujui', 'Disetujui'], ['ditolak', 'Ditolak']];
  $('#v-riwayat').innerHTML = `<div class="jw jkidw"><div class="jrow" style="padding-top:8px">${back('#peti')}<h1>Riwayat penukaran</h1></div>
    <div class="jgrid2"><div class="jcard" style="background:var(--jkidcard);text-align:center"><b style="font-size:1.6rem">${ok}</b><span class="jmut">menit disetujui pekan ini</span></div>
      <div class="jcard" style="background:var(--jkidcard);text-align:center"><b style="font-size:1.6rem">${wait}</b><span class="jmut">menit menunggu</span></div></div>
    <div class="jtick" role="group">${F.map(([k2, n]) => `<button class="jchip" data-krf="${k2}" aria-pressed="${KRF === k2}">${n}</button>`).join('')}</div>
    ${rows.length ? rows.map(([, r]) => petiRowHTML(r)).join('') : '<p class="jmut">Belum ada penukaran di kategori ini.</p>'}
    <span class="jmut">Level tidak turun. XP yang ditolak kembali ke saldo. Sisa batas pekan ini ${S.left} menit.</span></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-krf]'); if (b) { KRF = b.dataset.krf; renderRiwayat(); } const p = e.target.closest('[data-kpick]'); if (p) { KPK = Number(p.dataset.kpick); renderPeti(); } });

/* ---------------- Untuk Ayah dan Ibu ---------------- */
let OUNLOCK = false;
async function ortuHash(pin) { return pinHash('ortu:' + CUR, pin); }
let OKID = 'semua';
const ortuKids = () => { const all = (typeof PROFILES !== 'undefined' && PROFILES) || [], ks = all.filter(p => kidMode(p.id) || petiTeen(p.id)); /* jlb86: anak (diatur manual maupun otomatis dari umur) + remaja */ return ks.length ? ks : [{ id:CUR, name:((all.find(p => p.id === CUR) || {}).name) || 'Anak' }]; };
const ortuRows = ks => { const o = []; ks.forEach(k => Object.entries(pget(k.id, 'jlb:peti', {}) || {}).forEach(([key, r]) => { if (r && RST[r.st]) o.push({ id:k.id, name:k.name, k:key, r }); })); return o.sort((a, b) => b.r.at - a.r.at); };
function renderOrtu() {
  const O = ortu(), S = petiState(kid0()), el = $('#v-ortu');
  if (!OUNLOCK) {
    el.innerHTML = `<div class="jw"><div class="jrow" style="padding-top:8px">${back('#saya')}<h1>Untuk Ayah dan Ibu</h1></div>
      <section class="jcard"><label for="oPin"><b>${O.pin ? 'Masukkan PIN orang tua' : 'Buat PIN orang tua (4 angka)'}</b></label><input id="oPin" class="inp" type="password" inputmode="numeric" maxlength="4" autocomplete="off">
      <p id="oErr" class="jmut" role="alert"></p>${jbtn('Buka', 'data-oopen', 'navy block')}<span class="jmut">Lupa PIN? Hapus lewat kode keluarga di pengaturan profil.</span></section></div>`;
    return;
  }
  const chat = jget('chat', []).slice(-20).reverse(), kids = ortuKids(), allPend = ortuRows(kids).filter(x => x.r.st === 'req');
  const tabs = `<div class="jtick jtabs2" role="tablist" aria-label="Bagian">${[['ringkas', 'Ringkasan'], ['tukar', 'Penukaran'], ['atur', 'Pengaturan']].map(([k, n]) => `<button role="tab" class="jchip" data-otab="${k}" aria-selected="${OTAB === k}" aria-pressed="${OTAB === k}">${n}${k === 'tukar' && allPend.length ? '<i class="jdot" aria-label="ada permintaan baru"></i>' : ''}</button>`).join('')}</div>`;
  const head = `<div class="jw"><div class="jrow sp" style="padding-top:8px">${back('#saya')}<h1>Untuk Ayah dan Ibu</h1>${jbtn('Kunci', 'data-olock', 'ghost')}</div>${tabs}`;
  if (OTAB === 'ringkas') { el.innerHTML = head + `${kids.map(k => { const ks = petiState(k.id), w = ortuRows([k]).filter(x => x.r.st === 'req').length; return `<section class="jcard"><div class="jrow sp"><h2>${esc(k.name)}</h2>${w ? `<span class="jpill" style="background:#FFF1D2;color:#6B4A00">${w} menunggu</span>` : ''}</div><div class="jstat3"><div><b>${ks.bal}</b><span>XP saldo</span></div><div><b>${ks.left}</b><span>${ks.libur ? 'menit sisa hari ini' : 'menit sisa pekan'}</span></div><div><b>${xpTotal(k.id)}</b><span>XP total</span></div></div></section>`; }).join('')}
    ${typeof flCards === 'function' ? flCards(kids.map(k => k.id)) : ''}
    <section class="jcard"><h2>Aturan penukaran</h2>${S.libur ? `<div class="jrow sp"><span>Hari penukaran</span><b>Setiap hari (Mode Libur${S.libur.to ? ' sampai ' + niceDate(new Date(S.libur.to + 'T00:00')) : ''})</b></div><div class="jrow sp"><span>Batas per hari</span><b>${jamTxt(S.day)}</b></div><div class="jrow sp"><span>Batas per pekan</span><b>${jamTxt(S.cap)}</b></div>` : `<div class="jrow sp"><span>Hari penukaran</span><b>Jumat, Sabtu, Minggu</b></div><div class="jrow sp"><span>Batas waktu main per pekan</span><b>${S.cap / 60} jam (atur di Pengaturan)</b></div>`}<div class="jrow sp"><span>Nilai tukar</span><b>10 XP = 10 menit</b></div></section></div>`; return; }
  if (OTAB === 'tukar') { const hist = ortuRows(kids).filter(x => x.r.st !== 'req' && (OKID === 'semua' || x.id === OKID)).slice(0, 12);
    el.innerHTML = head + `<section class="jcard"><h2>Menunggu keputusan${allPend.length ? ' (' + allPend.length + ')' : ''}</h2>${allPend.length ? allPend.map(x => `<div class="jcard" style="border:1.5px solid var(--jy)"><div class="jrow sp"><span><b>${esc(x.name)}</b><br><span class="jmut">${x.r.min} menit · ${niceDate(new Date(x.r.at))} · saldo ${petiState(x.id).bal} XP</span></span><span class="jpill" style="background:#FFF1D2;color:#6B4A00">Menunggu</span></div><div class="jrow" style="gap:8px">${jbtn('Setujui', 'data-oreq="' + x.id + '|' + x.k + ':ok"', 'green')}${jbtn('Tolak', 'data-oreq="' + x.id + '|' + x.k + ':no"', 'ghost')}</div></div>`).join('') : '<p class="jmut">Tidak ada permintaan.</p>'}</section>
    ${typeof flCards === 'function' ? flCards(kids.map(k => k.id)) : ''}
    <section class="jcard"><h2>Riwayat</h2><div class="jtick">${[['semua', 'Semua']].concat(kids.map(k => [k.id, k.name])).map(([v, n]) => `<button class="jchip" data-okid="${esc(v)}" aria-pressed="${OKID === v}">${esc(n)}</button>`).join('')}</div>
      ${hist.map(x => { const st = RST[x.r.st]; return `<div class="jrow sp jptr"><span><b>${esc(x.name)}</b> · ${esc(dkey(new Date(x.r.at)) === todayK() ? 'Hari ini' : niceDate(new Date(x.r.at)))}<br><span class="jmut">${x.r.min} menit</span></span><span class="jpill" style="background:${st[2]};color:${st[3]}">${st[1]}</span></div>`; }).join('') || '<p class="jmut">Belum ada penukaran.</p>'}
      <a class="jmut" href="#riwayat">Lihat semua ›</a></section></div>`; return; }
  el.innerHTML = head + `
    <a class="jcard" href="#me" style="text-decoration:none;color:inherit"><h2>Profil, sinkron keluarga, PIN</h2><span class="jmut">Masukkan kode keluarga di perangkat ini, ubah profil anak, atau pasang PIN profil.</span></a>
    <section class="jcard"><h2>Tampilan</h2><div class="jtick">${[['anak', 'Anak'], ['dewasa', 'Dewasa']].map(([v, t]) => `<button class="jchip" data-omode="${v}" aria-pressed="${(v === 'anak') === isKidP()}">${t}</button>`).join('')}</div><span class="jmut">Hanya Ayah atau Ibu yang bisa mengganti tampilan anak di bawah 13 tahun.</span></section>
    ${liburCard()}
    ${typeof offCard === 'function' ? offCard() : ''}
    <section class="jcard" style="${S.libur ? 'opacity:.6' : ''}"><h2>Batas waktu main per pekan${S.libur ? ' (hari biasa)' : ''}</h2><div class="jtick">${[120, 180, 240, 300, 360].map(m => `<button class="jchip" data-ocap="${m}" aria-pressed="${O.cap === m}">${m / 60} jam</button>`).join('')}</div>${S.libur ? `<span class="jmut" style="color:#A85705;font-weight:800">⏸ Sedang diganti Mode Libur${S.libur.to ? ' sampai ' + niceDate(new Date(S.libur.to + 'T00:00')) : ''}. Setelah itu kembali ke ${O.cap / 60} jam per pekan.</span>` : ''}</section>
    <section class="jcard"><div class="jrow sp"><h2>Misi harian</h2><span class="jpill">${O.missions.filter(m => kmDef(m, O)).length} aktif</span></div>
      <span class="jmut">Pilih misi untuk anak ini. Misi muncul di layar anak sesuai waktunya. Mulailah dari sedikit, lalu tambah pelan-pelan.</span>
      ${KPIL.map(([p, pn]) => { const ids = p === 'own' ? (O.own || []).map(x => x.id) : Object.keys(MISSIONS).filter(m => MISSIONS[m].p === p); if (!ids.length && p !== 'own') return '';
        return `<h3 class="jomh">${pn}</h3>${ids.map(m => { const M = kmDef(m, O); return `<label class="jrow sp jomis"><span class="jrow" style="gap:10px;flex-wrap:nowrap">${kmIcon(M, 36)}<span><b>${esc(M.n)}</b><br><span class="jmut">${KSLOT[M.t]}${M.h ? ' · ' + esc(M.h) : ''}</span></span></span><span class="jrow" style="gap:8px;flex-wrap:nowrap">${M.own ? jbtn('Hapus', 'data-oowndel="' + m + '"', 'ghost') : ''}<input type="checkbox" data-omis="${m}" ${O.missions.includes(m) ? 'checked' : ''} style="width:24px;height:24px"></span></label>`; }).join('')}`; }).join('')}
      <h3 class="jomh">Tambah misi sendiri</h3>
      <label for="oOwnN"><b>Nama misi</b></label><input id="oOwnN" class="inp" maxlength="40" placeholder="contoh: Siram tanaman" autocomplete="off">
      <span class="jmut"><b>Waktunya</b></span><div class="jtick">${KSLOT_K.map(t => `<button class="jchip" data-oownt="${t}" aria-pressed="${OWNT === t}">${KSLOT[t]}</button>`).join('')}</div>
      ${jbtn('Tambah misi', 'data-oownadd', 'navy block')}<span class="jmut">Paling banyak 10 misi keluarga. Setiap misi tetap +5 XP.</span></section>
    <section class="jcard"><h2>Tandai pencapaian</h2>${[['fatihah', 'Sudah hafal Al-Fatihah'], ['puasa', 'Puasa pertama'], ['ramadan', 'Ramadan penuh (sesuai kemampuan)']].map(([k, t]) => `<label class="jrow sp"><span>${t}</span><input type="checkbox" data-omark="${k}" ${O.marks[k] ? 'checked' : ''} style="width:24px;height:24px"></label>`).join('')}</section>
    <section class="jcard"><h2>Belajar: akses pulau</h2><span class="jmut">Aturan biasa: pulau berikutnya terbuka setelah ujian pulau Mumtaz, paling cepat 7 hari setelah pulau sebelumnya dibuka. Di sini Ayah atau Ibu bisa membuka lebih awal atau mengunci.</span>
      ${typeof islandState === 'function' ? ISL.map((x, i) => { const st = islandState(i), ov = (O.isl || {})[i + 1];
        return `<div class="jrow sp" style="flex-wrap:wrap"><span><b>Pulau ${i + 1}</b> · ${x[0].replace('Pulau ', '')}<br><span class="jmut">${st.open ? 'Terbuka' : esc(st.why)}${ov ? ' · diatur orang tua' : ''}</span></span>${i ? `<span class="jrow" style="gap:6px">${jbtn('Buka', 'data-oisl="' + (i + 1) + ':open"', ov && ov.st === 'open' ? 'green' : 'ghost')}${jbtn('Kunci', 'data-oisl="' + (i + 1) + ':lock"', ov && ov.st === 'lock' ? 'navy' : 'ghost')}${ov ? jbtn('Aturan biasa', 'data-oisl="' + (i + 1) + ':auto"', 'ghost') : ''}</span>` : ''}</div>`; }).join('') : ''}</section>
    <section class="jcard"><h2>Renungan Kisah Akhlak</h2>${(() => { const R = jget('ren', {}) || {}, ks = Object.keys(R).filter(k => R[k] && R[k].t).sort((a, b) => R[b].at - R[a].at);
      return ks.length ? ks.map(k => `<div><b>Kisah ${esc(String(k).replace(/^k[rn]:/, ''))}${(() => { const K = typeof kaFind === 'function' ? kaFind(isNaN(k) ? k : Number(k)) : null; return K ? ' · ' + esc(K.t) : ''; })()}</b><br><span class="jmut">${niceDate(new Date(R[k].at))}</span><p>${esc(R[k].t)}</p></div>`).join('') : '<p class="jmut">Belum ada renungan yang disimpan.</p>'; })()}
      <span class="jmut">Jawaban renungan anak setelah menyelesaikan Kisah Akhlak. Tanpa nilai, untuk bahan ngobrol bersama.</span></section>
    <section class="jcard"><h2>Perasaan anak 14 hari terakhir</h2>${(() => { const R = jget('rasa', {}) || {}, E = { senang:['😊', 'senang'], sedih:['😢', 'sedih'], marah:['😠', 'marah'], takut:['😨', 'takut'], capek:['😴', 'capek'] };
      const days = Array.from({ length:14 }, (_, i) => dkey(jAdd(new Date(), i - 13))), n = days.filter(k => R[k]).length;
      const cnt = Object.keys(E).map(m => [m, days.filter(k => R[k] && R[k].m === m).length]).filter(x => x[1]);
      return `<div class="jorasa">${days.map(k => { const r = R[k], e = r && E[r.m]; return `<span title="${niceDate(kOf(k))}${e ? ': ' + e[1] : ''}"><b aria-hidden="true">${e ? e[0] : '·'}</b><small>${kOf(k).getDate()}</small></span>`; }).join('')}</div>
        ${n ? `<span class="jmut">${cnt.map(([m, c]) => E[m][1] + ' ' + c + ' hari').join(' · ')}</span>` : '<p class="jmut">Belum ada isian. Anak memilih perasaannya di Beranda.</p>'}`; })()}
      <span class="jmut">Diisi anak sendiri di Beranda. Tanpa nilai; kalau ada hari sedih, marah, atau takut, ajak ngobrol dengan lembut.</span></section>
    <section class="jcard"><h2>Ajari Jimon</h2><span class="jmut">Tambahkan jawaban Jimon untuk kata-kata yang sering ditulis anak. Jawaban dari Ayah atau Ibu dipakai lebih dulu, dan ikut tersinkron ke perangkat keluarga.</span>
      <label for="oAjQ"><b>Kalau anak menulis</b></label><input id="oAjQ" class="inp" maxlength="60" placeholder="contoh: jimon suka ikan" autocomplete="off">
      <label for="oAjA"><b>Jimon menjawab</b></label><input id="oAjA" class="inp" maxlength="160" placeholder="contoh: Suka sekali! Tapi aku lebih suka belajar bersamamu." autocomplete="off">
      ${jbtn('Simpan jawaban', 'data-oajar', 'navy block')}
      ${(O.ajar || []).map((x, i) => `<div class="jrow sp"><span><b>${esc(x.q)}</b><br><span class="jmut">${esc(x.a)}</span></span>${jbtn('Hapus', 'data-oajdel="' + i + '"', 'ghost')}</div>`).join('') || '<span class="jmut">Belum ada.</span>'}</section>
    ${jmissHTML()}
    <section class="jcard"><h2>Jimon</h2><label class="jrow sp"><span>Boleh ngobrol dengan Jimon</span><input type="checkbox" data-ochat ${O.chat ? 'checked' : ''} style="width:24px;height:24px"></label>
      <label class="jrow sp"><span>Jimon memanggil nama anak dengan suara HP<br><span class="jmut">Saat sapaan pertama hari ini, misi atau kisah pertama selesai, dan saat lama tidak bertemu</span></span><input type="checkbox" data-onama ${O.nama !== false ? 'checked' : ''} style="width:24px;height:24px"></label>
      <span class="jmut">Jimon Pintar bekerja tanpa internet dan gratis, jadi obrolan tidak dibatasi. Mengelus Jimon tidak memberi XP.</span>
      <b>Obrolan terakhir</b>${chat.length ? chat.map(c => `<p class="jmut">${c.me ? 'Anak' : 'Jimon'}: ${esc(c.t)}</p>`).join('') : '<p class="jmut">Belum ada obrolan.</p>'}</section></div>`;
}
/* jlb59: kalimat yang belum dikenali Jimon (tersimpan di HP ini saja) */
function jmissHTML() {
  const L = jget('miss', []) || [];
  return `<section class="jcard"><h2>Yang belum Jimon pahami</h2><span class="jmut">Kalimat anak yang belum dikenali Jimon, tersimpan di HP ini saja. Ketuk “Ajari” untuk mengisinya ke kolom Ajari Jimon di atas, lalu tulis jawabannya.</span>
    ${L.length ? L.slice(0, 10).map((x, i) => `<div class="jrow sp"><span><b>${esc(x.t)}</b>${x.n > 1 ? ' <span class="jmut">(' + x.n + '×)</span>' : ''}</span><span class="jrow" style="gap:6px">${jbtn('Ajari', 'data-ojq="' + i + '"', 'navy')}${jbtn('Hapus', 'data-ojdel="' + i + '"', 'ghost')}</span></div>`).join('') : '<span class="jmut">Belum ada. Semua yang ditulis anak sudah dikenali Jimon.</span>'}</section>`;
}
const setOrtu = patch => { const O = Object.assign({}, pget(CUR, 'jlb:ortu', {}) || {}, patch); jset('ortu', O); };

/* ---------------- events ---------------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-kwudhu],[data-kwgo],[data-klan],[data-kmis],[data-kpet],[data-kbath],[data-kwear],[data-kpop],[data-kpeti],[data-ksync],[data-oopen],[data-olock],[data-oreq],[data-ocap],[data-ojq],[data-ojdel],[data-omode],[data-oisl],[data-oajar],[data-oajdel],[data-oownt],[data-oownadd],[data-oowndel]');
  if (!t || t.disabled) return;
  const ds = t.dataset, tk = todayK();
  if (ds.kwudhu) { KWUDHU = tk + ds.kwudhu; return renderKidHome(); }
  if (ds.kwgo !== undefined) { const el = document.getElementById('jlantSec'); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); return; }
  if (ds.klan) { dayPut(tk, d => { d.s = d.s || {}; const s = Object.assign({}, d.s[ds.klan] || {}); s.f = s.f ? 0 : 1; d.s[ds.klan] = s; });
    if (dayOf(tk).s[ds.klan].f) { jtoast('Lentera ' + PRN[ds.klan] + ' menyala! +10 XP'); checkLevelUp(); if (typeof jbuddyReact === 'function') jbuddyReact('lentera', 150); } return renderKidHome(); }
  if (ds.kgo) { jtoast(ds.kgo === '#home' ? 'Misi ini tercentang sendiri setelah sesi Gerak selesai' : 'Misi ini tercentang sendiri setelah 1 langkah Belajar Seru'); location.hash = ds.kgo; return; }
  if (ds.kmis) { if (MISSIONS[ds.kmis] && MISSIONS[ds.kmis].auto && (dayOf(tk).m || {})[ds.kmis]) return;
    dayPut(tk, d => { d.m = Object.assign({}, d.m || {}); if (d.m[ds.kmis]) delete d.m[ds.kmis]; else d.m[ds.kmis] = 1; });
    if (ds.kmis === 'puasa' && typeof setFast === 'function') setFast(tk, (dayOf(tk).m || {}).puasa ? 'half' : '');
    if ((dayOf(tk).m || {})[ds.kmis]) { jtoast('Misi selesai! +5 XP'); checkLevelUp(); const MV = { puasa:'j_puasa', rapikan:'j_rapikan', dzikir_pagi:'j_bismillah', hafalan:'j_bismillah' }; if (MV[ds.kmis] && jday('mv' + ds.kmis)) setTimeout(() => jbSay(MV[ds.kmis], { pose:'lompat' }), 150); else if (typeof jbuddyReact === 'function') jbuddyReact('misi', 150); } return renderMisi(); }
  if (ds.kpet !== undefined) { if (jimonDirt() || KBATH || jTidur(jget('jimon', {}))) return; KPET++; if (KPET % 2) { jvoice(KPET % 6 === 5 ? 'tertawa' : KPET % 10 === 9 ? 'j_sayang' : 'dengkur'); if (typeof jimonMood === 'function') jimonMood('elus'); } renderKamar(); clearTimeout(window._kp); window._kp = setTimeout(() => { if (KPET % 2) { KPET++; if (document.body.dataset.view === 'saya') renderKamar(); } }, 1700); return; }
  if (ds.kbath !== undefined) { KBATH = true; jvoice('t_keran'); renderKamar(); setTimeout(() => { KBATH = false; jset('jimon', Object.assign({}, jget('jimon', {}), { bath:tk })); if (typeof jimonMood === 'function') jimonMood('mandi'); jtoast('Wah, wangi! Terima kasih sudah merawatku.'); jvoice('j_mandi'); if (document.body.dataset.view === 'saya') renderKamar(); }, 1800); return; }
  if (ds.kwear) { const J = jget('jimon', {}), W = jWear(J.wear), k = ds.kwear; let tidur = jTidur(J);
    if (k === 'tidur') tidur = !tidur; else if (k === 'lepas') Object.keys(W).forEach(x => delete W[x]);
    else if (JACC[k]) { const sl = JACC[k].slot; if (W[sl] === k) delete W[sl]; else { W[sl] = k; tidur = false; jvoice(jpick(['j_hiasan', 'j_hiasan_ok'])); } }
    jset('jimon', Object.assign({}, J, { wear:W, tidur })); KPOP = null; return renderKamar(); }
  if (ds.kpop !== undefined && (e.target === t || t.tagName === 'BUTTON')) { KPOP = null; return renderKamar(); }
  if (ds.ksync !== undefined) { t.disabled = true; t.textContent = 'Memeriksa…'; Promise.resolve(typeof syncNow === 'function' && syncNow(true)).catch(() => {}).then(() => setTimeout(() => { if (document.body.dataset.view === 'peti') { renderPeti(); jtoast(petiOpen() ? 'Mode Libur sudah masuk. Peti terbuka!' : 'Belum ada Mode Libur untuk hari ini. Peti buka Jumat sampai Minggu.'); } }, 600)); return; }
  if (ds.kpeti) { if (!petiOpen()) { jtoast('Peti terbuka Jumat, Sabtu, dan Minggu.'); return; }  const S0 = petiState(), m = Number(ds.kpeti); if (m > Math.min(S0.bal, S0.left)) { jtoast('XP atau sisa batas pekan belum cukup.'); return renderPeti(); } const R = jget('peti', {}); R['r' + Date.now()] = { wk:weekKey(), min:m, st:'req', at:Date.now(), b0:S0.bal }; jset('peti', R); jtoast('Permintaan dikirim ke Ayah atau Ibu'); if (isKidP()) jvoice('j_peti_tukar'); if (typeof syncSoon === 'function') syncSoon(800); return renderPeti(); }
  if (ds.oopen !== undefined) { const pin = ($('#oPin').value || '').trim(), O = ortu(); if (!/^\d{4}$/.test(pin)) { $('#oErr').textContent = 'PIN harus 4 angka.'; return; }
    const h = await ortuHash(pin); if (!O.pin) { setOrtu({ pin:h }); OUNLOCK = true; } else if (h === O.pin) OUNLOCK = true; else { $('#oErr').textContent = 'PIN salah.'; return; } return renderOrtu(); }
  if (ds.olock !== undefined) { OUNLOCK = false; return renderOrtu(); }
  if (ds.oreq) { const [kk, st] = ds.oreq.split(':'), [pid, k] = kk.includes('|') ? kk.split('|') : [CUR, kk], R = Object.assign({}, pget(pid, 'jlb:peti', {}) || {}); if (R[k]) { R[k] = Object.assign({}, R[k], { st, at:Date.now() }); pset(pid, 'jlb:peti', R); if (typeof syncSoon === 'function') syncSoon(1500); } return renderOrtu(); }
  if (ds.ocap) { setOrtu({ cap:Number(ds.ocap) }); return renderOrtu(); }
  if (ds.ojq !== undefined && OUNLOCK) { const L = jget('miss', []) || [], x = L[Number(ds.ojq)], q = $('#oAjQ'); if (x && q) { q.value = x.t; q.scrollIntoView({ block:'center' }); q.focus(); jtoast('Tulis jawaban Jimon, lalu Simpan jawaban.'); } return; }
  if (ds.ojdel !== undefined && OUNLOCK) { const L = (jget('miss', []) || []).slice(); L.splice(Number(ds.ojdel), 1); jset('miss', L); return renderOrtu(); }
  if (ds.oisl && OUNLOCK) { const [n, st] = ds.oisl.split(':'), I = Object.assign({}, ortu().isl || {}); if (st === 'auto') delete I[n]; else I[n] = { st, d:todayK() }; setOrtu({ isl:I }); return renderOrtu(); }
  if (ds.oajar !== undefined && OUNLOCK) { const q = ($('#oAjQ').value || '').trim(), a = ($('#oAjA').value || '').trim(); if (!q || !a) { jtoast('Isi kedua kolom dulu ya.'); return; }
    setOrtu({ ajar:[{ q, a }].concat(ortu().ajar || []).slice(0, 40) }); jtoast('Jimon sudah belajar jawaban baru'); return renderOrtu(); }
  if (ds.oajdel !== undefined && OUNLOCK) { const A = (ortu().ajar || []).slice(); A.splice(Number(ds.oajdel), 1); setOrtu({ ajar:A }); return renderOrtu(); }
  if (ds.oownt && OUNLOCK) { OWNT = ds.oownt; const v = ($('#oOwnN') || {}).value || ''; renderOrtu(); if ($('#oOwnN')) $('#oOwnN').value = v; return; }
  if (ds.oownadd !== undefined && OUNLOCK) { const n = ($('#oOwnN').value || '').trim(), O = ortu(); if (!n) { jtoast('Tulis nama misinya dulu ya.'); return; }
    if ((O.own || []).length >= 10) { jtoast('Sudah 10 misi keluarga. Hapus satu dulu.'); return; }
    const id = 'own' + Date.now().toString(36); setOrtu({ own:(O.own || []).concat({ id, n, t:OWNT }), missions:O.missions.concat(id) }); jtoast('Misi baru ditambahkan'); return renderOrtu(); }
  if (ds.oowndel && OUNLOCK) { const O = ortu(); setOrtu({ own:(O.own || []).filter(x => x.id !== ds.oowndel), missions:O.missions.filter(m => m !== ds.oowndel) }); return renderOrtu(); }
  if (ds.omode && OUNLOCK) { OUNLOCK = false; return setMode(CUR, ds.omode); }
});
document.addEventListener('change', e => {
  const t = e.target; if (!OUNLOCK) return;
  if (t.dataset.omis) { const O = ortu(); setOrtu({ missions:t.checked ? O.missions.filter(m => m !== t.dataset.omis).concat(t.dataset.omis) : O.missions.filter(m => m !== t.dataset.omis) }); }
  else if (t.dataset.omark) { const O = ortu(); setOrtu({ marks:Object.assign({}, O.marks, { [t.dataset.omark]:t.checked }) }); }
  else if (t.dataset.ochat !== undefined) setOrtu({ chat:t.checked });
  else if (t.dataset.onama !== undefined) setOrtu({ nama:t.checked });
});
addEventListener('hashchange', () => { if (!location.hash.startsWith('#ortu')) OUNLOCK = false; });

document.addEventListener('click', e => { const t = e.target.closest('[data-kacctab]'); if (t && document.body.dataset.view === 'saya') { KACC = Number(t.dataset.kacctab) || 0; renderKamar(); } });

/* jlb77: tab kotak XP anak dan tab Ruang Orang Tua */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-ktop]'); if (t && document.body.dataset.view === 'taman') { KTOP = t.dataset.ktop; if (KTOP === 'tukar') jset('decSeen', Date.now()); renderKidHome(); return; }
  const o = e.target.closest('[data-otab]'); if (o && document.body.dataset.view === 'ortu') { OTAB = o.dataset.otab; renderOrtu(); return; }
  const k = e.target.closest('[data-okid]'); if (k && document.body.dataset.view === 'ortu') { OKID = k.dataset.okid; renderOrtu(); }
});

/* jlb83: Mode Libur, kontrol orang tua. jlb84: semua perubahan masuk draf dulu, baru berlaku setelah Simpan pengaturan */
document.addEventListener('input', e => {   // angka jam tersimpan ke draf saat diketik (koma atau titik)
  if (document.body.dataset.view !== 'ortu' || !OUNLOCK) return;
  const t = e.target.closest('[data-olib="dayj"],[data-olib="weekj"]'); if (!t) return;
  const v = Math.round(Number(String(t.value).replace(',', '.')) * 60); if (!(v > 0)) return;
  libDraft(t.dataset.olib === 'dayj' ? { day:v } : { week:v });
  const b = document.querySelector('[data-olibsave]'); if (b) { b.disabled = false; b.textContent = 'Simpan pengaturan'; }
});
document.addEventListener('click', e => {
  if (document.body.dataset.view !== 'ortu' || !OUNLOCK) return;
  const b = e.target.closest('[data-olibsave]'); if (!b || !OLIB) return;
  const on = Object.assign({}, LIBUR_DEF, liburOf(kid0()) || {}, OLIB).on;
  setLibur(OLIB); OLIB = null; jtoast(on ? '✓ Tersimpan. Mode Libur aktif: peti buka setiap hari' : '✓ Tersimpan. Peti kembali Jumat sampai Minggu'); renderOrtu();
});
/* jlb83: Mode Libur, kontrol orang tua */
document.addEventListener('click', e => {
  if (document.body.dataset.view !== 'ortu' || !OUNLOCK) return;
  const b = e.target.closest('[data-olibd],[data-olibw]'); if (!b) return;
  if (b.dataset.olibd) libDraft({ day:Number(b.dataset.olibd) }); else libDraft({ week:Number(b.dataset.olibw) });
  renderOrtu();
});
document.addEventListener('change', e => {
  if (document.body.dataset.view !== 'ortu' || !OUNLOCK) return;
  const t = e.target.closest('[data-olib]'); if (!t) return;
  const k = t.dataset.olib, t0 = todayK();
  if (k === 'on') { const L = Object.assign({}, LIBUR_DEF, liburOf(kid0()) || {}, OLIB || {}); libDraft({ on:t.checked, from:L.from || t0 }); }
  else if (k === 'from' || k === 'to') libDraft({ [k]:t.value || '' });
  else if (k === 'dayj' || k === 'weekj') { const v = Math.round(Number(String(t.value).replace(',', '.')) * 60); if (v > 0) libDraft(k === 'dayj' ? { day:v } : { week:v }); }
  setTimeout(() => { if (document.body.dataset.view === 'ortu') renderOrtu(); }, 0);   // setelah blur selesai
});
