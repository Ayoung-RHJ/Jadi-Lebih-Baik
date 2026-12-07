/* =========================================================
   JLB jlb15: Tentang dan kontak, Donasi dakwah digital, pop-up Jumat.
   Isi data di TENTANG_CFG di bawah. Selama `qris` kosong, halaman Donasi menulis "segera hadir".
   Pop-up Jumat aktif hanya bila DONASI.aktif = true di js/jlb_core.js (sekarang false).
   ========================================================= */
const TENTANG_CFG = {
  pt: 'PT Wahana Insan Raharja',                    // nama PT pengelola dan penerima donasi, mis. 'PT Contoh Nama'
  wa: '628118121742',                    // nomor WhatsApp, mis. '6281234567890' (tanpa + dan spasi)
  email: 'septian.raharja@usewirtix.com',                 // mis. 'halo@contoh.id'
  ig: '',                    // nama akun Instagram tanpa @
  qris: 'img/jlb/donasi/qris.webp',                  // jalur gambar QRIS, mis. 'img/jlb/donasi/qris.webp'
  laporan: []                // mis. [{ m:'Desember 2026', t:'Rp 500.000', d:'Untuk biaya server dan domain.' }]
};
const DONASI_PAKAI = ['Biaya server dan domain', 'Pembuatan kisah, suara, dan gambar baru', 'Pemeriksaan isi oleh ustadz'];
const tEsc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));

