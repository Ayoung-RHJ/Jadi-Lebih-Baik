/* =========================================================
   JLB adult and teen screens: Taman, Amal, Detail, Saya, Perjalanan,
   Pohon Iman 40 hari, Mujahadah
   ========================================================= */
const HABITS = {
  wudhu_bangun:{ n:'Wudhu saat bangun', p:'ibadah', ic:'wudhu', t:'malam', m:'Bangun langsung segar dan siap beribadah.' },
  tahajud:{ n:'Tahajud', p:'ibadah', ic:'tahajud', t:'malam', m:'Waktu tenang untuk berdoa di sepertiga malam.' },
  witir:{ n:'Witir', p:'ibadah', ic:'witir', fb:'tahajud', t:'malam', m:'Menutup sholat malam dengan rakaat ganjil.' },
  istighfar:{ n:'Istighfar 10 menit', p:'ibadah', ic:'istighfar', fb:'dzikir', t:'malam', m:'Duduk tenang memohon ampun kepada Allah.' },
  tilawah:{ n:'Tilawah 1 halaman', p:'ibadah', ic:'tilawah', t:'subuh', m:'Menjaga hubungan harian dengan Al-Qur\'an, sedikit tapi rutin, bersama terjemahnya.' },
  dzikir:{ n:'Dzikir pagi dan petang', p:'ibadah', ic:'dzikir', t:'subuh', m:'Hati lebih tenang dan hari dimulai dengan mengingat Allah.' },
  tadabbur:{ n:'Tadabbur dan catat 1 pelajaran', p:'ilmu', ic:'tadabbur', fb:'tilawah', t:'subuh', m:'Merenungkan ayat dan menulis satu hal untuk diamalkan hari ini.' },
  waqiah:{ n:'Surat Al-Waqi\'ah', p:'ibadah', ic:'surat_harian', fb:'tilawah', t:'subuh', m:'Menjaga bacaan surat harian.' },
  rapikan:{ n:'Rapikan tempat tidur', p:'akhlak', ic:'rapikan', t:'pagi', m:'Hari dimulai dengan satu hal yang selesai.' },
  latihan:{ n:'Latihan 20 menit', p:'jasad', ic:'latihan', t:'pagi', m:'Badan kuat untuk beribadah dan bekerja. Tercatat juga dari Latihan.' },
  sarapan:{ n:'Sarapan halal dan thayyib', p:'jasad', ic:'sarapan', fb:'minum', t:'pagi', m:'Makanan yang halal dan baik memberi tenaga untuk hari ini.' },
  peluk:{ n:'Peluk keluarga sebelum berangkat', p:'akhlak', ic:'peluk_keluarga', fb:'berbuat_baik', t:'pagi', m:'Pamit dengan hangat, keluarga merasa disayang.' },
  dhuha:{ n:'Sholat Dhuha', p:'ibadah', ic:'dhuha', t:'pagi', m:'Sholat sunnah di pagi hari, mengawali kerja dengan ibadah.' },
  kerja_fokus:{ n:'Kerja fokus (deep work)', p:'ilmu', ic:'kerja_fokus', fb:'belajar', t:'pagi', m:'Menutup gangguan dan mengerjakan amanah dengan sungguh-sungguh.' },
  belajar:{ n:'Belajar keterampilan 30 menit', p:'ilmu', ic:'belajar', t:'pagi', m:'Terus bertumbuh dalam pekerjaan dan hidup.' },
  minum:{ n:'Minum air 8 gelas', p:'jasad', ic:'minum', t:'siang', m:'Tubuh terhidrasi, lebih fokus dan tidak mudah lelah.' },
  qailulah:{ n:'Qailulah 15–20 menit', p:'jasad', ic:'qailulah', fb:'tidur', t:'siang', m:'Tidur siang sebentar, badan dan pikiran pulih.' },
  muamalah:{ n:'Muamalah jujur (cek tugas dan kontrak)', p:'akhlak', ic:'muamalah', fb:'berbuat_baik', t:'siang', m:'Memeriksa pekerjaan dan perjanjian agar adil bagi semua.' },
  sedekah:{ n:'Sedekah', p:'ibadah', ic:'sedekah', t:'siang', m:'Melatih hati untuk berbagi, sekecil apa pun.' },
  baik:{ n:'Tidak berkata kasar', p:'akhlak', ic:'berbuat_baik', t:'siang', m:'Menjaga lisan, menjaga hati orang lain.' },
  jalan:{ n:'Jalan kaki 30 menit', p:'jasad', ic:'jalan', t:'sore', m:'Jantung sehat, pikiran segar.' },
  telepon:{ n:'Telepon orang tua', p:'akhlak', ic:'telepon', t:'sore', m:'Menyambung silaturahmi dan berbakti.' },
  bantu:{ n:'Bantu pekerjaan rumah', p:'akhlak', ic:'bantu_rumah', t:'sore', m:'Meringankan beban keluarga.' },
  tanpa_hp:{ n:'Zona tanpa HP saat Maghrib', p:'akhlak', ic:'tanpa_hp', fb:'telepon', t:'maghrib', m:'HP disimpan, perhatian penuh untuk keluarga.' },
  makan_bersama:{ n:'Makan malam bersama keluarga', p:'akhlak', ic:'makan_bersama', fb:'bantu_rumah', t:'maghrib', m:'Makan bersama dan mendengarkan cerita hari ini.' },
  yasin:{ n:'Surat Yasin', p:'ibadah', ic:'surat_harian', fb:'tilawah', t:'maghrib', m:'Menjaga bacaan surat harian.' },
  cerita_anak:{ n:'Cerita Nabi untuk anak 20 menit', p:'ilmu', ic:'cerita_anak', fb:'baca', t:'isya', m:'Menanamkan teladan para Nabi lewat cerita.' },
  kajian:{ n:'Kajian atau mendengar ceramah', p:'ilmu', ic:'kajian', t:'isya', m:'Menambah ilmu agama secara teratur.' },
  baca:{ n:'Baca buku 10 halaman', p:'ilmu', ic:'baca', t:'isya', m:'Sedikit setiap hari, banyak dalam setahun.' },
  mulk:{ n:'Surat Al-Mulk sebelum tidur', p:'ibadah', ic:'surat_harian', fb:'tilawah', t:'isya', m:'Menjaga bacaan surat harian sebelum tidur.' },
  muhasabah:{ n:'Muhasabah dan memaafkan', p:'ibadah', ic:'muhasabah', fb:'kajian', t:'isya', m:'Menghitung diri hari ini dan memaafkan semua orang.' },
  ngobrol_pasangan:{ n:'Ngobrol dengan pasangan', p:'akhlak', ic:'ngobrol_pasangan', fb:'berbuat_baik', t:'isya', m:'Menjaga suasana rumah dengan saling mendengar.' },
  adab_tidur:{ n:'Adab tidur (wudhu, doa, miring kanan)', p:'ibadah', ic:'tidur', t:'isya', m:'Tidur dalam keadaan suci dan berdoa.' },
  tidur:{ n:'Tidur sebelum jam 22', p:'jasad', ic:'tidur', t:'isya', m:'Bangun Subuh lebih mudah, badan pulih.' },
  puasa:{ n:'Puasa sunnah', p:'ibadah', ic:'puasa', t:'subuh', cal:true, m:'Muncul sendiri di hari puasa sunnah menurut kalender: Senin, Kamis, Ayyamul Bidh, Arafah, Tasu’a, Asyura, dan 6 hari Syawal.' }
};
const SLOT_I = Object.fromEntries(SLOTS.map((x, i) => [x[0], i]));
const bySlot = l => l.slice().sort((a, b) => SLOT_I[HABITS[a].t] - SLOT_I[HABITS[b].t]);
const DEF_HABITS = ['tilawah', 'dzikir', 'latihan', 'minum', 'baca', 'telepon'];
const myHabits = () => bySlot(jget('habits', DEF_HABITS).filter(h => HABITS[h] && !HABITS[h].cal));
const STOPS = [
  ['islam', 'Yaqazah', 'Bangun dari kelalaian hati', 'Duduk hening 10 menit sebelum Subuh, mengingat kembalinya kita kepada Allah', 'QS Saba’ 34:46', 'p_yaqazah', 'Bangun dari lalai, siap jadi lebih baik', 'Bangun untuk Subuh atau sekolah tanpa mengeluh'],
  ['islam', 'Taubah', 'Kembali kepada Allah dan meninggalkan kebiasaan buruk', 'Saat tergelincir, segera istighfar dan tinggalkan satu kebiasaan buruk tertentu', 'QS At-Tahrim 66:8 · Ali ‘Imran 3:135', 'p_taubah', 'Kalau salah, kembali kepada Allah dan minta maaf', 'Ucapkan astaghfirullah saat salah, lalu minta maaf'],
  ['islam', 'Muhasabah', 'Menghitung neraca diri setiap hari', '5 menit sebelum tidur, tinjau amal baik dan buruk hari ini', 'QS Al-Hasyr 59:18', 'p_muhasabah', 'Ingat-ingat hari ini sebelum tidur', 'Ceritakan 1 hal baik dan 1 yang mau diperbaiki'],
  ['islam', 'Istiqamah', 'Teguh menjaga amal, walau sedikit', 'Jaga 1 amal kecil (misalnya 1 halaman Quran) tanpa putus', 'QS Hud 11:112', 'p_istiqamah', 'Terus berbuat baik setiap hari', 'Lakukan 1 kebaikan yang sama setiap hari'],
  ['iman', 'Ikhlas', 'Beramal hanya untuk dilihat Allah', 'Satu amal tersembunyi setiap hari yang tidak diketahui siapa pun', 'QS Al-Bayyinah 98:5', 'p_ikhlas', 'Berbuat baik karena Allah, bukan supaya dipuji', 'Kerjakan satu tugas rumah tanpa disuruh dan tanpa cerita'],
  ['iman', 'Sabar', 'Menahan diri dari keluh kesah', 'Saat marah, tunggu 10 menit dan berlindung kepada Allah sebelum bereaksi', 'QS Az-Zumar 39:10', 'p_sabar', 'Tidak mengeluh, tetap tenang', 'Menunggu giliran dengan sabar tanpa merengek'],
  ['iman', 'Syukur', 'Menyadari setiap nikmat datang dari-Nya', 'Tulis 3 hal yang kamu syukuri setiap pagi', 'QS Ibrahim 14:7', 'p_syukur', 'Semua nikmat datang dari Allah', 'Ucapkan alhamdulillah untuk 3 hal sebelum tidur'],
  ['iman', 'Tawakkal', 'Berusaha terbaik, lalu menyerahkan hasilnya kepada Allah', 'Pilih satu kecemasan, berdoa, lalu serahkan kepada-Nya', 'QS Ath-Thalaq 65:3', 'p_tawakkal', 'Berusaha sebaik mungkin, lalu serahkan kepada Allah', 'Ucapkan bismillah sebelum ujian setelah belajar'],
  ['ihsan', 'Muraqabah', 'Hidup dengan sadar bahwa Allah melihat segalanya', 'Berhenti sejenak sebelum memutuskan: apakah Allah ridha dengan ini?', 'QS Al-‘Alaq 96:14', 'p_muraqabah', 'Allah selalu melihat kita', 'Berkata jujur walau harus mengakui kesalahan'],
  ['ihsan', 'Mahabbah', 'Mendahulukan yang Allah cintai di atas keinginan diri', 'Renungkan satu Asmaul Husna setiap hari', 'QS Al-Baqarah 2:165', 'p_mahabbah', 'Sayang kepada Allah lebih dari apa pun', 'Sebut satu ciptaan Allah yang membuatmu bahagia'],
  ['ihsan', 'Ridha', 'Tenang sepenuhnya dengan ketentuan Allah', 'Saat rencana gagal, ucapkan qaddarallahu wa ma sya’a fa’al tanpa kesal', 'QS Al-Bayyinah 98:8', 'p_ridha', 'Menerima ketentuan Allah dengan senang hati', 'Ucapkan alhamdulillah saat kalah main atau mendengar kata tidak']
];
const STOP_POS = [[190, 640], [213, 600], [257, 497], [197, 443], [137, 401], [162, 359], [213, 325], [184, 270], [195, 230], [165, 195], [195, 160]];
const CHAP = { islam:'Bab Islam', iman:'Bab Iman', ihsan:'Bab Ihsan' };
const STOP_DAYS = 40;
function jalanState(id) {
  const J = id ? pget(id, 'jlb:jalan', {}) : jget('jalan', {}), stop = J.stop || 0, days = pget(id || CUR, 'jlb:day', {});
  const since = J.since || '0000';
  const n = Object.keys(days).filter(k => k >= since && days[k].jp).length;
  return { stop, n, ready:n >= STOP_DAYS && stop < STOPS.length - 1, since };
}
let AYAT = null;
const loadAyat = () => AYAT ? Promise.resolve(AYAT) : fetch('js/jlb_ayat.json?v=' + JLB_VER).then(r => r.json()).then(j => (AYAT = j));
function ayatHTML(k) {
  arabicFont();
  if (!AYAT || !AYAT[k]) return '';
  const a = AYAT[k];
  return `<div class="jcard"><div class="jar" lang="ar">${a.ar.map(esc).join(' ۝ ')}</div><p class="jtr">${a.id.map(x => esc(x.replace(/\d+\)/g, ''))).join(' ')}</p><span class="jsrc">QS ${esc(a.n)} ${a.s}:${a.a}${a.b > a.a ? '–' + a.b : ''} · Terjemah Kemenag</span>${listenBtn(a)}</div>`;
}
const stageOf = n => n >= 6 ? 4 : n >= 4 ? 3 : n >= 2 ? 2 : 1;
function pillarActivity(id, days = 7) {
  const out = { ibadah:0, jasad:0, ilmu:0, akhlak:0 }, all = pget(id || CUR, 'jlb:day', {});
  for (let i = 0; i < days; i++) {
    const d = all[dkey(jAdd(new Date(), -i))]; if (!d) continue;
    const fard = PR.filter(p => d.s && d.s[p] && d.s[p].f).length; if (fard >= 5 || d.h) out.ibadah++;
    const seen = {}; Object.keys(d.a || {}).forEach(h => { const H = HABITS[h]; if (H && !seen[H.p]) { seen[H.p] = 1; if (H.p !== 'ibadah') out[H.p]++; } });
  }
  return out;
}
const isWoman = () => (profOf(CUR).sex || PROF.sex) === 'female';

