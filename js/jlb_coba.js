/* jlb81 · Coba sendiri (R2). 22 topik Tafakur mendapat bagian "Coba sendiri" di halaman topik, di atas Renungi.
   Isi dari dok tinjauan "JLB Tafakur · Coba Sendiri" yang sudah disetujui (11 Des 2026).
   Catatan disimpan di tdLoad()[id].cs; foto di IndexedDB 'jlb-coba' (hanya di HP ini, tidak ikut sinkron keluarga).
   Tanpa XP. Selesai = tulis 1 pelajaran lalu Sudah kurenungi (bintang topik ikut menyala).
   Gambar langkah: img/tadabbur/coba-<id>.webp (9:16, 3 panel bertumpuk atau 6 panel 2x3 zig-zag).
   Selama gambar Gem belum ada, dipakai potongan gambar topik. */
const CS = {
  'K-05': { p:6, an:1, n:7, u:'malam', a:'Mata, buku catatan, jam. Teropong opsional.', l:['Mulai 1–2 hari setelah awal bulan Hijriah.', '15–30 menit setelah Maghrib, menghadap barat dari tempat yang sama.', 'Catat jam, bentuk bulan, dan tingginya (berapa kepalan tangan dari cakrawala).', 'Ulangi 7 malam; foto opsional.'], s:'Sabit makin tebal dan makin tinggi tiap malam, terbenam makin larut.', j:'Bulan ditetapkan manzilahnya supaya manusia tahu bilangan tahun dan perhitungan.', ph:'Jam, arah, bentuk, tinggi (kepalan tangan)…' },
  'K-09': { p:6, an:1, a:'Tongkat lurus ±1 m atau pensil di atas kertas, kapur atau batu penanda, jam.', l:['Tancapkan tongkat tegak di tanah datar yang terkena matahari sejak pagi.', 'Tiap jam dari 08.00 sampai 15.00, tandai ujung bayangan dan tulis jamnya.', 'Bandingkan dengan jam Dzuhur di app.'], s:'Bayangan bergeser dan memendek, terpendek sekitar waktu Dzuhur, lalu memanjang ke arah sebaliknya.', w:'Jangan menatap matahari; yang diamati hanya bayangan.', j:'Bumi yang terasa diam ternyata terus berputar.' },
  'F-05': { p:3, n:30, u:'hari', a:'App JLB (jam shalat), buku catatan.', l:['Catat jam Maghrib dan Subuh dari app setiap hari selama 30 hari.', 'Hitung panjang siang (Subuh ke Maghrib) tiap hari.'], s:'Waktu bergeser beberapa menit dalam sebulan. Di Indonesia perubahannya kecil karena dekat khatulistiwa.', j:'Siang dan malam adalah tanda yang bisa dihitung dengan teliti.', ph:'Subuh …, Maghrib …, panjang siang …' },
  'H-02': { p:3, a:'Jam atau stopwatch HP.', l:['Saat cuaca mendung, amati awan yang menjulang tinggi seperti gunung.', 'Saat petir, hitung detik dari kilat sampai guruh terdengar.', 'Bagi 3: hasilnya kira-kira jarak petir dalam km.'], s:'Awan tinggi dengan puncak melebar; jarak petir berubah saat badai mendekat atau menjauh.', w:'Amati hanya dari dalam rumah; jauhi jendela terbuka, air, dan tiang.', j:'Kilat membawa takut sekaligus harapan hujan.' },
  'B-01': { p:3, a:'Mata, jam, catatan.', l:['Pilih satu tanaman berbunga di halaman atau taman.', 'Amati 15 menit dari jarak minimal 2 meter.', 'Catat berapa lebah datang dan bunga mana yang dipilih.'], s:'Lebah berpindah dari bunga ke bunga dan cenderung kembali ke jenis bunga yang sama.', w:'Jaga jarak, jangan mengusik sarang; yang alergi sengatan sebaiknya tidak melakukan.', j:'Lebah mengikuti jalan yang sudah dimudahkan baginya.' },
  'B-02': { p:3, an:1, a:'Sedikit gula atau madu, sendok.', l:['Teteskan gula di lantai luar, dekat jalur semut.', 'Tunggu sampai semut membentuk barisan.', 'Usap jejak barisan dengan jari di satu titik.'], s:'Semut berhenti dan bingung di titik yang diusap, lalu mencari jalur lagi. Mereka mengikuti jejak kimia (feromon).', j:'Semut berkomunikasi dan saling mengingatkan.' },
  'B-04': { p:3, an:1, a:'Botol semprot berisi air.', l:['Cari jaring laba-laba di pagi hari (pagar, tanaman).', 'Semprot sangat halus dari jarak 1 meter supaya benangnya terlihat.', 'Amati polanya tanpa menyentuh atau merusak.'], s:'Jari-jari lurus dan benang spiral; butir air menempel di benang spiral yang lengket.', j:'Benangnya kuat untuk ukurannya, tetapi rumah itu tetap rapuh sebagai tempat berlindung.' },
  'B-05': { p:3, a:'Gelas bening, air, beberapa daun kangkung segar.', l:['Rendam daun kangkung dalam gelas berisi air.', 'Letakkan di bawah sinar matahari 1–2 jam.', 'Bandingkan dengan gelas yang sama di tempat gelap.'], s:'Gelembung kecil menempel di daun yang terkena cahaya; di gelas gelap gelembungnya jauh lebih sedikit.', j:'Dari yang hijau Allah keluarkan tanaman dan buah.' },
  'B-09': { p:6, an:1, a:'Pensil 2B, kertas, selotip bening, kaca pembesar opsional.', l:['Arsir tebal sepotong kertas dengan pensil.', 'Gosokkan ujung jari ke arsiran.', 'Tempel selotip ke ujung jari, lalu lepaskan.', 'Tempel selotip ke kertas putih, beri nama.', 'Ulangi untuk anggota keluarga lain dan bandingkan.'], s:'Pola lengkung, sangkutan, atau pusaran; tidak ada dua sidik jari yang sama, bahkan di satu keluarga.', j:'Allah mampu menyusun kembali hingga ujung jari.' },
  'K-01': { p:3, an:1, m:1, a:'Balon, spidol, penggaris atau benang.', l:['Tiup balon sedikit, gambar 5 titik (galaksi) lalu beri huruf.', 'Ukur jarak titik A ke titik lain.', 'Tiup balon lebih besar, ukur lagi.'], s:'Semua titik saling menjauh; titik yang jauh bertambah jaraknya lebih banyak. Tidak ada titik yang menjadi pusat.', j:'Langit dibangun dengan kekuasaan dan terus diluaskan.' },
  'K-04': { p:3, m:1, a:'2 gelas sama, kertas hitam dan putih, karet, air, termometer opsional.', l:['Bungkus satu gelas dengan kertas hitam dan satu dengan kertas putih.', 'Isi air dengan jumlah sama, jemur di bawah matahari 30 menit.', 'Rasakan dengan jari atau ukur suhunya.'], s:'Air di gelas hitam lebih hangat karena menyerap lebih banyak cahaya.', w:'Jangan menatap matahari; jangan memakai kaca pembesar untuk memfokuskan cahaya.', j:'Matahari dijadikan sumber sinar dan energi bagi kehidupan.' },
  'K-08': { p:6, m:1, a:'Sereal sarapan yang labelnya mencantumkan zat besi, kantong plastik, mangkuk air, magnet kuat (neodymium).', l:['Haluskan segenggam sereal dalam kantong.', 'Tuang ke mangkuk air, aduk sampai lembek, diamkan 15 menit.', 'Aduk perlahan dengan magnet terbungkus plastik selama beberapa menit.', 'Angkat magnet, lihat permukaannya.'], s:'Serbuk hitam halus menempel di magnet, yaitu besi yang ditambahkan ke makanan. Hasil berbeda antar merek.', w:'Magnet neodymium jauhkan dari anak kecil (berbahaya jika tertelan) dan dari HP serta kartu.', j:'Besi "diturunkan" dan kini ada di makanan serta darah kita.' },
  'F-04': { p:3, an:1, m:1, a:'Gelas bening berisi air, senter HP, kertas putih, ruangan gelap.', l:['Letakkan gelas di tepi meja, kertas putih di lantai atau dinding.', 'Sinari gelas dari samping dengan senter.', 'Geser sudut senter sampai muncul warna.'], s:'Pita warna pelangi di kertas: cahaya putih terurai menjadi banyak warna.', j:'Allah cahaya langit dan bumi; cahaya biasa saja menyimpan banyak warna.' },
  'F-06': { p:3, an:1, m:1, a:'Nampan, air sabun cuci piring, sedotan, 2 lembar plastik bening (opsional).', l:['Tiup air sabun di nampan lewat sedotan sampai busa berdempet.', 'Atau jepit busa di antara dua lembar plastik bening.', 'Amati tempat tiga gelembung bertemu.'], s:'Gelembung yang berdempet membentuk dinding lurus; tiga dinding bertemu dengan sudut sama besar, pola mendekati segi enam.', j:'Lebah diilhami membangun rumah dengan bentuk paling hemat.' },
  'H-01': { p:3, an:1, m:1, a:'Mangkuk kaca, air hangat (bukan mendidih), plastik wrap, beberapa es batu.', l:['Isi mangkuk dengan air hangat setinggi 3 cm.', 'Tutup rapat dengan plastik, letakkan es di atas plastik.', 'Amati 10 menit.'], s:'Embun terbentuk di bawah plastik, berkumpul, lalu menetes seperti hujan.', w:'Hati-hati dengan air panas.', j:'Angin menggerakkan awan dan hujan turun dengan ukuran.' },
  'H-03': { p:3, m:1, a:'Botol plastik bening 1,5 L, garam, pewarna makanan, corong, spons kecil.', l:['Isi setengah botol dengan air garam pekat berwarna.', 'Tuang air tawar sangat pelan lewat spons yang mengapung supaya tidak bercampur.', 'Tutup botol, baringkan, lalu goyang pelan satu kali.'], s:'Permukaan atas hampir tenang, tetapi batas dua lapisan bergelombang lambat dan tinggi.', j:'Di laut dalam ada gelombang di atas gelombang yang tidak terlihat dari permukaan.' },
  'H-04': { p:3, an:1, m:1, a:'Gelas bening tinggi, garam, 2 warna pewarna, sendok.', l:['Isi setengah gelas dengan air garam berwarna biru.', 'Tuang air tawar berwarna kuning pelan di atas punggung sendok.', 'Amati batasnya selama 30 menit.'], s:'Dua lapisan dengan batas jelas yang lambat laun bercampur sedikit di tengah, tidak langsung menyatu.', j:'Dua lautan bertemu dengan batas yang tidak dilampaui.' },
  'G-02': { p:3, m:1, a:'Wadah bening berisi air, 2 balok kayu sejenis (pendek dan tinggi), spidol.', l:['Apungkan balok pendek, tandai batas airnya.', 'Apungkan balok tinggi, tandai juga.', 'Bandingkan bagian yang tenggelam.'], s:'Balok yang lebih tinggi juga tenggelam lebih dalam, seperti gunung yang punya "akar" di bawahnya.', j:'Gunung dijadikan pasak.' },
  'G-03': { p:3, an:1, m:1, a:'Toples bening bertutup, tanah kebun, pasir, kerikil kecil, air.', l:['Masukkan tanah, pasir, dan kerikil sampai sepertiga toples.', 'Tambah air sampai hampir penuh, tutup rapat, kocok 1 menit.', 'Diamkan semalam.'], s:'Berlapis-lapis: kerikil di bawah, lalu pasir, lumpur halus, air keruh, dan serpih daun di permukaan.', j:'Bumi diciptakan berlapis seperti langit.' },
  'G-01': { p:6, an:1, a:'Tas ransel, kertas denah rumah, pensil.', l:['Gambar denah rumah, tandai titik aman di tiap ruangan (di bawah meja kokoh, jauh dari kaca dan lemari tinggi).', 'Tandai jalur keluar dan titik kumpul di luar rumah.', 'Latih gerakan merunduk, berlindung, berpegangan bersama keluarga.', 'Isi tas siaga: air, makanan kering, senter, P3K, salinan dokumen, peluit, power bank.'], s:'Setiap anggota keluarga tahu harus ke mana dan membawa apa.', j:'Bumi yang kokoh pun bisa diguncang; bersiap adalah bagian dari tawakal.' },
  'G-04': { p:3, an:1, m:1, a:'2 biskuit tipis, selai kental atau madu, piring.', l:['Oleskan selai tebal di piring (mantel bumi).', 'Letakkan 2 biskuit berdampingan (lempeng).', 'Dorong saling menjauh, lalu saling menumbuk, lalu saling bergesekan.'], s:'Celah terbuka, tepi biskuit terangkat atau patah, gesekan tersendat lalu lepas tiba-tiba seperti gempa.', j:'Gunung yang tampak diam ternyata berjalan seperti awan.' },
  'B-10': { p:3, an:1, n:7, u:'hari', a:'3–4 kantong atau wadah berlabel, buku catatan.', l:['Selama 7 hari, pilah sampah rumah: organik, plastik, kertas, lainnya.', 'Tiap malam catat kira-kira berapa kantong atau seberapa penuh.', 'Di hari ke-7, pilih satu jenis sampah untuk dikurangi minggu depan.'], s:'Jenis sampah terbanyak di rumah sendiri, dan satu langkah kecil untuk mengubahnya.', j:'Kerusakan di darat dan laut karena tangan manusia; neraca jangan dirusak.', ph:'Organik …, plastik …, kertas …, lainnya …' }
};
const CS_OPEN = {}; let CS_IMG = null; const CS_URLS = [];