function renderTentang() {
  const C = TENTANG_CFG, rows = [
    C.wa && ['WhatsApp', '+' + C.wa.replace(/^\+/, ''), 'https://wa.me/' + C.wa.replace(/\D/g, '')],
    C.email && ['Email', C.email, 'mailto:' + C.email],
    C.ig && ['Instagram', '@' + C.ig, 'https://instagram.com/' + C.ig]].filter(Boolean);
  $('#v-tentang').innerHTML = `<div class="jw"><nav class="jsub"><a href="#saya">‹ Kembali ke Saya</a></nav>
    <section class="jcard" style="text-align:center"><img src="${jimg('brand/emblem.webp')}" alt="JLB" width="72" height="72" style="margin:0 auto"><h1>Jadi Lebih Baik</h1><span class="jmut">Versi ${JLB_VER} · gratis digunakan</span></section>
    <section class="jcard"><h2>Tentang kami</h2>
      <p>JLB adalah aplikasi keluarga untuk membiasakan ibadah, belajar, dan bergerak, sedikit demi sedikit, bersama-sama.</p>
      <p>Isi keislaman diperiksa ustadz sebelum dipakai. Jimon Pintar bekerja tanpa internet dan gratis.</p>
      <p class="jmut">Catatanmu tersimpan di HP ini. Data hanya dibagikan ke keluarga bila kamu memakai kode keluarga.</p></section>
    ${C.pt ? `<section class="jcard"><span class="jmut">Dikelola oleh</span><b>${tEsc(C.pt)}</b></section>` : ''}
    <section class="jcard"><h2>Hubungi kami</h2>
      ${rows.length ? rows.map(([n, v, h]) => `<a class="jhab" href="${tEsc(h)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span><b>${n}</b><small>${tEsc(v)}</small></span><span>›</span></a>`).join('') : '<p class="jmut">Kontak akan segera ditambahkan.</p>'}
      <span class="jmut">Ada saran atau menemukan masalah? Ceritakan lewat kontak di atas. Kami baca semuanya.</span></section>
    <a class="jcard" href="#donasi" style="text-decoration:none;color:inherit"><div class="jrow sp"><span><h2>Donasi dakwah digital</h2><span class="jmut">Untuk semua umur, berapa pun</span></span><span>›</span></div></a></div>`;
}

function renderDonasi() {
  const C = TENTANG_CFG;
  $('#v-donasi').innerHTML = `<div class="jw"><nav class="jsub"><a href="#tentang">‹ Tentang dan kontak</a></nav>
    <section class="jcard"><h1>Donasi dakwah digital</h1><b>Ikut menebar kebaikan lewat JLB</b>
      <p>JLB dibuat gratis agar setiap keluarga bisa belajar dan bertumbuh bersama. Kalau JLB terasa bermanfaat, kamu boleh ikut menjaganya tetap hidup, supaya kebaikannya sampai ke lebih banyak keluarga. Tidak ada kewajiban, dan berapa pun nilainya berarti.</p>
      <p class="jmut">“Sedekah tidak akan mengurangi harta.” (HR. Muslim) · sudah diperiksa ustadz</p></section>
    <section class="jcard" style="text-align:center">${C.qris
      ? `<span class="jmut">Scan dengan dompet digital atau m-banking</span><img src="${tEsc(C.qris)}" alt="QRIS" style="width:min(260px,80%);margin:8px auto;background:#fff;padding:8px;border-radius:12px">
         ${C.pt ? `<b>${tEsc(C.pt)}</b>` : ''}<span class="jmut">Nominal bebas · ditentukan saat scan</span>
         <a class="jb ghost block" href="${tEsc(C.qris)}" download="QRIS-JLB.webp">Simpan gambar QRIS</a>
         ${C.pt ? `<button class="jb ghost block" data-tcopy>Salin nama penerima</button>` : ''}`
      : '<h2>QRIS segera hadir</h2><span class="jmut">Kode QRIS akan dipasang di sini setelah siap.</span>'}</section>
    <section class="jcard"><h2>Dipakai untuk</h2>${DONASI_PAKAI.map(u => `<div class="jrow" style="gap:8px"><span>✓</span><span>${u}</span></div>`).join('')}</section>
    <section class="jcard"><h2>Laporan bulanan</h2><span class="jmut">Disusun dari mutasi rekening, ditulis manual setiap bulan.</span>
      ${C.laporan.length ? C.laporan.map(r => `<div><b>${tEsc(r.m)} · ${tEsc(r.t)}</b><br><span class="jmut">${tEsc(r.d)}</span></div>`).join('') : '<p class="jmut">Laporan pertama akan terbit setelah donasi diterima.</p>'}</section></div>`;
}
document.addEventListener('click', e => {
  if (!e.target.closest('[data-tcopy]')) return;
  const t = TENTANG_CFG.pt; try { navigator.clipboard.writeText(t); jtoast('Nama penerima tersalin'); } catch (x) { jtoast(t); }
});

/* ---- Friday pop-up: once a day, only on the Garden screen, adults at once, kids after today's missions, no XP ---- */
function donasiCek() {
  if (!DONASI.aktif || !PROF || document.body.dataset.view !== 'taman' || document.querySelector('[data-donasi]')) return;
  const tk = todayK(); if (new Date().getDay() !== 5 || jget('donasipop', '') === tk) return;
  const kid = isKidP();
  if (kid) {
    const list = typeof kidMisList === 'function' ? kidMisList() : [], m = (dayOf(tk).m || {});
    if (!list.length || !list.every(x => m[x])) return;
  }
  jset('donasipop', tk);
  const el = document.createElement('div'); el.className = 'jsheet'; el.setAttribute('data-donasi', '');
  el.innerHTML = `<div role="dialog" aria-modal="true" style="text-align:center"><h1>Ikut menebar kebaikan lewat JLB</h1>
    <p>${kid ? 'Kata Rasulullah: siapa yang menunjukkan kebaikan, pahalanya seperti orang yang mengerjakannya. Kalau JLB terasa bermanfaat, kamu boleh ikut menjaganya tetap hidup, supaya kebaikannya sampai ke lebih banyak keluarga. Tidak ada hadiah atau XP, cukup doa kebaikan.'
      : 'JLB dibuat gratis agar setiap keluarga bisa belajar dan bertumbuh bersama. Kalau JLB terasa bermanfaat, kamu boleh ikut menjaganya tetap hidup. Tidak ada kewajiban, dan berapa pun nilainya berarti.'}</p>
    <p class="jmut">${kid ? 'HR. Muslim · sudah diperiksa ustadz' : 'Sedekah tidak akan mengurangi harta (HR. Muslim) · sudah diperiksa ustadz'}</p>
    <button class="jb navy block" data-donasi="go">Lihat QRIS</button><button class="jb ghost block" data-donasi="x">${kid ? 'Nanti ya' : 'Nanti saja'}</button>
    <span class="jmut">Muncul sekali tiap Jumat. Selalu ada di Saya → Tentang dan kontak.</span></div>`;
  document.body.appendChild(el);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-donasi]'); if (!b || !b.dataset.donasi) return;
  const sh = b.closest('.jsheet'); if (sh) sh.remove();
  if (b.dataset.donasi === 'go') location.hash = '#donasi';
});