/* ---------------- jlb64: hero Beranda (jam sholat, tanggal, Ramadhan, kiblat) + halaman Kiblat ---------------- */
const JMONF = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const jDur = m => { const h = Math.floor(m / 60), n = m % 60; return h ? h + ' jam' + (n ? ' ' + n + ' menit' : '') : Math.max(n, 1) + ' menit'; };
const jDot = m => hm(((m % 1440) + 1440) % 1440).replace(':', '.');
const KB_DIR = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'];
const IC_PIN = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>';
const IC_COMPASS = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>';
function nextRamadanDays(now) { for (let i = 1; i < 400; i++) { const h = hijri(jAdd(now, i)); if (h.m === 9 && h.d === 1) return i; } return null; }
function heroState(now) {
  const city = setting('city', 'Jakarta'), P = prayerNow(now), t = P.t, m = now.getHours() * 60 + now.getMinutes();
  let cur, start, end, nxt;
  if (P.cur >= 0) { cur = PR[P.cur]; start = t[cur]; if (P.next) { nxt = P.next; end = t[nxt]; } else { nxt = 'subuh'; end = prayerTimes(jAdd(now, 1), city).subuh + 1440; } }
  else { cur = 'isya'; start = prayerTimes(jAdd(now, -1), city).isya - 1440; nxt = 'subuh'; end = t.subuh; }
  return { cur, nxt, start, end, left:Math.max(end - m, 1), frac:Math.min(1, Math.max(0, (m - start) / Math.max(end - start, 1))) };
}
function heroInner(now) {
  const S = heroState(now), L = jLoc(), hj = hijri(now), sky = skyNow(now);
  const rd = hj.m === 9 ? null : nextRamadanDays(now);
  const pill = hj.m === 9 ? `Hari ke-${hj.d} Ramadhan 🌙` : rd ? `${rd} hari menuju Ramadhan` : '';
  return `<img class="bg" src="${jimg('langit/sky_' + sky + '.webp')}" alt="" fetchpriority="high" decoding="async"><div class="shade"></div>
    <div class="jtop"><img src="${jimg('brand/emblem.webp')}" alt="JLB" width="40" height="40" style="border-radius:50%"><span class="jpill" style="margin-left:auto">${xpTotal()} XP</span></div>
    <h1 class="hg">Assalamu’alaikum, ${esc(PROF.name)}</h1>
    <span class="hd">${dayName(now.getDay())}, ${now.getDate()} ${JMONF[now.getMonth()]} ${now.getFullYear()} · ${hijriTxt(hj)}</span>
    ${pill ? `<span class="hp">${pill}</span>` : ''}
    <div class="hrow"><div class="hnow"><span>Waktu ${PRN[S.cur]} hari ini</span><b>${jDot(S.start)}</b></div>
      <a class="hk" href="#kiblat">${IC_COMPASS}Kiblat ${Math.round(qiblaDeg(L.lat, L.lng))}° ›</a></div>
    <div class="hnext"><span>Menuju ${PRN[S.nxt]} · ${jDur(S.left)} lagi</span><div class="hbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(S.frac * 100)}"><i style="width:${Math.round(S.frac * 100)}%"></i></div></div>
    <div class="hloc"><span class="hl">${IC_PIN}${esc(L.name)}${L.gps ? ' · GPS' : ' (kota pilihan)'}</span>
      ${L.gps ? '<button type="button" class="hgo on" data-geo aria-label="Perbarui lokasi">lokasi aktif ✓</button>' : '<button type="button" class="hgo" data-geo>Aktifkan lokasi</button>'}</div>`;
}
setInterval(() => { const el = $('#heroB'); if (el && !document.hidden && document.body.dataset.view === 'taman') el.innerHTML = heroInner(new Date()); }, 30000);
document.addEventListener('visibilitychange', () => { const el = $('#heroB'); if (el && !document.hidden && document.body.dataset.view === 'taman') el.innerHTML = heroInner(new Date()); });

let KB = null;
function kbStop() { if (!KB) return; removeEventListener(KB.ev, KB.fn, true); KB = null; }
addEventListener('hashchange', kbStop);
function kbTicks() {
  let o = '';
  for (let a = 0; a < 360; a += 5) { const big = a % 30 === 0, mid = a % 15 === 0, len = big ? 14 : mid ? 10 : 6, r = a * Math.PI / 180, s = Math.sin(r), c = Math.cos(r);
    o += `<line x1="${(127 + 125 * s).toFixed(1)}" y1="${(127 - 125 * c).toFixed(1)}" x2="${(127 + (125 - len) * s).toFixed(1)}" y2="${(127 - (125 - len) * c).toFixed(1)}" stroke="${big ? 'var(--jink)' : mid ? 'var(--jmut)' : 'var(--jline)'}" stroke-width="${big ? 2 : 1.2}" stroke-linecap="round"/>`; }
  return `<svg class="kb-t" aria-hidden="true" viewBox="0 0 254 254">${o}</svg>`;
}
function renderKiblat() {
  const L = jLoc(), q = qiblaDeg(L.lat, L.lng), km = Math.round(kmBetween(L.lat, L.lng, KAABA[0], KAABA[1])), dir = KB_DIR[Math.round(q / 45) % 8];
  $('#v-kiblat').innerHTML = `<div class="jw"><div class="jrow" style="padding-top:8px;gap:8px">${back('#taman')}<h1 style="margin:0">Arah Kiblat</h1></div>
  <section class="jcard" style="align-items:center;text-align:center">
    <div class="kb-w"><i class="kb-top" aria-hidden="true"></i><div class="kb" id="kbDial">${kbTicks()}
      <span class="kb-l" style="top:24px;left:50%;transform:translateX(-50%);color:#C0392B">U</span><span class="kb-l" style="bottom:24px;left:50%;transform:translateX(-50%)">S</span><span class="kb-l" style="left:26px;top:50%;transform:translateY(-50%)">B</span><span class="kb-l" style="right:26px;top:50%;transform:translateY(-50%)">T</span>
      <i class="kb-n" style="transform:rotate(${q}deg)"></i><i class="kb-k" style="transform:rotate(${q}deg) translateY(-118px) rotate(${-q}deg)"><u></u></i><i class="kb-c"></i></div></div>
    <b style="font-size:1.35rem">Kiblat ${Math.round(q)}° dari utara</b>
    <span class="jmut">${dir} · ${km.toLocaleString('id-ID')} km ke Ka’bah</span>
    <span class="jmut" id="kbSt" aria-live="polite" style="min-height:1.2em"></span>
    <button type="button" class="jb" data-kbs>Aktifkan kompas</button>
    <span class="jmut">${IC_PIN} ${esc(L.name)} · ${L.gps ? 'lokasi GPS aktif' : 'lokasi bawaan, aktifkan lokasi agar arah tepat'}</span>
    ${L.gps ? '' : '<button type="button" class="jb ghost" data-geo style="min-height:44px">Aktifkan lokasi</button>'}</section>
  <section class="jcard" style="background:#FFF8E1;color:#5C4400"><b>Tips</b><span>Letakkan ponsel mendatar, jauhkan dari logam dan magnet. Jika jarum tidak stabil, gerakkan ponsel membentuk angka 8 untuk kalibrasi.</span></section></div>`;
}
function kbStatus(t) { const el = $('#kbSt'); if (el) el.textContent = t; }
function kbStart() {
  const btn = $('[data-kbs]');
  if (KB) { kbStop(); const d = $('#kbDial'); if (d) d.style.transform = ''; if (btn) btn.textContent = 'Aktifkan kompas'; return kbStatus(''); }
  const go = () => {
    const ev = 'ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation', L = jLoc(), q = qiblaDeg(L.lat, L.lng);
    KB = { ev, h:null, acc:0, on:false, fn:null };
    KB.fn = e => {
      const h = typeof e.webkitCompassHeading === 'number' ? e.webkitCompassHeading : (e.absolute || e.type === 'deviceorientationabsolute') && e.alpha != null ? (360 - e.alpha) % 360 : null;
      if (h == null || !KB) return;
      if (KB.h == null) { KB.h = h; KB.acc = h; } else { const d = ((h - KB.h + 540) % 360) - 180; KB.h = (KB.h + d + 360) % 360; KB.acc += d * 0.3; }
      const dial = $('#kbDial'); if (dial) dial.style.transform = `rotate(${(-KB.acc).toFixed(1)}deg)`;
      const off = Math.abs(((KB.h - q + 540) % 360) - 180), ok = off <= 4;
      if (dial) dial.classList.toggle('ok', ok);
      if (ok && !KB.on && navigator.vibrate) navigator.vibrate(25);
      KB.on = ok; kbStatus(ok ? 'Tepat menghadap kiblat' : 'Putar badan sampai ikon Ka’bah berada di atas');
    };
    addEventListener(ev, KB.fn, true);
    if (btn) btn.textContent = 'Matikan kompas';
    kbStatus('Menunggu sensor…');
    setTimeout(() => { if (KB && KB.h == null) { kbStatus('Sensor kompas tidak terbaca di perangkat ini. Arah tetap bisa dibaca dari sudut.'); } }, 2500);
  };
  const DO = window.DeviceOrientationEvent;
  if (DO && typeof DO.requestPermission === 'function') DO.requestPermission().then(r => r === 'granted' ? go() : kbStatus('Izin sensor ditolak. Arah tetap bisa dibaca dari sudut.')).catch(() => kbStatus('Sensor tidak bisa dibuka.'));
  else go();
}
document.addEventListener('click', e => { if (e.target.closest('[data-kbs]')) kbStart(); });

/* ---------------- Taman ---------------- */
let AMOPEN = null;
function renderTaman() {
  const now = new Date(), tk = todayK(), d = dayOf(tk), P = prayerNow(now), sky = skyNow(now);
  const cur = P.cur < 0 ? 4 : P.cur, rw = setting('rawatib', true);
  const open = AMOPEN === null ? cur : AMOPEN;
  const act = pillarActivity();
  const strip = PR.map((p, i) => {
    const s = (d.s || {})[p] || {}, parts = ['f'].concat(rw ? RAWATIB[p] : []), done = parts.filter(x => s[x]).length;
    const lock = P.cur >= 0 && i > P.cur;
    return `<button data-jam="${i}" class="sk ${s.f ? 'done' : ''} ${lock ? 'lock' : ''}" style="background-image:linear-gradient(0deg,rgba(0,0,0,.62),rgba(0,0,0,0) 72%),url(${jimg('sholat/langit_' + p + '.webp')})" aria-current="${i === open}" ${lock ? 'disabled' : ''} aria-label="${PRN[p]} ${hm(P.t[p])}, ${done} dari ${parts.length}">${PRN[p]}<small>${hm(P.t[p])}</small><small>${d.h ? 'berhalangan' : done + '/' + parts.length}</small></button>`;
  }).join('');
  const op = PR[open], s = (d.s || {})[op] || {};
  const chip = (k, t) => `<button class="jchip" data-amk="${op}:${k}" aria-pressed="${!!s[k]}">${t}</button>`;
  const sheet = d.h ? `<p class="jmut">Hari ini ditandai berhalangan. Tidak dihitung kurang, dan hanya kamu yang melihatnya.</p>`
    : `<div class="jtick">${rw && RAWATIB[op].includes('q') ? chip('q', 'Qabliyah') : ''}${chip('f', 'Fardhu')}${chip('j', 'Berjamaah')}${rw && RAWATIB[op].includes('b') ? chip('b', 'Ba’diyah') : ''}</div>`;
  const hb = myHabits(), J = jalanState(), st = STOPS[J.stop], p40 = jget('40', null);
  const fri = now.getDay() === 5;
  $('#v-taman').innerHTML = `<div class="jw">
  <section id="heroB" class="jhero hb" style="min-height:300px">${heroInner(now)}</section>
  ${petiInbox()}
  ${fastCard(d)}
  ${berandaTop(d, now, hb)}
  <section class="jcard" aria-label="Amaliyah sholat"><div class="jrow sp"><h2>Amaliyah sholat</h2>${isWoman() ? `<button class="jchip" data-jh aria-pressed="${!!d.h}">Berhalangan</button>` : ''}</div>
    <div class="jam" role="group">${strip}</div><div class="jrow sp"><b>${PRN[op]}</b><span class="jmut">${hm(P.t[op])}</span></div>${sheet}</section>
  ${berandaSlider()}
  <section class="jcard" aria-label="Taman"><div class="jrow sp"><h2>Tamanku</h2><span class="jmut">7 hari terakhir</span></div>
    <div style="position:relative;border-radius:18px;overflow:hidden;padding:28px 6px 8px;background:#EAF5D8 url(${jimg('taman/taman_bg.webp')}) center bottom/cover"><div class="jplants">${Object.keys(PILLAR).map(k => { const n = stageOf(act[k]);
      return `<div><img src="${jimg('taman/plant_' + PILLAR[k].plant + '_' + n + '.webp')}" alt="Tanaman ${PILLAR[k].n} tahap ${n}" loading="lazy" decoding="async" width="120" height="180"><span style="background:${PILLAR[k].c}">${PILLAR[k].n}</span></div>`; }).join('')}</div></div></section>
  <section class="jcard" aria-label="Amal hari ini"><div class="jrow sp"><h2>Amal hari ini</h2><a href="#amal" class="jmut">Semua</a></div>
    ${(() => { const sn = slotNow(now), i0 = SLOT_I[sn], rot = hb.slice().sort((a, b) => ((SLOT_I[HABITS[a].t] - i0 + 7) % 7) - ((SLOT_I[HABITS[b].t] - i0 + 7) % 7)).slice(0, 5);
      return `<span class="jmut">Sekarang: <b>${SLOTS[i0][1]}</b></span>` + rot.map(h => habBtn(h, d, HABITS[h].t === sn)).join(''); })()}</section>
  <section class="jsplit" style="display:grid;gap:16px">
    ${p40 && !p40.done ? `<a class="jcard" href="#p40" style="text-decoration:none;color:inherit"><span class="jmut">Pohon Iman</span><h2>Hari ${p40Day(p40)} dari 40</h2><span class="jmut">Siram hari ini</span></a>` : ''}
    ${fri ? `<a class="jcard" href="#keluarga" style="text-decoration:none;color:inherit;flex-direction:row;align-items:center"><img src="${jimg('anak/chest.webp')}" alt="" width="64" height="64"><span><h2>Rekap Keluarga Jumat</h2><span class="jmut">Ketuk untuk membuka</span></span></a>` : ''}
  </section></div>`;
}