/* ---------- foto: IndexedDB, hanya di HP ini ---------- */
const csDB = () => new Promise((ok, no) => { try { const r = indexedDB.open('jlb-coba', 1); r.onupgradeneeded = () => r.result.createObjectStore('foto'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } });
const csTx = (mode, fn) => csDB().then(db => new Promise((ok, no) => { const tx = db.transaction('foto', mode), st = tx.objectStore('foto'), out = fn(st); tx.oncomplete = () => ok(out && out.result !== undefined ? out.result : out); tx.onerror = () => no(tx.error); }));
const csPut = (k, blob) => csTx('readwrite', st => st.put(blob, k));
const csGet = k => csTx('readonly', st => st.get(k));
const csDel = k => csTx('readwrite', st => st.delete(k));
function csShrink(file) {   /* perkecil ke sisi terpanjang 1280 px, JPEG 0.8, supaya hemat ruang HP */
  return new Promise((ok, no) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { const s = Math.min(1, 1280 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? ok(b) : no(0), 'image/jpeg', 0.8); }; im.onerror = () => { URL.revokeObjectURL(u); no(0); }; im.src = u; });
}

/* ---------- data per topik ---------- */
const csRec = id => { const r = (tdLoad()[id] || {}).cs || {}; return { e: r.e || {}, les: r.les || '', done: r.done || 0, dr: r.dr || '' }; };
function csSave(id, cs) { const D = tdLoad(), r = Object.assign({}, D[id] || {}); r.cs = cs; r.at = Date.now(); D[id] = r; tdSave(D); }
const csDays = cs => Object.keys(cs.e).filter(k => (cs.e[k].t || '').trim() || (cs.e[k].p || []).length).sort();