/* ---------------- jlb38: Beranda dewasa · Bekal, pintasan, Catatan cepat, jalan pintas belajar ---------------- */
const CAT = () => jget('cat', []);
const BK_IDS = ['d19','d20','d21','d27','d28','d29','d31','d32','d34','d35','d36','d37','d38','d39','d40','d41','d42','d43','d44'];
let BK = { day: '', n: 0 };
function bekalHadith(now) {
  const pool = BK_IDS.map(i => DALIL.find(x => x.id === i)).filter(Boolean), k = dkey(now);
  if (BK.day !== k) BK = { day: k, n: 0 };
  let h = 0; for (const c of k) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[(h + BK.n) % pool.length];
}
document.addEventListener('click', e => { if (e.target.closest('[data-bkmore]')) { BK.n++; renderTaman(); } });
/* jlb78: pengingat Jalur Tafakur di Beranda dewasa (hanya di dalam app). 3 hari tanpa tahap: ajakan lembut; 7 hari: lanjutkan atau hentikan. */
function jlBeranda() {
  const s = jget('jalur', {}) || {}, P = s.p || {};
  if (s.act && P[s.act]) { const p = P[s.act], i = Math.min((p.i || 0) + 1, p.n || 1), days = Math.floor((Date.now() - (p.last || Date.now())) / 864e5);
    const go = `<a class="jlb-btn" href="#tadabbur/jalur-${s.act}/${i}">${days >= 7 ? 'Lanjutkan' : 'Lanjut'}</a>`;
    const h = days >= 7 ? 'Lanjutkan jalur ini?' : (days >= 3 ? 'Tahap ' + i + ' menunggumu' : esc(p.nm || 'Jalur Tafakur'));
    const t = days >= 7 ? 'Progresmu tetap tersimpan. ' + esc(p.nm || '') : (days >= 3 ? '5 menit cukup untuk satu langkah lagi.' : (i >= (p.n || 1) ? 'Tinggal Penutup iman' : 'Tahap ' + i + ' dari ' + (p.n || '?')));
    return `<section class="jlb" aria-label="Jalur Tafakur"><span class="jlb-k">TAFAKUR ALAM · JALUR</span><b>${h}</b><span class="jlb-t">${t}</span><div class="jlb-r">${go}${days >= 7 ? '<button class="jlb-btn ghost" data-jlbstop>Hentikan</button>' : ''}</div></section>`; }
  if (s.fin && Date.now() - s.fin.at < 3 * 864e5) return `<section class="jlb" aria-label="Jalur Tafakur"><span class="jlb-k">TAFAKUR ALAM · JALUR</span><b>Jalur selesai. Alhamdulillah.</b><span class="jlb-t">Mau lanjut ke jalur berikutnya?</span><div class="jlb-r"><a class="jlb-btn" href="#tadabbur/jalur">Lihat jalur</a></div></section>`;
  return '';
}
document.addEventListener('click', e => { if (!e.target.closest('[data-jlbstop]')) return; const s = jget('jalur', {}) || {}; s.act = null; jset('jalur', s); jtoast('Jalur dihentikan. Progresmu tetap tersimpan.'); if (typeof renderTaman === 'function') renderTaman(); });
/* Tadabbur Alam (jlb55, ilustrasi jlb57): blok di bawah Catatan cepat; hitungan dari perangkat ini (tdCount di jlb_core.js) */
function tdBeranda() {
  const n = tdCount(), pct = Math.round(n / TD_N * 100);
  return jlBeranda() + `<a class="tdb" href="#tadabbur" aria-label="Tafakur Alam: ${n} dari ${TD_N} topik sudah kurenungi"><span class="tdb-t"><b>Tafakur Alam</b><span>Renungi ayat lewat alam · ${n} dari ${TD_N} topik</span><i class="tdb-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><u style="width:${pct}%"></u></i></span><span class="tdb-go" aria-hidden="true">›</span></a>`;
}
function berandaTop(d, now, hb) {
  const sn = slotNow(now), rot = hb.filter(h => HABITS[h].t === sn && !((d.a || {})[h])), h0 = rot[0] || hb.find(h => !((d.a || {})[h])), H = h0 ? HABITS[h0] : null;
  const hd = bekalHadith(now), amal = H ? `<a class="bk-a" href="#amal">Catat amal: ${esc(H.n)} ›</a>` : `<span class="jmut">Semua amal hari ini sudah tercatat. Alhamdulillah.</span>`;
  const arab = `<p class="bk-ar" lang="ar" dir="rtl">${hd.ar}</p>`;
  const bekal = `<section class="jcard bk" aria-label="Bekal hari ini"><span class="jmut">Bekal hari ini</span>${hd.ar.length > 110 ? `<details><summary class="jmut">Lihat teks Arab</summary>${arab}</details>` : arab}<p class="bk-id">${esc(hd.idn)}</p><span class="jmut">${esc(hd.src.replace(/ \(sebagian\)/, '').replace(/, shahih/, ''))} · Sahih</span><div class="jrow" style="gap:8px;flex-wrap:wrap;margin-top:4px"><button class="jb ghost" data-bkmore style="min-height:44px">Hadith lain ↻</button>${amal}</div></section>`;
  const tk0 = todayK(), pin = (ic, t, h, bd) => `<a class="pn" href="${h}" style="background-image:linear-gradient(0deg,rgba(0,0,0,.72),rgba(0,0,0,0) 58%),url(${jimg('ikon/' + ic + '.webp')})"><b>${t}</b>${bd ? `<span class="pbd">${bd}</span>` : ''}</a>`;
  const last = CAT().slice(-1)[0];
  const teen = typeof petiTeen === 'function' && petiTeen();
  return bekal + (teen && typeof teenPetiCard === 'function' ? teenPetiCard() : '') + titikCard(d) + `<nav class="pnrow${teen ? '' : ' pn3'}" aria-label="Pintasan cepat">${pin('pn_catatan', 'Catatan', '#catatan', last && last.d === tk0 ? 'BARU' : '')}${pin('pn_kotak', 'Kotak Ilmu', '#kotak')}${pin('pn_amal', 'Amal', '#amal')}${teen ? pin('pn_peti', 'Peti', '#peti') : ''}</nav>
  <section class="jcard" aria-label="Catatan cepat"><div class="jrow sp"><h2>Catatan cepat</h2><a href="#catatan" class="jmut">Semua</a></div>
    <div class="jrow" style="gap:8px;flex-wrap:nowrap"><input id="catIn" class="inp" style="flex:1;min-height:48px" maxlength="400" placeholder="Tulis sesuatu" aria-label="Catatan cepat"><button class="jb" data-catadd style="min-height:48px">Simpan</button><a class="nz-b" href="#mujahadah" aria-label="Catatan terkunci dengan PIN" style="display:flex;align-items:center;justify-content:center;text-decoration:none">${I('lock')}</a></div>
    <span class="jmut">${last ? 'Terakhir: ' + esc(last.t.slice(0, 80)) : 'Belum ada catatan. Catatan yang perlu dirahasiakan bisa dikunci dengan PIN.'}</span></section>` + tdBeranda();
}
function berandaSlider() {
  const it = [['pintu_kisah', 'Kisah', 'Nabi dan Rasul', '#belajar/kn'], ['pintu_jalur', 'Jalur Belajar', 'Langkah demi langkah', '#belajar/jalur'], ['pintu_hafalan', 'Hafalan', 'Juz 30', '#belajar/hafalan']];
  const Jp = jalanState(), dd = dayOf(todayK()), pdot = jBegun() && !dd.jp;
  it.push(['pn_perjalanan', 'Perjalanan', jBegun() ? 'Titik ' + (Jp.stop + 1) + ' · Hari ' + Math.min(Jp.n + (dd.jp ? 0 : 1), STOP_DAYS) + '/' + STOP_DAYS : 'Mulai Titik 1', Jp.stop === 0 ? '#titik' : '#perjalanan', pdot]);
  return `<section aria-label="Jalan pintas belajar"><h2 style="margin:4px 0 8px">Jalan pintas belajar</h2><div class="hs">${it.map(([ic, t, sb, h, dot]) => `<a class="hsc${dot ? ' dot' : ''}" href="${h}" style="background-image:linear-gradient(0deg,rgba(0,0,0,.72),rgba(0,0,0,0) 62%),url(${jimg('ikon/' + ic + '.webp')})"><b>${esc(t)}</b><small>${esc(sb)}</small></a>`).join('')}</div></section>`;
}
function renderCatatan() {
  const L = CAT().slice().reverse();
  $('#v-catatan').innerHTML = `<div class="jw"><div class="jrow sp" style="padding-top:8px">${back('#taman')}<h1>Catatan</h1><a class="jb ghost" href="#mujahadah" style="min-height:44px;display:flex;align-items:center;text-decoration:none">${I('lock')} Terkunci</a></div>
  <section class="jcard"><div class="jrow" style="gap:8px;flex-wrap:nowrap"><input id="catIn" class="inp" style="flex:1;min-height:48px" maxlength="400" placeholder="Tulis catatan" aria-label="Catatan baru"><button class="jb" data-catadd style="min-height:48px">Simpan</button></div>
    <span class="jmut">Catatan biasa tersimpan di perangkat ini. Untuk catatan rahasia, buka Terkunci: dikunci PIN sendiri dan catatan lamamu tetap aman di sana.</span></section>
  ${L.length ? L.map((n, i) => `<section class="jcard"><span class="jmut">${esc(n.d || '')}</span><p style="margin:0">${esc(n.t)}</p>${jbtn('Hapus', 'data-catdel="' + (L.length - 1 - i) + '"', 'ghost')}</section>`).join('') : '<section class="jcard"><span class="jmut">Belum ada catatan.</span></section>'}</div>`;
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-catadd]'), x = e.target.closest('[data-catdel]');
  if (a) { const inp = $('#catIn'), v = (inp && inp.value || '').trim(); if (!v) return; const l = CAT(); l.push({ d: todayK(), t: v }); jset('cat', l); jtoast('Catatan tersimpan'); return document.body.dataset.view === 'catatan' ? renderCatatan() : renderTaman(); }
  if (x) { const l = CAT(); l.splice(Number(x.dataset.catdel), 1); jset('cat', l); renderCatatan(); }
});
function habBtn(h, d, now) {
  const H = HABITS[h], on = !!(d.a || {})[h];
  return `<button class="jhab${now ? ' jnow' : ''}" data-jhab="${h}" aria-pressed="${on}">${jicon(H.ic, '', H.fb)}<span><b>${esc(H.n)}</b><small>${SLOTS[SLOT_I[H.t]][1]} · ${PILLAR[H.p].n}</small></span><span class="ck">${on ? '✓' : ''}</span></button>`;
}

/* ---------------- Amal ---------------- */
let SARAN = false;
/* ---- jlb54: koreksi 7 hari (shalat, amal, hening Titik 1). Isian susulan ditandai d.sl['f:subuh'|'a:<habit>'|'jp'], tanpa pop-up selamat. ---- */
let AMD = 0;
const AM_BACK = 7;
addEventListener('hashchange', () => { if (!location.hash.startsWith('#amal')) AMD = 0; });
const amDate = off => jAdd(new Date(), -off);
function amSusulan(off, key, fn) {
  if (off < 1 || off > AM_BACK) return;
  const k = dkey(amDate(off));
  dayPut(k, fn);
  dayPut(k, d => { d.sl = Object.assign({}, d.sl || {}); const on = key === 'jp' ? !!d.jp : key.startsWith('f:') ? !!((d.s || {})[key.slice(2)] || {}).f : !!(d.a || {})[key.slice(2)]; if (on) d.sl[key] = 1; else delete d.sl[key]; });
  if (typeof celQuiet === 'function') celQuiet();
}
function amDayDone(k) { const d = dayOf(k), f = PR.filter(p => ((d.s || {})[p] || {}).f).length; return d.h ? 5 : f; }
function amStrip() {
  const chips = [0, 1, 2, 3, 4, 5, 6, 7].map(off => { const dd = amDate(off), k = dkey(dd), f = amDayDone(k);
    const mark = off === 0 ? '' : f >= 5 ? '✓' : '◐', cls = off === 0 ? '' : f >= 5 ? ' ok' : ' part';
    return `<button class="jdy${cls}" data-jbd="${off}" aria-pressed="${AMD === off}" aria-label="${off === 0 ? 'Hari ini' : niceDate(dd) + ', ' + f + ' dari 5 shalat tercatat'}"><small>${off === 0 ? 'Hari ini' : dayShort(dd.getDay())}</small><b>${dd.getDate()}</b><span>${mark}</span></button>`; }).join('');
  return `<div class="jdays" role="group" aria-label="Pilih hari. Hari lampau bisa diperbaiki sampai 7 hari ke belakang">${chips}</div>`;
}
function amPast() {
  const off = AMD, dd = amDate(off), k = dkey(dd), d = dayOf(k), sl = d.sl || {}, tag = key => sl[key] ? '<small class="jtag">susulan</small>' : '';
  const pr = PR.map(p => { const on = !!((d.s || {})[p] || {}).f; return `<button class="jhab" data-jbs="${off}:${p}" aria-pressed="${on}"><span><b>${PRN[p]}</b>${tag('f:' + p)}</span><span class="ck">${on ? '✓' : ''}</span></button>`; }).join('');
  const hb = myHabits(), hh = hb.map(h => { const on = !!(d.a || {})[h]; return `<button class="jhab" data-jbh="${off}:${h}" aria-pressed="${on}">${jicon(HABITS[h].ic, '', HABITS[h].fb)}<span><b>${esc(HABITS[h].n)}</b>${tag('a:' + h)}</span><span class="ck">${on ? '✓' : ''}</span></button>`; }).join('');
  const J = jalanState(), tt = !isKidP() && J.stop === 0 && jBegun() ? `<button class="jhab" data-jbp="${off}" aria-pressed="${!!d.jp}"><span><b>Hening 10 menit (Titik 1)</b><small>Catat langsung bila sudah dilakukan</small>${tag('jp')}</span><span class="ck">${d.jp ? '✓' : ''}</span></button>` : '';
  return `<section class="jcard"><div class="jrow sp"><h2>${dayName(dd.getDay())}, ${niceDate(dd)}</h2><span class="jtag" style="font-size:.78rem">Isi susulan</span></div>
    <p class="jmut" style="margin:0">Ada yang terlewat? Catat sekarang. Tidak ada hukuman, ini untuk kejujuran pada diri sendiri. Bisa diperbaiki sampai ${AM_BACK} hari ke belakang.</p>${pr}${tt}</section>
  <section class="jcard"><h2>Amal harian</h2>${hh}</section>
  <button class="jb ghost block" data-jbd="0">Kembali ke hari ini</button>`;
}
function renderAmal() {
  const tk = todayK(), d = dayOf(tk), hb = myHabits();
  if (AMD > 0) { $('#v-amal').innerHTML = `<div class="jw"><div class="jrow sp" style="padding-top:8px"><h1>Amal</h1></div>${amStrip()}${amPast()}</div>`; return; }
  const groups = Object.keys(PILLAR).map(k => [k, hb.filter(h => HABITS[h].p === k)]).filter(g => g[1].length);
  $('#v-amal').innerHTML = `<div class="jw"><div class="jrow sp" style="padding-top:8px"><h1>Amal</h1><span class="jpill">${Object.keys(d.a || {}).length} dari ${hb.length} hari ini</span></div>${amStrip()}
  ${groups.map(([k, l]) => `<section class="jcard"><div class="jrow"><span style="width:12px;height:12px;border-radius:50%;background:${PILLAR[k].c}"></span><h2>${PILLAR[k].n}</h2></div>${l.map(h => `<div class="jrow">${habBtn(h, d)}<a href="#detail/${h}" class="jback" style="background:var(--jsoft)" aria-label="Detail ${esc(HABITS[h].n)}">${I('chev')}</a></div>`).join('')}</section>`).join('')}
  <section class="jcard"><div class="jrow"><span style="font-size:1.4rem">🌱</span><h2>Saran Amal</h2></div><p class="jmut">Pilih kebiasaan baru sesuai kemampuanmu. Setiap amal punya manfaatnya.</p>${jbtn(SARAN ? 'Tutup daftar' : 'Lihat saran amal', 'data-saran', 'ghost block')}
  ${SARAN ? bySlot(Object.keys(HABITS).filter(h => !HABITS[h].cal)).map(h => { const on = hb.includes(h); return `<div class="jhab" style="cursor:default">${jicon(HABITS[h].ic, '', HABITS[h].fb)}<span><b>${esc(HABITS[h].n)}</b><small>${esc(HABITS[h].m)}</small></span>${jbtn(on ? 'Hapus' : 'Tambah', `data-hadd="${h}"`, on ? 'ghost' : 'green')}</div>`; }).join('') : ''}</section>
  <a class="jcard" href="#rekap" style="text-decoration:none;color:inherit"><h2>Lihat rekap</h2><span class="jmut">Pekan, bulan, kuartal, sampai tahun</span></a></div>`;
}