/* ---------- gambar panel: Gem 9:16 bila ada, kalau belum pakai potongan gambar topik ---------- */
function csErr(im) { if (im.dataset.fb) return; im.dataset.fb = 1; im.src = 'img/tadabbur/topik-' + im.dataset.id + '.webp'; im.className = 'csfb'; im.style.cssText = 'object-position:' + (im.dataset.fx || '50% 50%'); }
function csPanels(id, c) {
  const src = `img/tadabbur/coba-${id}.webp`;
  if (c.p === 6) {   /* 2 kolom x 3 baris, alur zig-zag: 1 2 / 4 3 / 5 6 */
    const lab = [1, 2, 4, 3, 5, 6];
    return `<div class="csg6">${lab.map((n, i) => { const cx = i % 2, cy = Math.floor(i / 2); return `<button class="cspn" data-csimg="${id}" aria-label="Perbesar gambar langkah"><img src="${src}" alt="" data-id="${id}" data-fx="${cx * 100}% ${cy * 50}%" style="width:200%;height:300%;left:${-cx * 100}%;top:${-cy * 100}%" onerror="csErr(this)" decoding="async"><i>${n}</i></button>`; }).join('')}</div><span class="tdnote2">Ketuk gambar untuk memperbesar.</span>`;
  }
  const rows = [['Siapkan', 'Alat', c.a], ['Lakukan', 'Langkah', ''], ['Amati', 'Yang terlihat', c.s]];
  return rows.map(([t, h, x], i) => `<div class="csrow"><button class="cspn c3" data-csimg="${id}" aria-label="Perbesar gambar langkah"><img src="${src}" alt="" data-id="${id}" data-fx="${i * 50}% 50%" style="width:100%;height:300%;left:0;top:${-i * 100}%" onerror="csErr(this)" decoding="async"><i>${i + 1} · ${t}</i></button><div class="cstx"><b>${h}</b>${i === 1 ? `<ol>${c.l.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : `<p>${esc(x)}</p>`}</div></div>`).join('');
}

function csSection(id) {
  const c = CS[id]; if (!c) return '';
  const cs = csRec(id), days = csDays(cs), n = c.n || 1, tk = todayK(), cur = cs.e[cs.dr || tk] || cs.e[tk] || {}, ready = days.length >= n, open = !!CS_OPEN[id];
  const unit = c.u || 'hari', idx = Math.min(n, days.indexOf(tk) >= 0 ? days.indexOf(tk) + 1 : days.length + 1);
  const head = `<button class="cshd" data-cs="tog" aria-expanded="${open}"><b class="tdh3 g">COBA SENDIRI${n > 1 ? ' · ' + n + ' ' + unit.toUpperCase() : ''}</b>${c.an ? '<span class="csan">Bersama anak</span>' : ''}${c.w ? '<span class="cswn" aria-label="Ada peringatan keselamatan">⚠</span>' : ''}${cs.done ? '<span class="csok">✓</span>' : ''}<span class="cschev" aria-hidden="true">${open ? '⌃' : '⌄'}</span></button>`;
  if (!open) return `<section class="tdsec cs" id="csSec">${head}<p class="cssum">${c.m ? 'Peraga di rumah. ' : ''}${esc(c.a.split(',')[0])}${c.a.indexOf(',') > 0 ? ', …' : ''} · ${c.l.length} langkah${n > 1 ? ` · ${days.length}/${n} ${unit}` : ''}</p></section>`;
  const dots = n <= 7 ? `<div class="csdots">${Array.from({ length: n }, (_, k) => `<span class="${k < days.length ? 'on' : ''}">${k < days.length ? '✓' : k + 1}</span>`).join('')}</div>` : `<div class="csbar"><i style="width:${Math.round(100 * Math.min(days.length, n) / n)}%"></i><span>${days.length} dari ${n} ${unit}</span></div>`;
  const pics = (cur.p || []).map(k => `<span class="csph" data-csph="${k}"><img alt="Foto catatan" data-csk="${k}"><button data-csdel="${k}" aria-label="Hapus foto">×</button></span>`).join('');
  const label = n > 1 ? `${unit.toUpperCase()} ${idx}` : 'CATATANKU';
  const gal = days.length ? `<details class="tdco"><summary>Galeri catatanku <small>${days.length} catatan</small></summary>${days.map(k => { const e = cs.e[k]; return `<div class="csgi"><b>${esc(k.split('-').reverse().join('/'))}</b>${(e.p || []).map(p => `<img alt="Foto catatan" data-csk="${p}">`).join('')}<p>${esc(e.t || '')}</p></div>`; }).join('')}</details>` : '';
  return `<section class="tdsec cs" id="csSec">${head}
    ${c.m ? '<span class="tdnote2">Ini model untuk membantu membayangkan, bukan kejadian aslinya.</span>' : ''}
    ${csPanels(id, c)}
    ${c.p === 6 ? `<details class="tdco" open><summary>Alat</summary><p>${esc(c.a)}</p></details><details class="tdco" open><summary>Langkah</summary><ol class="csol">${c.l.map(s => `<li>${esc(s)}</li>`).join('')}</ol></details><details class="tdco"><summary>Yang terlihat</summary><p>${esc(c.s)}</p></details>` : ''}
    ${c.w ? `<div class="tdwarn"><b>⚠ Keselamatan</b><p>${esc(c.w)}</p></div>` : ''}
    <div class="csjb">${esc(c.j)}</div>
    ${n > 1 ? dots : ''}
    <label class="tdh3" for="csNote">${label}</label><textarea id="csNote" rows="2" maxlength="1200" placeholder="${esc(c.ph || 'Apa yang kulihat…')}">${esc(cur.t || '')}</textarea>
    <div class="csadd">${pics}<label class="cspick">+<input type="file" accept="image/*" capture="environment" id="csFile" hidden></label><span class="tdnote2">Foto sendiri (opsional). Tersimpan di HP ini saja.</span></div>
    <button class="tdbtn go" data-cs="save">${n > 1 ? `Simpan ${unit} ${idx}` : 'Simpan'}</button>
    ${gal}
    ${ready ? `<label class="tdh3" for="csLes">SATU PELAJARAN</label><textarea id="csLes" rows="2" maxlength="600" placeholder="Satu hal yang kupelajari dari percobaan ini…">${esc(cs.les)}</textarea>
      <button class="tddn ${cs.done ? 'on' : ''}" data-cs="done" aria-pressed="${!!cs.done}">${cs.done ? 'Sudah kurenungi ✓' : 'Sudah kurenungi'}</button><span class="tdnote2 c">Tanpa XP. Bintang topik ini ikut menyala di peta.</span>`
      : `<span class="tdnote2">${n > 1 ? `Setelah ${n} ${unit}: tulis 1 pelajaran, lalu Sudah kurenungi.` : 'Setelah menyimpan catatan: tulis 1 pelajaran, lalu Sudah kurenungi.'} Tanpa XP.</span>`}
  </section>`;
}
/* isi foto dari IndexedDB setelah HTML terpasang */
function csFill() {
  CS_URLS.splice(0).forEach(u => URL.revokeObjectURL(u));
  document.querySelectorAll('#csSec img[data-csk]').forEach(im => csGet(im.dataset.csk).then(b => { if (b) { const u = URL.createObjectURL(b); CS_URLS.push(u); im.src = u; } else im.closest('.csph') ? im.closest('.csph').remove() : im.remove(); }).catch(() => {}));
}
function csRender(id) { const s = $('#csSec'); if (!s) return; s.outerHTML = csSection(id); csFill(); }
function csZoom(id) {
  const m = document.createElement('div'); m.className = 'cslb'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Gambar langkah');
  m.innerHTML = `<img src="img/tadabbur/coba-${id}.webp" alt="Gambar langkah Coba sendiri" onerror="this.onerror=null;this.src='img/tadabbur/topik-${id}.webp'"><button class="tdbtn" data-cslb="x">Tutup</button>`;
  document.body.appendChild(m);
}
function csSaveNote(id, quiet) {
  const c = CS[id], cs = csRec(id), tk = cs.dr || todayK(), e = Object.assign({ p: [] }, cs.e[tk]), v = $('#csNote');
  if (v) e.t = v.value; cs.e[tk] = e; csSave(id, cs); if (!quiet) { jtoast((c.n || 1) > 1 ? 'Catatan hari ini tersimpan' : 'Catatan tersimpan'); csRender(id); }
}

document.addEventListener('click', e => {
  if (document.body.dataset.view !== 'tadabbur' || !TDT) return;
  const t = e.target, q = s => t.closest(s), id = TDT.id; let b;
  if (q('[data-cslb]') || t.classList.contains('cslb')) { const m = document.querySelector('.cslb'); if (m) m.remove(); return; }
  if ((b = q('[data-csimg]'))) return csZoom(b.dataset.csimg);
  if ((b = q('[data-csdel]'))) { const k = b.dataset.csdel, cs = csRec(id), tk = cs.dr || todayK(), en = cs.e[tk]; if (en) { en.p = (en.p || []).filter(x => x !== k); csSave(id, cs); } csDel(k).catch(() => {}); return csRender(id); }
  if (!(b = q('[data-cs]'))) return;
  const a = b.dataset.cs;
  if (a === 'tog') { CS_OPEN[id] = !CS_OPEN[id]; return csRender(id); }
  if (a === 'save') return csSaveNote(id);
  if (a === 'done') {
    const cs = csRec(id), l = $('#csLes'); if (l) cs.les = l.value;
    if (!cs.done && !cs.les.trim()) { jtoast('Tulis dulu 1 pelajaran'); if (l) l.focus(); return; }
    cs.done = cs.done ? 0 : 1; csSave(id, cs);
    if (cs.done) { const D = tdLoad(), r = Object.assign({}, D[id] || {}); if (!r.ok) { r.ok = 1; r.d = todayK(); r.at = Date.now(); D[id] = r; tdSave(D); } jtoast('Bintangmu menyala di peta'); }
    return tdTopic(id);
  }
});
document.addEventListener('change', e => {
  if (document.body.dataset.view !== 'tadabbur' || !TDT || e.target.id !== 'csFile' || !e.target.files.length) return;
  const id = TDT.id, f = e.target.files[0];
  csSaveNote(id, true);
  csShrink(f).then(b => { const k = tdKey() + ':' + id + ':' + Date.now(); return csPut(k, b).then(() => { const cs = csRec(id), tk = cs.dr || todayK(), en = Object.assign({ p: [] }, cs.e[tk]); en.p = (en.p || []).concat(k).slice(-4); cs.e[tk] = en; csSave(id, cs); csRender(id); }); })
    .catch(() => jtoast('Foto belum tersimpan. Ruang HP mungkin penuh.'));
});
document.addEventListener('input', e => {
  if (document.body.dataset.view !== 'tadabbur' || !TDT) return;
  if (e.target.id === 'csLes') { const cs = csRec(TDT.id); cs.les = e.target.value; csSave(TDT.id, cs); }
});