/* ---------------- Detail amal (real calendar with Hijri dates) ---------------- */
let DMON = null;
function renderDetail() {
  const h = HABITS[ROUTE_ARG] ? ROUTE_ARG : myHabits()[0], H = HABITS[h], all = jget('day', {});
  const now = new Date(); if (!DMON) DMON = { y:now.getFullYear(), m:now.getMonth() };
  const first = new Date(DMON.y, DMON.m, 1), days = new Date(DMON.y, DMON.m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
  let cells = ''; for (let i = 0; i < lead; i++) cells += '<span class="x"></span>';
  let cnt = 0;
  for (let i = 1; i <= days; i++) { const dd = new Date(DMON.y, DMON.m, i), k = dkey(dd), on = !!((all[k] || {}).a || {})[h], hj = hijri(dd); if (on) cnt++;
    cells += `<span class="${k === todayK() ? 'now' : on ? 'on' : ''}" title="${niceDate(dd)} · ${hijriTxt(hj)}">${i}<small>${hj.d === 1 ? hj.d + ' ' + HMON[LANG][hj.m - 1].slice(0, 6) : hj.d}</small></span>`; }
  let streak = 0; for (let i = 0; i < 400; i++) { const k = dkey(jAdd(now, -i)); if (((all[k] || {}).a || {})[h]) streak++; else if (i > 0) break; }
  const total = Object.values(all).filter(x => (x.a || {})[h]).length;
  const h1 = hijri(first), h2 = hijri(new Date(DMON.y, DMON.m, days));
  $('#v-detail').innerHTML = `<div class="jw"><section class="jhero" style="min-height:220px"><img class="bg" src="${jimg('langit/sky_' + skyNow() + '.webp')}" alt=""><div class="shade"></div>
    <div class="jtop">${back('#amal')}</div><div class="jrow">${jicon(H.ic)}<h1>${esc(H.n)}</h1></div><span>${PILLAR[H.p].n}</span></section>
  <div class="jgrid3"><div class="jcard"><span class="jmut">Beruntun</span><b style="font-size:1.6rem">${streak}</b></div><div class="jcard"><span class="jmut">Bulan ini</span><b style="font-size:1.6rem">${cnt}</b></div><div class="jcard"><span class="jmut">Total</span><b style="font-size:1.6rem">${total}</b></div></div>
  <section class="jcard"><div class="jrow sp"><button class="jback" style="background:var(--jsoft)" data-dmon="-1" aria-label="Bulan sebelumnya">${I('chev', 'flip')}</button>
    <span style="text-align:center"><b>${MON[LANG][DMON.m]} ${DMON.y}</b><br><span class="jmut">${HMON[LANG][h1.m - 1]}${h1.m !== h2.m ? ' – ' + HMON[LANG][h2.m - 1] : ''} ${h2.y} H</span></span>
    <button class="jback" style="background:var(--jsoft)" data-dmon="1" aria-label="Bulan berikutnya">${I('chev')}</button></div>
    <div class="jcal">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x => `<b>${x}</b>`).join('')}${cells}</div><span class="jmut">Hijau: dikerjakan · Angka kecil: tanggal Hijriah</span></section>
  <section class="jcard"><h2>Manfaat</h2><p>${esc(H.m)}</p></section></div>`;
}

/* ---------------- Saya ---------------- */
function renderSaya() {
  const xp = xpTotal(), L = levelOf(xp), J = jalanState(), d = dayOf(todayK()), st = STOPS[J.stop];
  $('#v-saya').innerHTML = `<div class="jw"><section class="jhero" style="min-height:250px"><img class="bg" src="${jimg('langit/sky_' + skyNow() + '.webp')}" alt=""><div class="shade"></div>
    <div class="jrow"><span style="width:64px;height:64px;border-radius:50%;overflow:hidden;background:#fff;display:inline-block">${avatarFor(profOf(CUR))}</span><span><h1>${esc(PROF.name)}</h1><span>Level ${L.l} · ${xp} XP</span></span></div></section>
  <section class="jcard"><div class="jrow sp"><h2>Perjalanan</h2><span class="jmut">${CHAP[st[0]]}</span></div>
    <div class="jdots" aria-label="Titik ${J.stop + 1} dari 11">${STOPS.map((s, i) => `<i class="${i < J.stop ? 'd' : i === J.stop ? 'n' : ''}" title="${s[1]}"></i>`).join('')}</div>
    <p><b>${st[1]}</b>: ${esc(st[2])}</p>
    ${J.stop === 0 ? `<a class="jhab" href="#titik" style="text-decoration:none;color:inherit"><span><b>Amalan hari ini</b><small>${esc(st[3])}</small></span><span class="ck">${d.jp ? '✓' : '›'}</span></a>` : `<button class="jhab" data-jp aria-pressed="${!!d.jp}"><span><b>Amalan hari ini</b><small>${esc(st[3])}</small></span><span class="ck">${d.jp ? '✓' : ''}</span></button>`}
    <span class="jmut">${J.n} dari ${STOP_DAYS} hari</span>${J.ready ? jbtn('Lanjut ke titik berikutnya', 'data-jnext', 'gold block') : ''}
    <a class="jb ghost block" href="#perjalanan">Buka Perjalanan langit</a></section>
  <div class="jgrid2"><a class="jcard" href="#p40" style="text-decoration:none;color:inherit"><img src="${jimg('taman/pohon_iman_2.webp')}" alt="" height="80" style="height:80px;width:auto;align-self:center"><b>Pohon Iman 40 hari</b></a>
    <a class="jcard" href="#mujahadah" style="text-decoration:none;color:inherit"><span style="font-size:2rem;text-align:center">${I('lock')}</span><b>Mujahadah</b><span class="jmut">Privat, terkunci PIN</span></a></div>
  <section class="jcard"><h2>Pengaturan amaliyah</h2>
    <label class="jrow sp"><span>Tampilkan sholat rawatib</span><input type="checkbox" data-jset="rawatib" ${setting('rawatib', true) ? 'checked' : ''} style="width:24px;height:24px"></label>
    <label class="jrow sp"><span>Kota untuk waktu sholat</span><select data-jset="city" class="inp" style="max-width:170px">${Object.keys(CITIES).sort().map(c => `<option ${c === setting('city', 'Jakarta') ? 'selected' : ''}>${c}</option>`).join('')}</select></label></section>
  ${typeof offCard === 'function' && !ageKid() ? offCard() : ''}
  ${ageKid() ? '<a href="#ortu" class="jmut" style="text-align:center;padding:12px">Untuk Ayah dan Ibu (PIN)</a>' : modeCard()}
  <a class="jcard" href="#me" style="text-decoration:none;color:inherit"><h2>Profil, latihan, sinkron keluarga, PIN</h2><span class="jmut">Pengaturan Jurnal Sehat Kita</span></a>
  <a class="jcard" href="#tentang" style="text-decoration:none;color:inherit"><h2>Tentang dan kontak</h2><span class="jmut">Tentang JLB, hubungi kami, donasi dakwah digital</span></a></div>`;
}

/* ---------------- jlb45: Titik hari ini, Titik 1 (gerbang, hening, hari 1), 40 batu pijakan ---------------- */
const STOP_REN = [
  'Apa satu hal yang tadi membuat hatimu lalai, dan bisa kamu ubah hari ini?',
  'Apa satu kesalahan yang ingin kamu tinggalkan hari ini?',
  'Apa satu amal baik hari ini yang ingin kamu ulangi besok?',
  'Amal kecil apa yang bisa kamu jaga lagi besok tanpa putus?',
  'Satu kebaikan apa hari ini yang hanya kamu dan Allah yang tahu?',
  'Kapan hari ini kamu hampir mengeluh, dan apa yang bisa kamu lakukan lain kali?',
  'Tiga nikmat apa yang paling kamu syukuri hari ini?',
  'Apa satu hal yang perlu kamu serahkan kepada Allah setelah berusaha hari ini?',
  'Sebelum memutuskan sesuatu hari ini, apakah kamu ingat bahwa Allah melihatmu?',
  'Apa satu hal yang membuatmu ingin lebih dekat kepada Allah hari ini?',
  'Apa satu hal yang tidak sesuai rencana hari ini, dan bagaimana kamu menenangkan hatimu?'
];
const STOP_REN_KID = 'Apa satu hal baik yang kamu lakukan hari ini?';
/* tiga penanda (hari 10, 20, 30) per titik: kunci ayat di js/jlb_ayat.json. Usulan, diperiksa ustadz. */
const STOP_MS = [['p_yaqazah', 'k_hira', 'falaq'], ['p_taubah', 'p_zumar', 'kr_7_23_23'], ['p_muhasabah', 'k_zarrah', 'asr'], ['p_istiqamah', 'kr_94_5_6', 'p_40'],
  ['p_ikhlas', 'ikhlas', 'kautsar'], ['p_sabar', 'kr_2_153_153', 'kr_21_83_83'], ['p_syukur', 'kr_14_39_39', 'kr_27_19_19'], ['p_tawakkal', 'kr_3_159_159', 'kr_9_40_40'],
  ['p_muraqabah', 'kr_20_46_46', 'fatihah'], ['p_mahabbah', 'p_ittiba', 'atina'], ['p_ridha', 'kr_33_22_22', 'k_takdir']];
/* hadiah doa per titik (id di js/jlb_doa.json, judul pendek). Usulan, diperiksa ustadz. */
const STOP_DOA = [['hbu6312', 'Doa sebelum tidur dan sesudah bangun'], ['q7_23_23', 'Doa Nabi Adam'], ['q3_147_147', 'Doa memohon ampun dan keteguhan'], ['q3_8_9', 'Doa agar hati tidak berpaling'],
  ['q2_127_128', 'Doa Nabi Ibrahim: terimalah amal kami'], ['q21_83_83', 'Doa Nabi Ayyub'], ['q46_15_15', 'Doa bersyukur'], ['q3_173_173', 'Cukuplah Allah sebagai penolong'],
  ['q2_285_285', 'Kami dengar dan kami taat'], ['q3_53_53', 'Doa bersama orang yang bersaksi'], ['q2_286_286', 'Doa tidak dibebani di luar kemampuan']];
/* ayat rahmat dan ampunan untuk layar "hari tercatat" (daftar 40 ayat menyusul, diperiksa ustadz) */
const RAHMAT = ['p_zumar',  'rh_7_156',  'fatihah',  'rh_6_54',  'rh_15_49',  'rh_15_56',  'rh_12_87',  'rh_21_107',  'kr_9_128_128',  'rh_33_43',  'p_taubah',  'rh_9_104',  'rh_4_110',  'rh_3_135',  'rh_5_39',  'rh_16_119',  'rh_11_90',  'rh_20_82',  'rh_40_3',  'rh_42_25',  'rh_2_186',  'rh_40_60',  'rh_2_152',  'rh_13_28',  'kr_7_23_23',  'kr_21_87_87',  'rh_28_16',  'rh_23_118',  'kr_12_92_92',  'rh_24_22',  'kr_94_5_6',  'rh_2_286',  'rh_4_28',  'rh_93_3',  'rh_41_30',  'rh_29_69',  'rh_3_133',  'rh_57_21',  'rh_71_10',  'rh_3_31'];
const TT_ASK = ['Dari mana aku datang, dan ke mana aku kembali?', 'Apa yang paling sering membuat hatiku lalai?', 'Apa yang ingin Allah lihat dariku hari ini?', 'Nikmat apa yang belum sempat kusyukuri?', 'Satu hal apa yang ingin kuubah mulai hari ini?'];
const TT_WHEN = [['subuh', 'Sebelum Subuh'], ['ba', 'Setelah Subuh'], ['tidur', 'Sebelum tidur']];
const TT_MS = [10, 20, 30, 40];
const jJ = o => jset('jalan', Object.assign({}, jget('jalan', {}), o));
const jBegun = () => { const J = jget('jalan', {}); return !!(J.begun || J.stop > 0 || jalanState().n > 0); };
const jFeel = kid => kid ? ['Mudah', 'Cukup', 'Hampir'] : ['Mudah', 'Cukup', 'Sulit'];
const jWhenName = () => (TT_WHEN.find(w => w[0] === (jget('jalan', {}).when || 'subuh')) || TT_WHEN[0])[1];
function stonesHTML(n, total, cls) {
  let h = '';
  for (let i = 1; i <= total; i++) { const ms = i % 10 === 0, on = i <= n, img = ms ? (i === 40 ? 'batu_hari40' : 'batu_tanda') : on ? 'batu_nyala' : 'batu_polos';
    h += `<span class="tt-s ${on ? 'on' : ''} ${ms ? 'ms' : ''}" style="background-image:url(${jimg('titik/' + img + '.webp')});opacity:${on || ms && n >= i ? 1 : ms ? .6 : .55}">${ms && cls === 'big' ? i : ''}</span>`; }
  return h;
}
const nextMs = n => TT_MS.find(m => m > n);
function titikCard(d) {
  const kid = isKidP(), J = jalanState(), st = STOPS[J.stop], n = J.n;
  if (!jBegun()) return '';
  if (0) return `<section class="jcard tt-c" aria-label="Titik hari ini"><span class="jmut">Perjalanan · Titik 1 dari 11 · ${CHAP.islam}</span><h2>Yaqazah</h2><p class="jmut" style="margin:0">${esc(kid ? STOPS[0][6] : STOPS[0][2])}</p><a class="jb gold block" href="#titik">Mulai Titik 1</a></section>`;
  if (!AYAT) loadAyat().then(() => { if (document.body.dataset.view === 'taman') renderTaman(); });
  const done = !!d.jp, F = jFeel(kid), nm = nextMs(n);
  const ren = kid ? STOP_REN_KID : STOP_REN[J.stop];
  return `<section class="jcard tt-c" aria-label="Titik hari ini"><div class="jrow sp"><span class="jmut">Titik ${J.stop + 1} dari 11 · ${CHAP[st[0]]}</span><a class="jmut" href="#perjalanan">Buka peta ›</a></div>
    <h2>${st[1]}</h2><span class="jmut">Hari ${Math.max(1, Math.min(n + (done ? 0 : 1), STOP_DAYS))} dari ${STOP_DAYS} · penanda di hari 10, 20, 30</span>
    <div class="jbar"><i style="width:${Math.min(100, n / STOP_DAYS * 100)}%"></i></div>
    <div class="jcard" style="background:var(--jsoft)"><b>Amalan hari ini</b><p style="margin:0">${esc(kid ? st[7] : st[3])}.</p></div>
    ${J.stop === 0 && !kid && !done ? `<a class="jb navy block" href="#titik" data-jagain>Mulai hening 10 menit</a>` : ''}
    <details class="tt-ay"><summary class="jmut" style="min-height:44px;display:flex;align-items:center;cursor:pointer">Ayat titik ini · ${esc(st[4])} ▾</summary>${AYAT ? ayatHTML(st[5]) : ''}</details>
    <div><b>Renungan satu pertanyaan</b><p style="margin:4px 0 0">${esc(ren)}</p></div>
    ${J.stop === 0 && !kid ? '' : `<button class="jhab" data-jp aria-pressed="${done}" style="min-height:52px"><span><b>Sudah kulakukan</b></span><span class="ck">${done ? '✓' : ''}</span></button>`}
    ${done && J.stop === 0 && !kid ? `<div style="background:#E3F6EF;border-radius:16px;padding:12px"><b style="color:#0B6B57">Hari ini tercatat ✓. Alhamdulillah.</b></div><a class="jb gold block" href="#titik" data-jagain>Hening lagi</a>` : done ? `<div><p style="margin:0">Tercatat. Alhamdulillah. Bagaimana rasanya hari ini?</p><div class="jtick" style="margin-top:6px">${F.map((f, i) => `<button class="jchip" data-jf="${i}" aria-pressed="${d.jf === i}" style="min-height:48px">${f}</button>`).join('')}</div>
      <a class="jmut" href="#catatan" style="display:inline-block;margin-top:8px">Tulis satu kalimat di Catatan ›</a><span class="jmut" style="display:block">Pilihan rasa tersimpan di perangkat dan dipakai untuk rekap, bukan untuk dinilai.</span></div>` : ''}</section>`;
}

/* ---- Titik 1: gerbang, hening 10 menit, hari tercatat ---- */
let JT = { step: null, end: 0, left: 600000, run: false, tm: null };
const ttFmt = ms => { const s = Math.ceil(ms / 1000); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
/* Suara Hening: dibuat langsung di HP (tanpa file audio). Dengung 136 Hz + kuin, ayunan napas 6x/menit,
   denyut alfa 10 Hz yang halus, lonceng 3 detik di awal dan di akhir. */
let HS = null;
const hsOnPref = () => jget('hsuara', true) !== false;
function hsGraph(c, dest) {
  const master = c.createGain(); master.gain.value = 0; master.connect(dest || c.destination);
  const iso = c.createGain(), sw = c.createGain(); iso.gain.value = 1; sw.gain.value = 0.8; sw.connect(iso); iso.connect(master);
  [[136.1, .5], [136.3, .3], [204.15, .22], [204, .12], [68.05, .25], [272.2, .06]].forEach(([f, a]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.value = a * 0.22; o.connect(g); g.connect(sw); o.start(); });
  [[0.1, 0.2, sw], [10, 0.212, iso]].forEach(([f, d, t]) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.value = d; o.connect(g); g.connect(t.gain); o.start(); });
  return master;
}
function hsBellAt(c, at, dest) {
  const out = c.createGain(); out.gain.setValueAtTime(1, at); out.gain.setValueAtTime(1, at + 2.5); out.gain.linearRampToValueAtTime(0, at + 3); out.connect(dest || c.destination);
  [[1, 1, .5], [2, .45, .35], [2.76, .28, .25], [4.07, .14, .18], [5.4, .08, .12]].forEach(([r, a, tau]) => {
    const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 392 * r;
    g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(a * 0.15, at + 0.008); g.gain.setTargetAtTime(0.0001, at + 0.008, tau);
    o.connect(g); g.connect(out); o.start(at); o.stop(at + 3.05);
  });
}
function hsEnsure() {
  if (HS) return HS;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  try { const c = new AC(); HS = { c, master: hsGraph(c) }; } catch (e) { HS = null; }
  return HS;
}
function hsRamp(v, sec) { if (!HS) return; const g = HS.master.gain, t = HS.c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + sec); }
function hsStart(bell) { if (!hsOnPref()) return; const h = hsEnsure(); if (!h) return; try { h.c.resume(); if (bell) hsBellAt(h.c, h.c.currentTime + 0.05); hsRamp(1, 5); } catch (e) {} }
function hsStop(sec) { if (!HS) return; try { hsRamp(0, sec == null ? 1.5 : sec); } catch (e) {} }
function hsEndBell() { if (!hsOnPref()) return; const h = hsEnsure(); if (!h) return; try { h.c.resume(); hsBellAt(h.c, h.c.currentTime + 0.05); } catch (e) {} }
function renderTitikEntry() { clearInterval(JT.tm); hsStop(0.3); JT = { step: null, end: 0, left: 600000, run: false, tm: null }; renderTitik(); }
function renderTitik() {
  const el = $('#v-titik'), kid = isKidP(), d = dayOf(todayK()), J0 = jget('jalan', {});
  if (!AYAT) loadAyat().then(() => { if (document.body.dataset.view === 'titik') { const keep = JT.run; if (!keep) renderTitik(); } });
  const step = JT.step || (jBegun() && d.jp ? 'done' : 'gate');
  JT.step = step;
  if (step === 'gate') {
    const when = J0.when || 'subuh', rem = J0.rem !== false;
    el.innerHTML = `<div class="jw" style="padding:0"><section class="tt-hero" style="background-image:linear-gradient(180deg,rgba(15,29,61,.5),rgba(15,29,61,0) 50%),url(${jimg('titik/hero_yaqazah.webp')})">
        <div class="jrow" style="gap:8px">${back('#taman')}<a href="#perjalanan" style="font-weight:800;font-size:.8rem;color:#DDE6FF;text-decoration:none">Perjalanan · Peta langit ›</a></div>
        <div style="margin-top:22px"><span class="tt-k">Titik 1 dari 11 · ${CHAP.islam}</span><h1 style="margin:2px 0">Yaqazah</h1><p style="margin:0">${esc(kid ? STOPS[0][6] : STOPS[0][2])}.</p><span class="jmut" style="color:#FFF1C8">Titik pertama. Semua perjalanan dimulai dari sini.</span></div></section>
      <div style="padding:14px 16px 24px;display:flex;flex-direction:column;gap:12px">
      <section class="jcard"><span class="jmut" style="color:#8A5D00;font-weight:800">Yang kamu lakukan, setiap hari</span>
        <h2 style="font-size:1.15rem;line-height:1.3">${kid ? esc(STOPS[0][7]) + '.' : 'Duduk hening 10 menit, mengingat kembalinya kita kepada Allah.'}</h2>
        ${kid ? '' : '<p class="jmut" style="margin:0">Tanpa HP, tanpa membaca. Cukup duduk, bernapas pelan, dan bertanya: dari mana aku datang, ke mana aku kembali.</p>'}
        ${!kid && jBegun() ? `<button class="jb gold block" data-jbegin style="min-height:56px">${d.jp ? 'Hening lagi' : 'Mulai hening 10 menit'}</button>` : ''}</section>
      <section aria-label="Dalil"><span class="jmut" style="font-weight:800">Dalil · QS Saba’ 34:46</span>${AYAT ? ayatHTML('p_yaqazah') : '<div class="jload" aria-busy="true"><span></span></div>'}</section>
      ${kid ? '' : `<section class="jcard"><h2>Kapan waktu heningmu?</h2><div class="jtick">${TT_WHEN.map(w => `<button class="jchip" data-jwhen="${w[0]}" aria-pressed="${when === w[0]}" style="min-height:44px">${w[1]}</button>`).join('')}</div>
        <span class="jmut">Boleh diganti kapan saja.</span>
        <label class="jrow sp" style="background:var(--jsoft);border-radius:16px;padding:10px 12px"><span><b>Ingatkan aku di Beranda</b><br><span class="jmut">Kartu Beranda mengingatkan sesuai waktu pilihanmu.</span></span><input type="checkbox" data-jrem ${rem ? 'checked' : ''} style="width:24px;height:24px"></label></section>`}
      <section class="jcard"><h2>Selama 40 hari</h2>
        <div class="jrow" style="gap:10px;align-items:flex-start;flex-wrap:nowrap"><b class="tt-n" style="background:#E3F6EF;color:#0B6B57">1</b><span>${kid ? 'Tiap hari lakukan amalannya, lalu satu ketukan rasanya: Mudah, Cukup, atau Hampir.' : 'Tiap hari hening 10 menit, lalu satu ketukan rasanya: Mudah, Cukup, atau Sulit.'}</span></div>
        <div class="jrow" style="gap:10px;align-items:flex-start;flex-wrap:nowrap"><b class="tt-n" style="background:#FFF1D2;color:#8A5D00">2</b><span>Di hari 10, 20, 30, dan 40 terbuka satu penanda: kutipan, lalu 3 renungan di hari terakhir.</span></div>
        <div class="jrow" style="gap:10px;align-items:flex-start;flex-wrap:nowrap"><b class="tt-n" style="background:#E3EAFB;color:#16337F">3</b><span>Di akhir, satu doa terbuka di Kotak Ilmu dan titik berikutnya menanti.</span></div>
        <span class="jmut">Terlewat sehari? Batu yang sudah dilalui tidak hilang. Lanjut saja besok.</span></section>
      ${!jBegun() || kid ? `<button class="jb gold block" data-jbegin style="min-height:56px">${jBegun() ? 'Catat hari ini' : 'Mulai Titik 1'}</button>` : ''}</div></div>`;
    return;
  }
  if (step === 'hening') {
    const left = JT.left, pct = (1 - left / 600000) * 360;
    el.innerHTML = `<div class="tt-dark" style="background-image:linear-gradient(180deg,rgba(11,21,48,.6),rgba(11,21,48,.88)),url(${jimg('titik/hero_yaqazah.webp')})"><div class="jrow" style="gap:8px">${back('#taman')}<span><span class="tt-k" style="color:#9FD8C6">Titik 1 · Yaqazah · Hari ${jalanState().n + 1}</span><br><b style="font-size:1.1rem">Hening 10 menit</b></span></div>
      <div class="tt-ring" id="ttRing" style="background:conic-gradient(#F2B705 ${pct}deg,rgba(255,255,255,.16) 0)"><div class="tt-in"><img src="${jimg('titik/lentera_nyala.webp')}" alt="" width="34" height="32"><b id="ttTime">${ttFmt(left)}</b><span id="ttSt">${JT.run ? 'Sedang hening' : left < 600000 ? 'Dijeda' : 'Siap dimulai'}</span></div></div>
      <p class="tt-q" id="ttQ" aria-live="polite">Tarik napas pelan.<br>${TT_ASK[0]}</p><div id="ttAy" class="jmut" style="text-align:center;color:#DDE6FF;min-height:36px"></div>
      <div class="jrow" style="gap:8px"><button class="jb gold" data-jstart style="flex:1;min-height:56px">${JT.run ? 'Jeda' : left < 600000 ? 'Lanjut' : 'Mulai hening'}</button></div>
      <div class="jrow" style="justify-content:center"><button class="tt-snd" data-jsnd aria-pressed="${hsOnPref()}">Suara ${hsOnPref() ? 'nyala' : 'mati'}</button></div>
      <section class="tt-hint"><b>Selama hening</b><span>Layar tetap redup. Ada dengung lembut dengan lonceng singkat di awal dan akhir, bisa dimatikan. Pertanyaan berganti pelan. Di menit terakhir, ayat titik ini muncul sebentar.</span></section>
      <a class="tt-skip" href="#titik" data-jskip>Sudah hening tanpa pengatur waktu? Catat langsung ›</a>
      <span class="jmut" style="color:#9FB0D8;text-align:center">Hitungan memakai jam HP, jadi tetap benar walau layar terkunci. Getar singkat menandai selesai.</span></div>`;
    if (JT.run) { clearInterval(JT.tm); JT.tm = setInterval(ttTick, 500); }
    return;
  }
  /* step === 'done' */
  const J = jalanState(), n = Math.max(1, J.n), F = jFeel(kid), nm = nextMs(n), ry = RAHMAT[(n - 1) % RAHMAT.length];
  el.innerHTML = `<div class="jw"><div class="jrow" style="padding-top:8px">${back('#taman')}</div>
    <section class="tt-win"><img class="lamp" src="${jimg('titik/' + (n === 1 ? 'batu_nyala' : 'batu_tanda') + '.webp')}" alt="" width="120" height="91"><h1 style="margin:0">${n === 1 ? 'Batu pertama menyala' : 'Hari ' + n + ' tercatat'}</h1>
      <span>Hari ${n} dari 40 tercatat. Alhamdulillah${n === 1 ? ', kamu sudah mulai bangun' : ''}.</span><div class="tt-row">${stonesHTML(n, 10)}</div><span style="font-size:.8rem">${nm ? 'Penanda berikutnya di hari ke-' + nm + ', ' + (nm - n) + ' hari lagi.' : 'Semua penanda sudah terbuka.'}</span></section>
    <section class="jcard" style="background:#E3F6EF"><span class="jmut" style="color:#0B6B57;font-weight:800">Allah Maha Penyayang dan Maha Pengampun</span>${AYAT ? ayatHTML(ry) : ''}<span class="jmut">Hari ke-${n} memakai ayat ini. Hari berikutnya berganti ayat lain bertema rahmat dan ampunan Allah.</span></section>
    <section class="jcard"><h2>Bagaimana rasanya tadi?</h2>${d.jf !== undefined && d.jf !== null ? `<div class="jtick"><span class="jchip" aria-pressed="true" style="min-height:52px;display:inline-flex;align-items:center">${F[d.jf]}</span></div><span class="jmut">Jawaban hari ini sudah terkunci.</span>` : `<div class="jtick">${F.map((f, i) => `<button class="jchip" data-jf="${i}" aria-pressed="false" style="min-height:52px">${f}</button>`).join('')}</div>`}
      <span class="jmut">${n === 1 ? 'Hari pertama sering terasa canggung. Itu wajar, dan tidak dinilai.' : 'Pilihan rasa dipakai untuk rekap, bukan untuk dinilai.'}</span></section>
    <section class="jcard"><h2>Pesan untuk dirimu</h2>${jget('jalan', {}).niat ? `<p style="margin:0">“${esc(jget('jalan', {}).niat)}”</p><span class="jmut">Pesan sudah tersimpan dan terkunci.</span>` : `<span class="jmut">Apa yang membuatmu ingin menjadi lebih baik? Tulis agar kamu ingat di hari yang berat.</span>
      <textarea id="ttNiat" class="inp" rows="3" maxlength="400" placeholder="Aku ingin menjadi lebih baik karena…"></textarea>
      <button class="jb ghost" data-jniat style="min-height:48px">Simpan pesan</button>`}<span class="jmut">Boleh dilewati. Pesan tersimpan di Catatan dan dibacakan lagi di hari yang sulit, juga di hari ke-10, 20, 30, dan 40.</span></section>
    <section class="jcard" style="background:#FFF1D2"><b>Besok</b><span>Kartu "Titik hari ini" di Beranda mengingatkanmu pada waktu heningmu, ${esc(jWhenName().toLowerCase())}.</span></section>
    ${kid ? '' : '<button class="jb navy block" data-jbegin style="min-height:52px">Hening lagi</button><a class="jb ghost block" href="#titik" data-jgate>Lihat gerbang Titik 1</a>'}<a class="jb gold block" href="#taman" style="min-height:56px">Kembali ke Beranda</a></div>`;
}
function ttTick() {
  const t = $('#ttTime'); if (!t) { clearInterval(JT.tm); JT.run = false; hsStop(0.5); return; }
  if (!JT.run) return;
  const left = Math.max(0, JT.end - Date.now()); JT.left = left; t.textContent = ttFmt(left);
  const ring = $('#ttRing'); if (ring) ring.style.background = `conic-gradient(#F2B705 ${(1 - left / 600000) * 360}deg,rgba(255,255,255,.16) 0)`;
  const q = $('#ttQ'); if (q) q.innerHTML = 'Tarik napas pelan.<br>' + esc(TT_ASK[Math.min(TT_ASK.length - 1, Math.floor((600000 - left) / 120000))]);
  const ay = $('#ttAy'); if (ay && left <= 60000 && AYAT && AYAT.p_yaqazah) ay.textContent = AYAT.p_yaqazah.id.map(x => x.replace(/\d+\)/g, '')).join(' ').slice(0, 220);
  if (left <= 5000 && !JT.fade) { JT.fade = 1; hsStop(Math.max(0.5, left / 1000 - 0.3)); }
  if (left <= 0) ttFinish();
}
function ttFinish() { clearInterval(JT.tm); JT.run = false; JT.fade = 0; hsEndBell(); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} ttMark(); }
function ttMark() { dayPut(todayK(), d => { d.jp = 1; }); jJ({ begun: true }); JT.step = 'done'; jtoast('Tercatat. Alhamdulillah.'); renderTitik(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && JT.run) ttTick(); });

/* ---- 40 batu pijakan di halaman Perjalanan ---- */
const ttQs = (st, kid) => kid ? ['Apa yang paling sulit buatmu?', 'Apa yang sudah jadi lebih baik?', 'Apa yang mau kamu lanjutkan?'] : [`Kapan kamu paling sulit menjalani ${st[1]}?`, 'Satu kebiasaan buruk apa yang berkurang?', 'Satu kebiasaan baik apa yang ingin kamu bawa ke titik berikutnya?'];
function titikSection(J, kid) {
  if (!jBegun()) return '';
  const st = STOPS[J.stop], n = Math.min(J.n, STOP_DAYS), jj = jget('jalan', {}), doa = STOP_DOA[J.stop], got = (jj.doa || []).includes(doa[0]);
  const ms = TT_MS.slice(0, 3).map((m, i) => n >= m ? `<section class="jcard" style="background:var(--jsoft)"><span class="jmut" style="font-weight:800">Penanda hari ke-${m} · sudah dilewati</span>${AYAT ? ayatHTML(STOP_MS[J.stop][i]) : ''}${jj.niat ? `<p style="margin:0"><b>Pesanmu untuk dirimu</b><br>“${esc(jj.niat)}”</p>` : ''}</section>` : '').join('');
  const lockd = TT_MS.slice(0, 3).filter(m => n < m);
  const q = ttQs(st, kid);
  const open40 = n >= STOP_DAYS, saved = (jj.ren || []).includes(J.stop);
  return `<section class="jcard tt-c"><span class="jmut">Titik ${J.stop + 1} dari 11 · ${CHAP[st[0]]}</span><h2>${st[1]}</h2></section>
  <section class="jcard" aria-label="40 batu pijakan" style="background:#1A2B55;color:#fff"><div class="jrow sp"><b style="font-size:1rem">40 batu pijakan</b><span style="font-size:.78rem;color:#C9D3EA">Hari ${n} · ${STOP_DAYS - n} lagi</span></div>
    <div class="tt-st">${stonesHTML(n, STOP_DAYS, 'big')}</div>
    <span style="font-size:.78rem;color:#C9D3EA">Batu menyala: dilakukan · batu berbintang atau terang: penanda (10, 20, 30, 40) · batu gelap: belum. Hari yang terlewat tidak menghapus batu yang sudah dilalui. Batu hanya menunggu diisi.</span></section>
  ${ms}${lockd.length ? `<section class="jcard"><span class="jmut">Penanda hari ke-${lockd.join(', ')} terkunci sampai harinya tiba.</span></section>` : ''}
  <section class="jcard"><h2>Hari ke-40 · 3 renungan</h2><span class="jmut">Bukan ujian nilai. Tiga pertanyaan singkat tentang apa yang berubah di dirimu. Jawabannya tersimpan di Catatan, dan tidak ada jawaban yang salah.</span>
    ${q.map((x, i) => `<label for="jr${i}"><b>${i + 1}. ${esc(x)}</b></label>${open40 && !saved ? `<textarea id="jr${i}" class="inp" rows="2" maxlength="300"></textarea>` : ''}`).join('')}
    ${open40 && !saved ? jbtn('Simpan jawaban', 'data-jren', 'ghost') : saved ? '<span class="jmut">Jawabanmu sudah tersimpan di Catatan.</span>' : '<span class="jmut">Terbuka di hari ke-40.</span>'}</section>
  <section class="jcard" style="background:#FFF4D6"><span class="jmut" style="font-weight:800">Hadiah saat titik selesai</span><h2>Satu doa terbuka di Kotak Ilmu</h2>
    <p style="margin:0">${got ? esc(doa[1]) + ' sudah terbuka.' : 'Doa yang cocok dengan titik ini, dan terbuka saat kamu menyelesaikan 40 hari.'}</p>${got ? '<a class="jb ghost" href="#kotak">Buka Kotak Ilmu</a>' : ''}</section>
  ${J.ready ? jbtn('Lanjut ke titik berikutnya', 'data-jnext', 'gold block') : ''}`;
}

/* ---------------- Perjalanan langit ---------------- */
let JOPEN = null, JKID = null, JPT = 'peta';
function renderPerjalanan() {
  const J = jalanState(), kid = JKID === null ? isKidP() : JKID, H = 1397 / 780 * 100;
  if (!AYAT) loadAyat().then(() => { if (document.body.dataset.view === 'perjalanan') renderPerjalanan(); });
  const stops = STOPS.map((s, i) => { const done = i < J.stop, now = i === J.stop, [x, y] = STOP_POS[i];
    return `<button class="jstop ${done ? 'done' : now ? 'now' : 'lock'}" data-jstop="${i}" style="left:${x / 390 * 100}%;top:${y / 698 * 100}%;flex-direction:${i % 2 ? 'row-reverse' : 'row'}" aria-label="${s[1]}${done ? ', sudah ditempuh' : now ? ', sedang ditempuh' : ', terkunci'}"><i>${done ? '✓' : now ? '★' : ''}</i><span>${s[1]}</span></button>`; }).join('');
  const o = JOPEN === null ? null : STOPS[JOPEN];
  const dd = dayOf(todayK());
  const tabs = `<div class="jsub" role="tablist" aria-label="Perjalanan" style="margin:8px 0">${[['peta', 'Peta langit'], ['batu', 'Batu pijakan']].map(([k, n]) => `<button role="tab" class="jtab" data-jptab="${k}" aria-selected="${JPT === k}">${n}</button>`).join('')}</div>`;
  const batu = `<a class="jb gold block" href="#titik" style="min-height:52px">${J.stop === 0 && dd.jp ? 'Lihat hari tercatat' : 'Buka Titik hari ini'}</a>${titikSection(J, kid)}`;
  $('#v-perjalanan').innerHTML = `<div class="jw">${tabs}${JPT === 'batu' ? batu : `<section class="jsky" style="aspect-ratio:780/1397"><img class="bg" src="${jimg('langit/perjalanan_langit.webp')}" alt="Langit perjalanan dari bawah ke atas" decoding="async"><div class="band"></div>
    <div style="position:absolute;top:10px;left:12px;right:12px;display:flex;gap:8px;align-items:center">${back('#saya')}<div class="jsub" style="margin:0 0 0 auto">${['Dewasa', 'Anak'].map((n, i) => `<a href="#perjalanan" data-jkid="${i}" ${!!i === kid ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</div></div>
    ${stops}</section>
  <section class="jcard"><span class="jmut">Perjalanan mendekat kepada Allah lewat yang wajib, lalu yang sunnah. Bab yang dilalui, bukan peringkat yang dicapai.</span><span class="jsrc">QS Ali ‘Imran 3:31</span></section>
  <section class="jcard"><span class="jmut">Bekal yang terus dibawa</span><p>${J.stop ? STOPS.slice(0, J.stop).map(s => s[1]).join(' · ') : 'Mulai dari Yaqazah'}</p></section>`}</div>
  ${o ? `<div class="jsheet" data-jclose><div role="dialog" aria-modal="true" aria-label="${o[1]}"><div class="jrow sp"><span class="jmut">${CHAP[o[0]]} · Titik ${JOPEN + 1}</span>${jbtn('Tutup', 'data-jclose', 'ghost')}</div>
    <h2>${o[1]}</h2><p>${esc(kid ? o[6] : o[2])}</p>${JOPEN > J.stop ? `<p class="jmut">Terbuka setelah ${STOPS[JOPEN - 1][1]}.</p>` : `<div class="jcard" style="background:var(--jsoft)"><b>Amalan</b><p>${esc(kid ? o[7] : o[3])}</p></div>${JOPEN === 0 ? '<a class="jb gold block" href="#titik">Buka Titik 1</a>' : ''}`}
    ${ayatHTML(o[5])}</div></div>` : ''}`;
}

/* ---------------- Pohon Iman 40 hari ---------------- */
function p40Day(P) { return Math.min(40, Math.floor((kOf(todayK()) - kOf(P.start)) / 864e5) + 1); }
function p40Full(P) {   // days where every chosen habit was done (or excused, or shielded)
  const all = jget('day', {}); let n = 0; const out = {};
  for (let i = 0; i < 40; i++) { const k = dkey(jAdd(kOf(P.start), i)); if (k > todayK()) break; const d = all[k] || {};
    const full = P.items.every(h => (d.a || {})[h]); out[k] = full ? 'on' : d.h ? 'h' : (P.shield || {})[k] ? 's' : k === todayK() ? 'now' : 'miss'; if (full || out[k] === 's' || out[k] === 'h') n++; }
  return { n, out };
}
let P40SEL = null;
function render40() {
  const P = jget('40', null), el = $('#v-p40');
  if (!AYAT) loadAyat().then(() => { if (document.body.dataset.view === 'p40') render40(); });
  if (!P || P.done) {
    const sel = P40SEL || ['tilawah', 'latihan', 'telepon'];
    el.innerHTML = `<div class="jw"><section class="jhero" style="background:#0F1D3D;min-height:280px;align-items:center;text-align:center"><img class="bg" src="${jimg('anak/pattern.webp')}" alt="" style="opacity:.18"><div class="jtop">${back('#saya')}</div>
      <img src="${jimg('taman/pohon_iman_1.webp')}" alt="Benih pohon iman" height="110" style="height:110px;width:auto"><h1>40 hari, satu niat</h1><p style="opacity:.85">Tanam 3 sampai 5 amal. Rawat setiap hari sampai akarnya kuat dan berbuah.</p></section>
      ${ayatHTML('p_pohon')}
      <section class="jcard"><label for="niat40"><b>Niatku</b></label><textarea id="niat40" class="inp" rows="3" placeholder="Aku ingin lebih dekat dengan Allah dan lebih sabar di rumah.">${esc((P && P.niat) || '')}</textarea><span class="jmut">Muncul lagi di hari ke-40.</span></section>
      <section class="jcard"><div class="jrow sp"><h2>Pilih amal</h2><span class="jpill">${sel.length} dipilih · 3–5</span></div>
        <div class="jgrid2">${bySlot(Object.keys(HABITS).filter(h => !HABITS[h].cal)).map(h => `<button class="jhab" data-p40sel="${h}" aria-pressed="${sel.includes(h)}" style="flex-direction:column;align-items:flex-start">${jicon(HABITS[h].ic)}<b style="font-size:.85rem">${esc(HABITS[h].n)}</b></button>`).join('')}</div></section>
      <section class="jcard" style="background:var(--jsoft)"><span>• Satu hari dihitung jika semua amal pilihan selesai.</span><span>• 1 perisai per pekan untuk hari yang terlewat.</span><span>• Terlewat tanpa perisai? Lanjut, tidak mulai dari nol.</span></section>
      ${jbtn('Bismillah, tanam sekarang', 'data-p40go', 'navy block')}</div>`;
    return;
  }
  const day = p40Day(P), F = p40Full(P), stage = F.n >= 40 ? 4 : F.n >= 20 ? 3 : F.n >= 10 ? 2 : 1, d = dayOf(todayK());
  if (F.n >= 40 && !P.done) { P.done = todayK(); jset('40', P); }
  let cells = ''; for (let i = 0; i < 40; i++) { const k = dkey(jAdd(kOf(P.start), i)), dd = kOf(k), st = F.out[k] || '';
    cells += `<span class="${st === 'on' ? 'on' : st === 's' || st === 'h' ? 'part' : st === 'now' ? 'now' : ''}" title="Hari ${i + 1} · ${niceDate(dd)} · ${hijriTxt(hijri(dd))}">${dd.getDate()}<small>${hijri(dd).d}</small></span>`; }
  const wk = weekKey(), shieldUsed = Object.keys(P.shield || {}).some(k => weekKey(kOf(k)) === wk);
  const missYest = F.out[dkey(jAdd(new Date(), -1))] === 'miss';
  el.innerHTML = `<div class="jw"><section class="jhero lite" style="min-height:360px;justify-content:flex-end"><img class="bg" src="${jimg('taman/pohon_iman_bg.webp')}" alt="" style="object-position:50% 100%">
    <div class="jtop">${back('#saya')}<b style="margin:auto">Pohon Iman · 40 Hari</b></div>
    <img src="${jimg('taman/pohon_iman_' + stage + '.webp')}" alt="Pohon iman tahap ${stage} dari 4" style="position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);height:300px;width:auto">
    <div style="position:relative"><b style="font-size:1.8rem">Hari ${day}</b> <span>dari 40 · ${F.n} hari penuh</span></div></section>
    ${P.done ? `<section class="jcard" style="background:#0F1D3D;color:#fff"><h2>MasyaAllah, pohonmu berbuah!</h2><p>Niatmu: “${esc(P.niat || '')}”</p>${jbtn('Mulai 40 hari baru', 'data-p40new', 'gold')}</section>` : ''}
    <section class="jcard"><div class="jrow sp"><h2>Siram hari ini</h2><span class="jpill">${P.items.filter(h => (d.a || {})[h]).length} dari ${P.items.length}</span></div>${P.items.map(h => habBtn(h, d)).join('')}</section>
    ${missYest && !shieldUsed ? `<section class="jcard" style="background:#FFF4D6"><b>Kemarin terlewat</b><p>Pakai perisai pekan ini supaya kemarin tetap dihitung.</p>${jbtn('Pakai perisai', 'data-p40shield', 'gold')}</section>` : ''}
    <section class="jcard"><div class="jrow sp"><b>${niceDate(kOf(P.start))} – ${niceDate(jAdd(kOf(P.start), 39))}</b></div><div class="jcal">${cells}</div><span class="jmut">Hijau: penuh · Kuning: perisai atau berhalangan · Angka kecil: Hijriah</span></section>
    <section class="jcard" style="background:#0F1D3D;color:#fff"><span style="color:#E9C77B;font-size:.75rem;font-weight:800">NIATKU</span><p>“${esc(P.niat || '')}”</p></section>
    ${ayatHTML('p_40')}</div>`;
}

/* ---------------- Mujahadah: encrypted with its own PIN before it is saved or synced ---------------- */
let MJ = null;   // { key, list } while unlocked
const te = new TextEncoder(), td = new TextDecoder();
const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a))), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function mjKey(pin, salt) { const base = await crypto.subtle.importKey('raw', te.encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name:'PBKDF2', salt, iterations:150000, hash:'SHA-256' }, base, { name:'AES-GCM', length:256 }, false, ['encrypt', 'decrypt']); }
async function mjSave() { const iv = crypto.getRandomValues(new Uint8Array(12)), ct = await crypto.subtle.encrypt({ name:'AES-GCM', iv }, MJ.key, te.encode(JSON.stringify(MJ.list)));
  jset('mjh', { v:1, salt:MJ.salt, iv:b64(iv), ct:b64(ct) }); }
function renderMujahadah() {
  const box = jget('mjh', null), el = $('#v-mujahadah');
  if (!AYAT) loadAyat().then(() => { if (document.body.dataset.view === 'mujahadah') renderMujahadah(); });
  if (!MJ) {
    el.innerHTML = `<div class="jw"><section class="jhero" style="background:#0F1D3D;min-height:220px"><img class="bg" src="${jimg('anak/pattern.webp')}" alt="" style="opacity:.15"><div class="jtop">${back('#saya')}</div>
      <span style="font-size:2.4rem">${I('lock')}</span><h1>Mujahadah</h1><p style="opacity:.85">Catatan perjuanganmu melawan kebiasaan buruk. Dikunci dengan PIN sebelum disimpan, jadi tidak ada orang lain yang bisa membaca, termasuk keluarga dan server.</p></section>
      <section class="jcard"><label for="mjPin"><b>${box ? 'Masukkan PIN Mujahadah' : 'Buat PIN Mujahadah (6 angka)'}</b></label>
      <input id="mjPin" class="inp" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
      ${box ? '' : `<input id="mjPin2" class="inp" type="password" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Ulangi PIN" aria-label="Ulangi PIN"><p class="note" style="margin:0">PIN ini tidak bisa dipulihkan. Kalau lupa, catatan Mujahadah hilang untuk selamanya. Ini harga dari privasi yang sungguhan.</p>`}
      <p id="mjErr" class="jmut" role="alert"></p>${jbtn(box ? 'Buka' : 'Buat dan buka', 'data-mjopen', 'navy block')}</section>${ayatHTML('p_zumar')}</div>`;
    return;
  }
  el.innerHTML = `<div class="jw"><div class="jrow sp" style="padding-top:8px">${back('#saya')}<h1>Mujahadah</h1>${jbtn('Kunci', 'data-mjlock', 'ghost')}</div>
    <section class="jcard"><label for="mjTxt"><b>Catatan hari ini</b></label><textarea id="mjTxt" class="inp" rows="4" placeholder="Apa yang kamu lawan hari ini, dan bagaimana hasilnya?"></textarea>${jbtn('Simpan terkunci', 'data-mjadd', 'green')}</section>
    ${MJ.list.slice().reverse().map(x => `<section class="jcard"><span class="jmut">${niceDate(kOf(x.d))} · ${hijriTxt(hijri(kOf(x.d)))}</span><p>${esc(x.t)}</p></section>`).join('') || '<p class="jmut">Belum ada catatan.</p>'}
    <p class="jmut">Tidak pernah muncul di rekap, liga, atau rekap keluarga.</p></div>`;
}
addEventListener('hashchange', () => { if (!location.hash.startsWith('#mujahadah')) MJ = null; });

/* ---------------- events ---------------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-jam],[data-amk],[data-jh],[data-jhab],[data-saran],[data-hadd],[data-dmon],[data-jp],[data-jnext],[data-jf],[data-jbegin],[data-jwhen],[data-jrem],[data-jstart],[data-jsnd],[data-jptab],[data-jbd],[data-jbs],[data-jbh],[data-jbp],[data-jgate],[data-jskip],[data-jniat],[data-jren],[data-jstop],[data-jclose],[data-jkid],[data-p40sel],[data-p40go],[data-p40shield],[data-p40new],[data-mjopen],[data-mjlock],[data-mjadd]');
  if (!t) return;
  const ds = t.dataset, tk = todayK(), view = document.body.dataset.view;
  if (ds.jbd !== undefined) { AMD = Number(ds.jbd); return renderAmal(); }
  if (ds.jbs) { const [o, p] = ds.jbs.split(':'); amSusulan(Number(o), 'f:' + p, d => { d.s = Object.assign({}, d.s || {}); const s = Object.assign({}, d.s[p] || {}); s.f = s.f ? 0 : 1; if (!s.f) s.j = 0; d.s[p] = s; }); return renderAmal(); }
  if (ds.jbh) { const [o, h] = ds.jbh.split(':'); amSusulan(Number(o), 'a:' + h, d => { d.a = Object.assign({}, d.a || {}); if (d.a[h]) delete d.a[h]; else d.a[h] = 1; }); return renderAmal(); }
  if (ds.jbp !== undefined) { amSusulan(Number(ds.jbp), 'jp', d => { d.jp = d.jp ? 0 : 1; }); return renderAmal(); }
  if (ds.jam !== undefined) { AMOPEN = Number(ds.jam); return renderTaman(); }
  if (ds.amk) { const [p, k] = ds.amk.split(':'); dayPut(tk, d => { d.s = d.s || {}; const s = Object.assign({}, d.s[p] || {}); s[k] = s[k] ? 0 : 1; if (k === 'j' && s.j) s.f = 1; if (k === 'f' && !s.f) s.j = 0; d.s[p] = s; });
    if (k === 'f' && dayOf(tk).s[p].f) jtoast('MasyaAllah! ' + PRN[p] + ' tercatat'); return renderTaman(); }
  if (ds.jh !== undefined) { dayPut(tk, d => { d.h = d.h ? 0 : 1; }); return renderTaman(); }
  if (ds.jhab) { dayPut(tk, d => { d.a = Object.assign({}, d.a || {}); if (d.a[ds.jhab]) delete d.a[ds.jhab]; else d.a[ds.jhab] = 1; }); return RENDER[view](); }
  if (ds.saran !== undefined) { SARAN = !SARAN; return renderAmal(); }
  if (ds.hadd) { const l = myHabits(); jset('habits', l.includes(ds.hadd) ? l.filter(x => x !== ds.hadd) : l.concat(ds.hadd)); return renderAmal(); }
  if (ds.dmon) { const m = DMON.m + Number(ds.dmon); DMON = { y:DMON.y + Math.floor(m / 12), m:((m % 12) + 12) % 12 }; return renderDetail(); }
  if (ds.jp !== undefined) { dayPut(tk, d => { d.jp = d.jp ? 0 : 1; }); return RENDER[view](); }
  if (ds.jnext !== undefined) { const J = jget('jalan', {}), s0 = J.stop || 0, doa = STOP_DOA[s0]; jset('jalan', Object.assign({}, J, { stop:Math.min(STOPS.length - 1, s0 + 1), since:dkey(jAdd(new Date(), 1)), doa:(J.doa || []).concat(doa ? [doa[0]] : []) })); jtoast('Satu doa terbuka di Kotak Ilmu. Bab baru dimulai, bismillah!'); return RENDER[view](); }
  if (ds.jf !== undefined) { dayPut(tk, d => { d.jf = Number(ds.jf); }); return view === 'titik' ? renderTitik() : RENDER[view](); }
  if (ds.jbegin !== undefined) { jJ({ begun:true }); if (isKidP()) return ttMark(); clearInterval(JT.tm); hsStop(0.3); JT.run = false; JT.fade = 0; JT.left = 600000; JT.end = 0; JT.step = 'hening'; return renderTitik(); }
  if (ds.jwhen) { jJ({ when:ds.jwhen }); return renderTitik(); }
  if (ds.jrem !== undefined) { jJ({ rem:!!t.checked }); return; }
  if (ds.jstart !== undefined) { if (JT.run) { JT.run = false; clearInterval(JT.tm); hsStop(1.5); } else { const first = JT.left >= 600000; JT.run = true; JT.fade = 0; JT.end = Date.now() + JT.left; hsStart(first); } return renderTitik(); }
  if (ds.jsnd !== undefined) { const on = !hsOnPref(); jset('hsuara', on); if (JT.run) { if (on) hsStart(false); else hsStop(0.8); } return renderTitik(); }
  if (ds.jskip !== undefined) { e.preventDefault(); clearInterval(JT.tm); JT.run = false; hsStop(0.3); return ttMark(); }
  if (ds.jniat !== undefined) { const v = ($('#ttNiat').value || '').trim(); if (!v) return jtoast('Tulis dulu pesannya'); const l = CAT(); l.push({ d:tk, t:'Pesan untuk diriku: ' + v }); jset('cat', l); jJ({ niat:v }); return jtoast('Pesan tersimpan di Catatan'); }
  if (ds.jren !== undefined) { const J = jalanState(), st = STOPS[J.stop], q = ttQs(st, isKidP()), l = CAT(); let c = 0;
    q.forEach((x, i) => { const v = ($('#jr' + i).value || '').trim(); if (v) { l.push({ d:tk, t:st[1] + ', hari ke-40. ' + x + ' ' + v }); c++; } });
    if (!c) return jtoast('Tulis minimal satu jawaban'); jset('cat', l); jJ({ ren:(jget('jalan', {}).ren || []).concat(J.stop) }); jtoast('Jawaban tersimpan di Catatan'); return renderPerjalanan(); }
  if (ds.jgate !== undefined) { e.preventDefault(); JT.step = 'gate'; return renderTitik(); }
  if (ds.jptab !== undefined) { JPT = ds.jptab; return renderPerjalanan(); }
  if (ds.jstop !== undefined) { JOPEN = Number(ds.jstop); return renderPerjalanan(); }
  if (ds.jclose !== undefined && (e.target === t || t.tagName === 'BUTTON')) { JOPEN = null; return renderPerjalanan(); }
  if (ds.jkid !== undefined) { e.preventDefault(); JKID = ds.jkid === '1'; return renderPerjalanan(); }
  if (ds.p40sel) { const s = P40SEL || ['tilawah', 'latihan', 'telepon']; P40SEL = s.includes(ds.p40sel) ? s.filter(x => x !== ds.p40sel) : s.length < 5 ? s.concat(ds.p40sel) : s; return render40(); }
  if (ds.p40go !== undefined) { const s = P40SEL || ['tilawah', 'latihan', 'telepon']; if (s.length < 3) return jtoast('Pilih minimal 3 amal');
    jset('40', { start:tk, niat:($('#niat40').value || '').trim(), items:s, shield:{} }); const hb = myHabits(); jset('habits', hb.concat(s.filter(x => !hb.includes(x)))); return render40(); }
  if (ds.p40shield !== undefined) { const P = jget('40', null); P.shield = Object.assign({}, P.shield, { [dkey(jAdd(new Date(), -1))]:1 }); jset('40', P); return render40(); }
  if (ds.p40new !== undefined) { jset('40', null); P40SEL = null; return render40(); }
  if (ds.mjopen !== undefined) {
    const pin = ($('#mjPin').value || '').trim(), err = $('#mjErr'), box = jget('mjh', null);
    if (!/^\d{6}$/.test(pin)) { err.textContent = 'PIN harus 6 angka.'; return; }
    if (!box) { if (pin !== ($('#mjPin2').value || '').trim()) { err.textContent = 'Kedua PIN tidak sama.'; return; }
      const salt = b64(crypto.getRandomValues(new Uint8Array(16))); MJ = { salt, key:await mjKey(pin, unb64(salt)), list:[] }; await mjSave(); return renderMujahadah(); }
    try { const key = await mjKey(pin, unb64(box.salt)), pt = await crypto.subtle.decrypt({ name:'AES-GCM', iv:unb64(box.iv) }, key, unb64(box.ct)); MJ = { salt:box.salt, key, list:JSON.parse(td.decode(pt)) }; renderMujahadah(); }
    catch (x) { err.textContent = 'PIN salah.'; }
    return;
  }
  if (ds.mjlock !== undefined) { MJ = null; return renderMujahadah(); }
  if (ds.mjadd !== undefined) { const v = ($('#mjTxt').value || '').trim(); if (!v) return; MJ.list.push({ d:tk, t:v }); await mjSave(); jtoast('Tersimpan terkunci'); return renderMujahadah(); }
});
document.addEventListener('change', e => {
  const t = e.target.closest('[data-jset]'); if (!t) return;
  setSetting(t.dataset.jset, t.type === 'checkbox' ? t.checked : t.value); if (t.dataset.jset === 'city') setSetting('geo', null); jtoast('Tersimpan');
});

/* ---------- Peti Jumat requests from the children, approved from a parent's own profile ---------- */
const PUNL = new Set();
function petiInbox() {
  const kids = (PROFILES || []).filter(p => p.id !== CUR && petiMember(p.id));   // jlb84: remaja ikut
  const rows = [];
  kids.forEach(p => Object.entries(pget(p.id, 'jlb:peti', {}) || {}).forEach(([k, r]) => { if (r && r.st === 'req') rows.push({ p, k, r }); }));
  const fl = typeof flCards === 'function' ? flCards(kids.map(p => p.id)) : '';
  if (!rows.length) return fl;
  const locked = rows.some(x => !PUNL.has(x.p.id));
  return `<section class="jcard" style="border:2px solid var(--jy)"><div class="jrow"><img src="${jimg('anak/chest.webp')}" alt="" width="48" height="48"><h2>Permintaan Peti</h2></div>
    ${locked ? '<label for="pqPin" class="jmut">Masukkan PIN orang tua, lalu pilih Setujui atau Tolak</label><input id="pqPin" class="inp" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><p id="pqErr" class="jmut" role="alert"></p>' : ''}
    ${rows.map(x => { const S = petiState(x.p.id); return `<div class="jrow sp" style="flex-wrap:wrap;gap:8px"><span><b>${esc(x.p.name)}</b> <span class="jpill" style="${kidMode(x.p.id) ? '' : 'background:#E6EDFF;color:#2450D6'}">${kidMode(x.p.id) ? 'Anak' : 'Remaja'}</span> minta ${x.r.min} menit main<br><span class="jmut">${niceDate(new Date(x.r.at))} · XP ${S.bal} → ${S.bal - x.r.min} · sisa batas pekan ${S.left} dari ${S.cap} menit</span></span>
      <span class="jrow">${jbtn('Setujui', `data-preq="${x.p.id}|${x.k}|ok"`, 'green')}${jbtn('Tolak', `data-preq="${x.p.id}|${x.k}|no"`, 'ghost')}</span></div>`; }).join('')}</section>${fl}`;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-preq]'); if (!b) return;
  const [kid, k, st] = b.dataset.preq.split('|'), O = pget(kid, 'jlb:ortu', {}) || {};
  if (!PUNL.has(kid)) {
    const pin = (($('#pqPin') || {}).value || '').trim(), err = $('#pqErr');
    if (!/^\d{4}$/.test(pin)) { if (err) err.textContent = 'Masukkan PIN orang tua (4 angka).'; return; }
    const h = await pinHash('ortu:' + kid, pin);
    if (!O.pin) pset(kid, 'jlb:ortu', Object.assign({}, O, { pin:h }));
    else if (h !== O.pin) { if (err) err.textContent = 'PIN salah.'; return; }
    PUNL.add(kid);
  }
  const R = Object.assign({}, pget(kid, 'jlb:peti', {}) || {});
  if (R[k]) { R[k] = Object.assign({}, R[k], { st, at:Date.now() }); pset(kid, 'jlb:peti', R); }
  jtoast(st === 'ok' ? 'Disetujui. Selamat bermain!' : 'Permintaan ditolak.');
  if (typeof syncSoon === 'function') syncSoon(1500);
  renderTaman();
});
addEventListener('hashchange', () => PUNL.clear());

/* ---------- Puasa sunnah card (from the app calendar) ---------- */
function fastCard(d) {
  const f = fastToday(); if (!f.length || d.h) return '';
  const done = !!(d.a || {}).puasa || (typeof fastAt === 'function' && !!fastAt(todayK()) && FASTED(fastAt(todayK()).s));
  const names = f.map(k => FAST_ID[k]).join(' dan '), sy = f.includes('syawal') ? ` · ke-${Math.min(6, syawalCount() + (done && !(d.a || {}).puasa ? 1 : 0)) || 1} dari 6` : '';
  return `<section class="jcard" style="border:2px solid var(--jg)"><span class="jmut">Hari ini menurut kalender</span>
    <button class="jhab" data-jfast aria-pressed="${done}">${jicon(FAST_IC[f[0]], '', 'puasa')}<span><b>Puasa sunnah ${esc(names)}</b><small>${done ? 'Alhamdulillah, tercatat' : 'Ketuk kalau hari ini berpuasa'}${sy}</small></span><span class="ck">${done ? '✓' : ''}</span></button></section>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-jfast]'); if (!b) return;
  const tk = todayK(); let on = false;
  dayPut(tk, d => { d.a = Object.assign({}, d.a || {}); if (d.a.puasa) delete d.a.puasa; else { d.a.puasa = 1; on = true; } });
  if (typeof setFast === 'function') setFast(tk, on ? 'y' : '');
  if (on) jtoast('Semoga Allah menerima puasamu. +5 XP');
  renderTaman();
});
