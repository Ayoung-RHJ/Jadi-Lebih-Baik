/* =========================================================
   jlb84 · Main bersama Musim 3: tiga permainan baru permintaan anak-anak
   1. Jimon dan Hudhud (terbang ala flappy, kisah QS An-Naml)
   2. Jimon Pemburu Cicak (karet gelang; kepala = sekali pukul 100 poin, terinspirasi hadits riwayat Muslim)
   3. Mochi Jimon (bikin kue seperti Mochocho Maker: adonan, isi, bungkus, gambar cap, panggang, belah, galeri)
   Gambar Gem belum ada: semua digambar dengan kode dulu. Setiap nama yang dimasukkan ke M3HAS akan dimuat
   dari img/jlb/main2/<nama>.webp dan menggantikan gambar kode (tanpa 404 sebelum filenya ada).
   ========================================================= */
const G3 = {};   // registered here; js/jlb_main2.js g2Run looks in G3 too (the two files load in parallel)
const M3HAS = new Set(['h_naik1', 'h_naik2', 'h_oleng', 'bg_langit', 'bg_senja2', 'bg_malam', 'o_kurma', 'i_kurma', 'ck_cicak', 'ck_tanpaekor', 'ck_ketapel', 'bg_dinding']);   // jlb84: aset Gem sudah masuk
const m3imgs = list => list.filter(n => n.includes('/') || !/^(h_|ck_|mo_|bg_langit|bg_senja2|bg_malam|bg_dinding|bg_toko|o_kurma|i_kurma)/.test(n) || M3HAS.has(n));
const LINE = '#45506A';
function m3path(c, fill, lw = 3) { c.fillStyle = fill; c.fill(); c.lineWidth = lw; c.strokeStyle = LINE; c.stroke(); }

/* ======== 1. Jimon dan Hudhud (flappy) ======== */
function drawHudhud(c, x, y, s, flap, tilt, hurt) {   // code-drawn hoopoe carrying Jimon; s = body length
  c.save(); c.translate(x, y); c.rotate(tilt); c.lineJoin = c.lineCap = 'round';
  if (hurt) c.globalAlpha = .55 + .45 * Math.abs(Math.sin(hurt * 20));
  const w = s * .5;
  /* tail: black and white bands */
  c.beginPath(); c.moveTo(-w * .7, -s * .02); c.lineTo(-w * 1.25, -s * .12); c.lineTo(-w * 1.28, s * .1); c.closePath(); m3path(c, '#2E3446');
  c.beginPath(); c.moveTo(-w * 1.05, -s * .1); c.lineTo(-w * 1.1, s * .07); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke();
  /* body */
  c.beginPath(); c.ellipse(0, 0, w * .82, s * .2, 0, 0, Math.PI * 2); m3path(c, '#E9A15A');
  /* head + crest */
  for (let i = 0; i < 5; i++) { const a = -2.3 + i * .32; c.beginPath(); c.ellipse(w * .78 + Math.cos(a) * s * .17, -s * .2 + Math.sin(a) * s * .17, s * .05, s * .13, a + 1.57, 0, Math.PI * 2); m3path(c, '#F0A64E', 2);
    c.beginPath(); c.arc(w * .78 + Math.cos(a) * s * .27, -s * .2 + Math.sin(a) * s * .27, s * .025, 0, 7); c.fillStyle = '#2E3446'; c.fill(); }
  c.beginPath(); c.arc(w * .82, -s * .12, s * .14, 0, Math.PI * 2); m3path(c, '#EDAA62');
  c.beginPath(); c.moveTo(w * .93, -s * .11); c.quadraticCurveTo(w * 1.35, -s * .04, w * 1.5, s * .06); c.quadraticCurveTo(w * 1.3, -s * .01, w * .93, -s * .05); m3path(c, '#3A3F52', 2);
  c.beginPath(); c.arc(w * .86, -s * .15, s * .03, 0, 7); c.fillStyle = '#1D2233'; c.fill();
  /* Jimon riding (picture from Pulang if present, else a small white cat) */
  const J = drawHudhud.j;
  if (J) { const jw = s * .95; dImg(c, J, -w * .05, -s * .22, jw, hOf(J, jw), { ay:.85 }); }
  else { c.beginPath(); c.ellipse(-w * .05, -s * .32, s * .26, s * .15, 0, 0, 7); m3path(c, '#fff'); }
  /* wing over Jimon's legs, flapping */
  const k = Math.sin(flap) ;
  c.save(); c.translate(-w * .1, -s * .02); c.rotate(-.35 + k * .75);
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-w * .4, -s * .45, -w * .95, -s * .3); c.quadraticCurveTo(-w * .55, s * .02, 0, s * .08); c.closePath(); m3path(c, '#2E3446');
  for (let i = 1; i <= 3; i++) { c.beginPath(); c.moveTo(-w * .22 * i, -s * .06 * i + s * .02); c.lineTo(-w * .22 * i - w * .08, -s * .1 * i - s * .02); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); }
  c.restore(); c.restore();
}
function drawPalm(c, x, top, base, w) {   // a date palm from the ground up to "top"
  const h = base - top; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x - w * .16, base); c.quadraticCurveTo(x - w * .1, top + h * .5, x - w * .08, top + w * .2); c.lineTo(x + w * .08, top + w * .2); c.quadraticCurveTo(x + w * .1, top + h * .5, x + w * .16, base); c.closePath(); m3path(c, '#B07A4A');
  for (let y = top + w * .5; y < base; y += w * .32) { c.beginPath(); c.moveTo(x - w * .13, y); c.lineTo(x + w * .13, y - w * .06); c.lineWidth = 2; c.strokeStyle = '#7E5532'; c.stroke(); }
  for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6; c.save(); c.translate(x, top + w * .22); c.rotate(a + Math.PI / 2);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(w * .22, -w * .32, w * .05, -w * .72); c.quadraticCurveTo(-w * .06, -w * .35, 0, 0); m3path(c, i % 2 ? '#4FAE62' : '#3E9A52', 2.5); c.restore(); }
  c.beginPath(); c.arc(x - w * .1, top + w * .32, w * .07, 0, 7); c.arc(x + w * .08, top + w * .34, w * .07, 0, 7); m3path(c, '#8A4B26', 2);
}
function drawPalmImg(c, im, x, top, base, w) {   // Gem palm keeps its shape; a slice of the trunk repeats down to the ground
  const h = hOf(im, w), sx = im.width * .4, sw = im.width * .2, sy = im.height * .8, sh = im.height * .19, tw = w * .2, th = tw * sh / sw;
  for (let y = top + h - th * .5; y < base; y += th - 1) c.drawImage(im, sx, sy, sw, sh, x - tw / 2, y, tw, th);
  c.drawImage(im, x - w / 2, top, w, h);
}
function drawKurma(c, x, y, r) { c.save(); c.translate(x, y); c.rotate(.5); c.beginPath(); c.ellipse(0, 0, r * .62, r, 0, 0, 7); m3path(c, '#8B4A22', 2.5);
  c.beginPath(); c.ellipse(-r * .2, -r * .35, r * .14, r * .3, 0, 0, 7); c.fillStyle = 'rgba(255,255,255,.45)'; c.fill(); c.restore(); }
const HUD_KISAH = [
  ['Hudhud membawa kabar penting', 'Burung Hudhud melapor kepada Nabi Sulaiman tentang negeri Saba’ yang jauh (QS An-Naml: 20–22).'],
  ['Hudhud si pengantar surat', 'Nabi Sulaiman menitipkan suratnya kepada Hudhud untuk diantar ke Ratu Saba’ (QS An-Naml: 28).'],
  ['Surat yang dibuka dengan basmalah', 'Surat Nabi Sulaiman dimulai dengan Bismillahirrahmanirrahim (QS An-Naml: 30). Yuk biasakan membaca basmalah!']
];
G3.terbang = {
  imgs:m3imgs(['h_naik1', 'h_naik2', 'h_oleng', 'bg_langit', 'bg_senja2', 'bg_malam', 'o_kurma', 'i_kurma', 'awan_petir', 'bintang', 'j_luncur', 'bg_pulang_siang', 'bg_pulang_senja']),
  init(S) {
    const { W, H } = S; drawHudhud.j = S.I.j_luncur;
    Object.assign(S, { by:H * .42, vy:0, go:false, flap:0, tilt:0, obs:[], items:[], next:W * .9, off:0, gates:0, kurma:0, hp:3, hurt:0, ph:0 });
    S.bx = W * .28; S.bs = W * .26; S.ground = H - H * .06;
  },
  down(S) {
    if (S.over) return;
    if (!S.go) { S.go = true; jvoice('c_mulai'); }
    S.vy = -S.H * .58; S.flap = 0; sfx('jump');
  },
  step(S, dt) {
    const { W, H } = S;
    S.flap += dt * (S.vy < 0 ? 26 : 9); if (S.hurt > 0) S.hurt -= dt;
    if (!S.go) { S.by = H * .42 + Math.sin(S.t * 3) * 10; return; }
    const sp = W * (.42 + Math.min(.2, S.gates * .008));
    S.vy += H * 1.75 * dt; S.vy = Math.min(S.vy, H * .9); S.by += S.vy * dt; S.tilt = Math.max(-.45, Math.min(.7, S.vy / H * .9));
    if (S.by < S.bs * .3) { S.by = S.bs * .3; S.vy = 0; }
    if (S.by > S.ground - S.bs * .15) { S.by = S.ground - S.bs * .15; S.vy = -H * .62; S.hit = 1; }
    S.off += sp * dt; S.next -= sp * dt;
    if (S.next <= 0) {
      const gap = H * Math.max(.29, .38 - S.gates * .004), mid = H * (.3 + Math.random() * .36);
      S.obs.push({ x:W + W * .15, top:mid - gap / 2, bot:mid + gap / 2, w:W * .26, done:0 });
      if (Math.random() < .7) S.items.push({ x:W + W * .15, y:mid + (Math.random() - .5) * gap * .35, k:Math.random() < .2 ? 'bintang' : 'kurma' });
      S.next = W * (.62 + Math.random() * .1);
    }
    const bx = S.bx, by = S.by, r = S.bs * .24;
    S.obs.forEach(o => {
      o.x -= sp * dt;
      if (!o.done && o.x + o.w * .2 < bx) { o.done = 1; S.gates++; S.score++; sfx('pop'); if (S.gates % 10 === 0) { popText(S, 'MasyaAllah!', W / 2, H * .25); jvoice('v_pendek_horee'); } }
      const inX = Math.abs(o.x - bx) < o.w * .2 + r;
      if (inX && S.hurt <= 0 && (by - r * .8 < o.top || by + r * .8 > o.bot)) S.hit = 1;
    });
    S.items.forEach(it => { it.x -= sp * dt; if (!it.got && Math.hypot(it.x - bx, it.y - by) < r * 1.6) { it.got = 1; S.kurma++; const n = it.k === 'bintang' ? 3 : 1; S.score += n; sfx('plop'); popText(S, '+' + n, it.x, it.y - 20); } });
    S.obs = S.obs.filter(o => o.x > -o.w); S.items = S.items.filter(it => !it.got && it.x > -40);
    if (S.hit) { S.hit = 0; if (S.hurt <= 0) { S.hp--; S.hurt = 1.6; sfx('bad'); jbuzz(40); popText(S, S.hp ? 'Aduh!' : 'Capek…', bx, by - 40, '#EB5757'); if (!S.hp) { S.over = 'capek'; S.overWait = 1.3; } } }
    S.ph = S.gates < 10 ? 0 : S.gates < 20 ? 1 : 2;
  },
  draw(S, c, dt) {
    const { W, H, I } = S;
    /* sky by phase: day, dusk, night (crossfade) */
    S.phT = S.phT ?? 0; S.phT += ((S.ph) - S.phT) * Math.min(1, (dt || 0) * 1.5);
    const sk = [['#8FD3FF', '#DDF3FF'], ['#F6A96B', '#FFE0B0'], ['#1E2B5C', '#4B3F7A']];
    const lerp = (a, b, t) => { const p = x => [1, 3, 5].map(i => parseInt(x.substr(i, 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; };
    const i0 = Math.floor(S.phT), t = S.phT - i0, a = sk[i0], b = sk[Math.min(2, i0 + 1)];
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, lerp(a[0], b[0], t)); gr.addColorStop(1, lerp(a[1], b[1], t)); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    if (S.phT > 1.2) { c.fillStyle = `rgba(255,255,255,${Math.min(1, S.phT - 1.2)})`; for (let i = 0; i < 26; i++) { const x = ((i * 97 + 13) % W + W - (S.off * .05) % W) % W, y = (i * 53) % (H * .55); c.fillRect(x, y, 2, 2); } }
    const far = [I.bg_langit || I.bg_pulang_siang, I.bg_senja2 || I.bg_pulang_senja, I.bg_malam || I.bg_pulang_senja];
    const fh = H * .34, fi = far[Math.round(S.phT)]; tileX(c, fi, -S.off * .25, S.ground - fh + 6, fh, W, I.bg_langit ? 1 : S.phT > 1.5 ? .55 : .9);
    S.obs.forEach(o => {
      /* top: thunder clouds stacked down to the gap; bottom: a date palm from the ground */
      const cw = o.w * 1.15, ch = hOf(I.awan_petir, cw);
      for (let y = o.top; y > -ch; y -= ch * .62) dImg(c, I.awan_petir, o.x, y, cw, ch, { ay:.85 });
      if (I.o_kurma) drawPalmImg(c, I.o_kurma, o.x, o.bot - o.w * .15, S.ground + 4, o.w * 1.35); else drawPalm(c, o.x, o.bot, S.ground + 4, o.w);
    });
    S.items.forEach(it => it.k === 'bintang' ? dImg(c, I.bintang, it.x, it.y, 34, hOf(I.bintang, 34)) : I.i_kurma ? dImg(c, I.i_kurma, it.x, it.y, 26, hOf(I.i_kurma, 26)) : drawKurma(c, it.x, it.y, 12));
    c.fillStyle = S.phT > 1.5 ? '#C9A36A' : '#E8C887'; c.fillRect(0, S.ground, W, H - S.ground); c.fillStyle = 'rgba(69,80,106,.5)'; c.fillRect(0, S.ground, W, 3);
    const sprite = S.hurt > 0 && I.h_oleng ? I.h_oleng : Math.sin(S.flap) > 0 ? I.h_naik1 : I.h_naik2;
    if (sprite) dImg(c, sprite, S.bx, S.by, S.bs * 1.5, hOf(sprite, S.bs * 1.5), { rot:S.tilt * .6, alpha:S.hurt > 0 ? .55 + .45 * Math.abs(Math.sin(S.hurt * 20)) : 1 });
    else drawHudhud(c, S.bx, S.by, S.bs, S.flap, S.tilt * .6, S.hurt > 0 ? S.hurt : 0);
    pill(c, '🌴 ' + S.gates + '   ⭐ ' + S.kurma, 10, 10); pill(c, '❤'.repeat(Math.max(0, S.hp)) + '♡'.repeat(3 - Math.max(0, S.hp)), W - 10, 10, 'right');
    if (!S.go) { c.font = '900 22px system-ui, sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = '#fff'; c.strokeText('Ketuk untuk terbang!', W / 2, H * .64); c.fillStyle = '#0F1D3D'; c.fillText('Ketuk untuk terbang!', W / 2, H * .64); c.textAlign = 'left'; }
  },
  end(S) { const k = jpick(HUD_KISAH);
    return ['Hudhud terbang melewati ' + S.gates + ' gerbang!', S.score + ' poin. ' + k[0] + ': ' + k[1], S.score >= 20 ? 'v_puji_bangga' : 'v_pendek_horee', JPOSE('sorak')]; }
};

/* ======== 2. Jimon Pemburu Cicak (karet gelang) ======== */
function drawCicak(c, q, I) {   // q: x, y, a (heading), L (length), wig, tail (true while attached), gold, dead
  c.save(); c.translate(q.x, q.y); c.rotate(q.a + Math.PI / 2); if (q.dead) c.scale(1 + q.dead * .3, 1 + q.dead * .3);
  c.globalAlpha = q.dead ? Math.max(0, 1 - q.dead * 1.4) : 1;
  const L = q.L, body = q.gold ? '#F2C94C' : '#C9C28E', leg = Math.sin(q.wig) * .5;
  if (I.ck_cicak) {
    if (q.gold) { c.beginPath(); c.ellipse(0, L * .3, L * .3, L * .5, 0, 0, 7); const g = c.createRadialGradient(0, L * .3, 0, 0, L * .3, L * .5); g.addColorStop(0, 'rgba(242,201,76,.75)'); g.addColorStop(1, 'rgba(242,201,76,0)'); c.fillStyle = g; c.fill();
      if ('filter' in c) c.filter = 'sepia(1) saturate(3.5) brightness(1.15)'; }
    const im = q.tail ? I.ck_cicak : (I.ck_tanpaekor || I.ck_cicak), w = L * .556;
    if (q.dead) c.rotate(Math.PI);
    c.drawImage(im, -w / 2, -L * 1.1 * .12, w, L * 1.1); if ('filter' in c) c.filter = 'none';
    if (q.stun > 0) { c.font = '900 ' + Math.round(L * .14) + 'px system-ui'; c.textAlign = 'center'; c.fillStyle = '#F2C94C'; c.fillText('✦', L * .14, -L * .08); c.fillText('✦', -L * .14, -L * .02); c.textAlign = 'left'; }
    c.restore(); return; }
  c.lineJoin = c.lineCap = 'round';
  [[-1, .12, leg], [1, .12, -leg], [-1, .42, -leg], [1, .42, leg]].forEach(([s, y, k]) => {   // legs
    c.beginPath(); c.moveTo(s * L * .05, y * L); c.quadraticCurveTo(s * L * .16, y * L - L * .02 + k * L * .06, s * L * .2, y * L - L * .08 + k * L * .1); c.lineWidth = L * .045; c.strokeStyle = LINE; c.stroke(); c.lineWidth = L * .025; c.strokeStyle = body; c.stroke(); });
  if (q.tail) { c.beginPath(); c.moveTo(0, L * .5); c.quadraticCurveTo(Math.sin(q.wig * .5) * L * .14, L * .75, Math.sin(q.wig * .5 + 1) * L * .06, L * .98); c.lineWidth = L * .07; c.strokeStyle = LINE; c.stroke(); c.lineWidth = L * .045; c.strokeStyle = body; c.stroke(); }
  c.beginPath(); c.ellipse(0, L * .28, L * .085, L * .24, 0, 0, 7); m3path(c, body, 2.5);
  c.beginPath(); c.ellipse(0, -L * .02, L * .085, L * .1, 0, 0, 7); m3path(c, body, 2.5);   // head
  c.fillStyle = '#1D2233'; [-1, 1].forEach(s => { c.beginPath(); c.arc(s * L * .055, -L * .04, L * .022, 0, 7); c.fill(); });
  if (q.dead) { c.strokeStyle = '#1D2233'; c.lineWidth = 2; [-1, 1].forEach(s => { c.beginPath(); c.moveTo(s * L * .055 - 3, -L * .04 - 3); c.lineTo(s * L * .055 + 3, -L * .04 + 3); c.moveTo(s * L * .055 + 3, -L * .04 - 3); c.lineTo(s * L * .055 - 3, -L * .04 + 3); c.stroke(); }); }
  if (q.gold) { c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(-L * .03, L * .2, L * .025, 0, 7); c.fill(); }
  c.restore();
}
function drawWall(c, W, H, S) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#FFF4DE'); g.addColorStop(1, '#F7E3C0'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(214,180,130,.18)'; for (let y = 30; y < H; y += 60) c.fillRect(0, y, W, 2);
  /* window */
  const wx = W * .08, wy = H * .14, ww = W * .34, wh = H * .2; c.beginPath(); c.roundRect ? c.roundRect(wx, wy, ww, wh, 8) : c.rect(wx, wy, ww, wh);
  const sk = c.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, '#24305E'); sk.addColorStop(1, '#5B4F8C'); m3path(c, sk);
  c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2); c.lineWidth = 4; c.strokeStyle = '#E9D2A8'; c.stroke();
  c.beginPath(); c.arc(wx + ww * .75, wy + wh * .28, 9, 0, 7); c.fillStyle = '#FFF3B0'; c.fill();
  c.fillStyle = '#D9B98C'; c.fillRect(0, H - H * .12, W, H * .12); c.fillStyle = 'rgba(69,80,106,.4)'; c.fillRect(0, H - H * .12, W, 3);
}
function drawProps(c, W, H, S) {   // photo and lamp stay code-drawn (they swing and are hit-tested), also over the Gem wall
  /* photo frame */
  const P = S.photo; c.save(); c.translate(P.x, P.y); c.rotate(P.sw * .2);
  c.beginPath(); c.rect(-P.w / 2, 0, P.w, P.h); m3path(c, '#B07A4A'); c.beginPath(); c.rect(-P.w / 2 + 7, 7, P.w - 14, P.h - 14); m3path(c, '#CFE8FF', 2);
  c.fillStyle = '#7FB069'; c.fillRect(-P.w / 2 + 7, P.h * .62, P.w - 14, P.h * .38 - 7);
  [[-.22, .5, '#F2994A'], [0, .45, '#EB5757'], [.22, .52, '#2F80ED']].forEach(([dx, dy, col]) => { c.beginPath(); c.arc(dx * P.w, P.h * dy - 10, 7, 0, 7); m3path(c, '#FFD9B0', 1.5); c.beginPath(); c.ellipse(dx * P.w, P.h * dy + 6, 8, 11, 0, 0, 7); m3path(c, col, 1.5); });
  c.restore();
  /* hanging lamp */
  const Lp = S.lamp; c.save(); c.translate(Lp.x, 0); c.rotate(Lp.sw * .35);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, Lp.y); c.lineWidth = 3; c.strokeStyle = LINE; c.stroke();
  c.beginPath(); c.moveTo(-Lp.r, Lp.y + Lp.r * .7); c.quadraticCurveTo(0, Lp.y - Lp.r * .6, Lp.r, Lp.y + Lp.r * .7); c.closePath(); m3path(c, '#2F9E8F');
  c.beginPath(); c.arc(0, Lp.y + Lp.r * .72, Lp.r * .32, 0, Math.PI); m3path(c, '#FFF3B0', 2);
  c.restore();
}
G3.cicak = {
  imgs:m3imgs(['bg_dinding', 'ck_cicak', 'ck_tanpaekor', 'ck_ketapel', 'jimon/pose/p_menunjuk.webp']), dur:() => 45,
  init(S) {
    const { W, H } = S;
    Object.assign(S, { qs:[], shots:[], tails:[], spawn:.4, kills:0, one:0, reload:0, combo:0, aim:null });
    S.lamp = { x:W * .7, y:H * .12, r:W * .09, sw:0, vs:0 }; S.photo = { x:W * .72, y:H * .36, w:W * .26, h:W * .22, sw:0, vs:0 };
    S.gun = { x:W / 2, y:H - H * .13 };
    if (S.I.ck_ketapel) { const jh = H * .2, jw = wOf(S.I.ck_ketapel, jh); S.gun = { x:W / 2 + jw * .26, y:H + 4 - jh * .93 }; }
  },
  spawnQ(S) {
    const { W, H } = S, side = Math.floor(Math.random() * 3), L = W * (.2 + Math.random() * .05), gold = S.t > 8 && Math.random() < .12;
    const p = side === 0 ? { x:-L * .4, y:H * (.1 + Math.random() * .55), a:0 } : side === 1 ? { x:W + L * .4, y:H * (.1 + Math.random() * .55), a:Math.PI } : { x:W * (.15 + Math.random() * .7), y:-L * .4, a:Math.PI / 2 };
    S.qs.push(Object.assign(p, { L, gold, tail:true, hits:0, wig:0, sp:W * (gold ? .34 : .16 + Math.min(.12, S.t * .003)), turn:0, stun:0, flee:0, pause:Math.random() * .5, dead:0 }));
  },
  down(S, x, y) {
    if (S.over || S.reload > 0) return;
    S.reload = .28; sfx('jump'); jbuzz(6);
    const d = Math.hypot(x - S.gun.x, y - S.gun.y);
    S.shots.push({ x0:S.gun.x, y0:S.gun.y, x, y, t:0, T:Math.min(.24, .08 + d / S.H * .22), rot:0 });
  },
  part(S, q, x, y) {   // where did the band land on this gecko? 'head', 'body', 'tail' or null
    const ca = Math.cos(q.a), sa = Math.sin(q.a), dx = x - q.x, dy = y - q.y;
    const f = dx * ca + dy * sa, s = -dx * sa + dy * ca, L = q.L;   // f: forward along heading, s: sideways
    const tol = L * .05;
    if (Math.hypot(f - L * .02, s) < L * .12 + tol) return 'head';
    if (f < -L * .02 && f > -L * .54 && Math.abs(s) < L * .12 + tol) return 'body';
    if (q.tail && f <= -L * .5 && f > -L * 1.02 && Math.abs(s) < L * .11 + tol) return 'tail';
    return null;
  },
  land(S, sh) {
    const { x, y } = sh;
    const q = S.qs.filter(q => !q.dead).map(q => [q, G3.cicak.part(S, q, x, y)]).find(([, p]) => p);
    if (q) {
      const [Q, p] = q; Q.hits++;
      if (p === 'tail') { Q.tail = false; Q.flee = 2.2; Q.turn = (Math.random() < .5 ? 1 : -1) * 2.4;
        S.tails.push({ x:Q.x - Math.cos(Q.a) * Q.L * .75, y:Q.y - Math.sin(Q.a) * Q.L * .75, a:Q.a, L:Q.L, t:0 }); sfx('wob'); popText(S, 'Ekornya lepas!', x, y - 20, '#6B7A99');
        if (Q.hits >= 3) G3.cicak.kill(S, Q, x, y); return; }
      if (p === 'head' || Q.hits >= 3) return G3.cicak.kill(S, Q, x, y);
      Q.stun = .45; Q.flee = 1.6; Q.turn = (Math.random() < .5 ? 1 : -1) * 2; sfx('thud'); jbuzz(15); popText(S, 'Kena badan!', x, y - 20, '#F2994A'); return;
    }
    const L = S.lamp, P = S.photo;
    if (Math.hypot(x - L.x, y - L.y - L.r * .2) < L.r * 1.1) { L.vs += 3; sfx('bad'); popText(S, 'Awas lampunya!', x, y - 20, '#6B7A99'); if (!S.warnL) { S.warnL = 1; jvoice('v_pendek_eh'); } return; }
    if (Math.abs(x - P.x) < P.w / 2 && y > P.y && y < P.y + P.h) { P.vs += 3; sfx('bad'); popText(S, 'Fotonya miring!', x, y - 20, '#6B7A99'); return; }
    S.combo = 0;
  },
  kill(S, Q, x, y) {
    const n = (Q.hits <= 1 ? 100 : Q.hits === 2 ? 70 : 50) * (Q.gold ? 2 : 1);
    Q.dead = .001; S.kills++; S.score += n; S.combo++; if (Q.hits <= 1) S.one++;
    sfx('pop'); jbuzz(25); popText(S, '+' + n + (Q.hits <= 1 ? ' Sekali pukul!' : ''), x, y - 24, Q.gold ? '#F2C94C' : '#27AE60');
    if (Q.hits <= 1 && S.one === 1) jvoice('v_pendek_horee');
  },
  step(S, dt) {
    const { W, H } = S, C = G3.cicak;
    if (S.reload > 0) S.reload -= dt;
    S.spawn -= dt; const alive = S.qs.filter(q => !q.dead).length;
    if (S.spawn <= 0 && S.t < 43 && alive < 2 + Math.min(3, Math.floor(S.t / 12))) { C.spawnQ(S); S.spawn = Math.max(.7, 1.8 - S.t * .025); }
    [S.lamp, S.photo].forEach(o => { o.vs += -o.sw * 30 * dt; o.vs *= Math.pow(.25, dt); o.sw += o.vs * dt; });
    S.qs.forEach(q => {
      if (q.dead) { q.dead += dt; q.y += dt * H * .5 * q.dead * 3; q.a += dt * 6; return; }
      if (q.stun > 0) { q.stun -= dt; return; }
      if (q.pause > 0) { q.pause -= dt; if (q.pause <= 0 && !q.flee) q.turn = (Math.random() - .5) * 2.4; return; }
      if (q.flee > 0) q.flee -= dt;
      const sp = q.sp * (q.flee > 0 ? 2.1 : 1) * (q.tail ? 1 : 1.25);
      q.a += q.turn * dt; q.turn *= Math.pow(.4, dt);
      /* stay on the wall: steer back toward the middle near the edges (except while entering) */
      const m = q.L * .5, inside = q.x > m && q.x < W - m && q.y > m && q.y < H * .8;
      if (inside) q.in = 1;
      if (q.in && !inside && q.flee <= 0) { const want = Math.atan2(H * .4 - q.y, W / 2 - q.x); let d = want - q.a; d = Math.atan2(Math.sin(d), Math.cos(d)); q.a += d * Math.min(1, dt * 4); }
      q.x += Math.cos(q.a) * sp * dt; q.y += Math.sin(q.a) * sp * dt; q.wig += dt * sp / q.L * 9;
      if (!q.flee && Math.random() < dt * .6) { q.pause = .3 + Math.random() * .9; }
      if (q.in && q.flee > 0 && (q.x < -q.L || q.x > W + q.L || q.y < -q.L)) q.gone = 1;   // a scared gecko may escape
    });
    S.qs = S.qs.filter(q => !q.gone && q.dead < .8 && q.y < H + q.L);
    S.shots.forEach(s => { s.t += dt; s.rot += dt * 18; if (s.t >= s.T && !s.hit) { s.hit = 1; C.land(S, s); } });
    S.shots = S.shots.filter(s => s.t < s.T + .25);
    S.tails.forEach(t => t.t += dt); S.tails = S.tails.filter(t => t.t < 1.6);
    if (S.t >= 45 && !S.over) { S.over = 'waktu'; S.overWait = 1.2; }
  },
  draw(S, c) {
    const { W, H, I } = S;
    if (I.bg_dinding) cover(c, I.bg_dinding, W, H); else drawWall(c, W, H, S);
    drawProps(c, W, H, S);
    S.tails.forEach(t => { c.save(); c.translate(t.x, t.y); c.rotate(t.a + Math.PI / 2 + Math.sin(t.t * 22) * .5 * (1 - t.t / 1.6)); c.globalAlpha = Math.max(0, 1 - t.t / 1.6);
      c.beginPath(); c.moveTo(0, -t.L * .25); c.quadraticCurveTo(t.L * .08, 0, 0, t.L * .23); c.lineWidth = t.L * .07; c.strokeStyle = LINE; c.stroke(); c.lineWidth = t.L * .045; c.strokeStyle = '#C9C28E'; c.stroke(); c.restore(); });
    S.qs.forEach(q => drawCicak(c, q, I));
    /* bands in flight: a little rubber ring that shrinks toward the wall */
    S.shots.forEach(s => { const k = Math.min(1, s.t / s.T), x = s.x0 + (s.x - s.x0) * k, y = s.y0 + (s.y - s.y0) * k - Math.sin(k * Math.PI) * 30, r = 16 - k * 8;
      if (s.t > s.T) { c.globalAlpha = 1 - (s.t - s.T) / .25; }
      c.beginPath(); c.ellipse(x, y, r, r * .55, s.rot, 0, 7); c.lineWidth = 4; c.strokeStyle = '#E94B8A'; c.stroke(); c.globalAlpha = 1; });
    /* Jimon with the slingshot at the bottom */
    const g = S.gun, jh = H * .2, J = I.ck_ketapel || I.p_menunjuk;
    if (J) dImg(c, J, W / 2, H + 4, wOf(J, jh), jh, { ay:1 });
    if (!I.ck_ketapel) { c.save(); c.translate(g.x + jh * .28, H - jh * .55); c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 30); c.lineTo(0, 6); c.moveTo(0, 6); c.lineTo(-12, -14); c.moveTo(0, 6); c.lineTo(12, -14); c.lineWidth = 9; c.strokeStyle = LINE; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#A0703C'; c.stroke();
      c.beginPath(); c.moveTo(-12, -14); c.quadraticCurveTo(0, S.reload > 0 ? -4 : 4, 12, -14); c.lineWidth = 3; c.strokeStyle = '#E94B8A'; c.stroke(); c.restore(); }
    pill(c, '🦎 ' + S.kills + '   ⭐ ' + S.score, 10, 10);
    if (S.t < 3) { c.font = '800 17px system-ui, sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = '#fff'; const tx = 'Bidik kepalanya: sekali kena 100 poin!';
      c.strokeText(tx, W / 2, H * .62); c.fillStyle = '#0F1D3D'; c.fillText(tx, W / 2, H * .62); c.textAlign = 'left'; }
  },
  end(S) { return [S.kills + ' cicak, ' + S.score + ' poin!', (S.one ? S.one + ' kali sekali pukul. ' : '') + 'Dalam hadits riwayat Muslim, membunuh cicak dengan pukulan pertama mendapat 100 kebaikan, pukulan berikutnya lebih sedikit.', S.score >= 600 ? 'v_puji_bangga' : 'v_pendek_horee', JPOSE('sorak')]; }
};


/* ======== 3. Kue Dorayaki Jimon (seperti Mochocho Maker: gambar anak jadi cetakan dan cap kue) ========
   Bentuk: 5 bentuk siap (gambar Gem kd_b_*) atau gambar sendiri (garis jari, diisi tekstur Gem).
   Langkah: 0 bentuk, 1 isi, 2 tuang, 3 panggang (2 sisi), 4 cap, 5 belah, 6 hasil + Galeri Kue (12, ikut sinkron). Tanpa skor. */
const KD_BENTUK = [['bulat', 'Bulat'], ['hati', 'Hati'], ['bintang', 'Bintang'], ['ikan', 'Ikan'], ['kucing', 'Kucing']];
const KD_ISI = [['kacang', 'Kacang merah'], ['cokelat', 'Cokelat'], ['keju', 'Keju'], ['srikaya', 'Srikaya'], ['stroberi', 'Stroberi'], ['pisang', 'Pisang karamel']];
const KD_MAX = 12, KD_STEPS = ['Bentuk', 'Isi', 'Tuang', 'Panggang', 'Cap', 'Belah'];
const KD_IMGS = ['bg_dapur_kue', 'kd_mentah', 'kd_matang', 'kd_cokelat', 'kd_cetakan_tutup', 'kd_kompor', 'j_koki_tuang', 'j_koki_balik', 'j_koki_makan']
  .concat(KD_BENTUK.map(b => 'kd_b_' + b[0]), KD_ISI.map(x => 'kd_t_' + x[0]));
const kdName = k => 'Dorayaki ' + (k.sh === 'gambar' ? 'buatanku' : (KD_BENTUK.find(b => b[0] === k.sh) || ['', ''])[1].toLowerCase()) + ' isi ' + (KD_ISI.find(x => x[0] === k.isi) || ['', ''])[1].toLowerCase();
const kdList = () => (jget('kue', []) || []).filter(k => k && k.sh);
const KDM = {}, kdMemo = (key, fn) => KDM[key] || (Object.keys(KDM).length > 40 && Object.keys(KDM).forEach(x => delete KDM[x]), KDM[key] = fn());
const kdKey = k => [k.sh, k.sh === 'gambar' ? (k.pts || []).map(p => p.join(',')).join(';').length + ':' + (k.pts || []).slice(0, 4).join('') : ''].join('|');
const kdCv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
/* the cake's outline as a mask (S x S px, transparent outside) */
function kdMask(I, k, S) { return kdMemo('m' + kdKey(k) + S, () => kdMask0(I, k, S)); }
function kdMask0(I, k, S) {
  const m = kdCv(S, S), c = m.getContext('2d');
  if (k.sh !== 'gambar') { const im = I['kd_b_' + k.sh]; if (im) { const s = Math.min(S * .96 / im.width, S * .96 / im.height); c.drawImage(im, (S - im.width * s) / 2, (S - im.height * s) / 2, im.width * s, im.height * s); } return m; }
  const P = k.pts || []; if (P.length < 3) return m;
  c.beginPath(); P.forEach(([x, y], i) => { const X = S / 2 + x / 50 * S * .46, Y = S / 2 + y / 50 * S * .46; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.closePath();
  c.fillStyle = '#000'; c.fill(); return m;
}
/* one texture filling the mask */
function kdTex(im, mask, alpha = 1) {
  const S = mask.width, o = kdCv(S, S), c = o.getContext('2d'); if (!im) return o;
  c.globalAlpha = alpha; const s = Math.max(S / im.width, S / im.height) * 1.05; c.drawImage(im, (S - im.width * s) / 2, (S - im.height * s) / 2, im.width * s, im.height * s);
  c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0); return o;
}
/* the whole cake (top + soft side), bake 0 raw .. 1 deep brown; cached per shape + bake step */
function kdCake(I, k, S, bake) {
  return kdMemo('c' + kdKey(k) + S + '|' + Math.round(bake * 20), () => kdCake0(I, k, S, bake));
}
function kdCake0(I, k, S, bake) {
  const mask = kdMask(I, k, S), o = kdCv(S, S * 1.08), c = o.getContext('2d');
  const side = kdTex(null, mask); { const sc = side.getContext('2d'); sc.drawImage(mask, 0, 0); sc.globalCompositeOperation = 'source-in'; sc.fillStyle = bake < .3 ? '#E9D9A6' : '#B9763A'; sc.fillRect(0, 0, S, S); }
  if (k.sh === 'gambar') c.drawImage(side, 0, S * .06);   // presets: the Gem picture already shows the side
  const top = kdCv(S, S), t = top.getContext('2d');
  if (k.sh !== 'gambar' && bake >= .3 && I['kd_b_' + k.sh]) t.drawImage(mask, 0, 0);
  else { t.drawImage(kdTex(I.kd_mentah, mask), 0, 0); if (bake > .05) t.drawImage(kdTex(I.kd_matang, mask, Math.min(1, bake / .45)), 0, 0); }
  if (bake > .7) t.drawImage(kdTex(I.kd_cokelat, mask, Math.min(.85, (bake - .7) / .3)), 0, 0);
  if (bake < .3 && k.sh !== 'gambar') t.drawImage(kdTex(I.kd_mentah, mask, 1 - bake / .3), 0, 0);
  /* darker rim, lighter middle: keeps the drawn shape looking soft and thick */
  t.globalCompositeOperation = 'source-atop'; const g = t.createRadialGradient(S * .42, S * .38, S * .05, S / 2, S / 2, S * .55);
  g.addColorStop(0, 'rgba(255,240,200,.28)'); g.addColorStop(.75, 'rgba(0,0,0,0)'); g.addColorStop(1, bake > .3 ? 'rgba(110,55,15,.35)' : 'rgba(180,150,90,.25)'); t.fillStyle = g; t.fillRect(0, 0, S, S);
  c.drawImage(top, 0, 0);
  return o;
}
/* burnt stamp lines, clipped to the cake */
function kdStamp(I, k, S) { return kdMemo('s' + kdKey(k) + S + '|' + JSON.stringify(k.cap || []).length + (k.cap || []).length, () => kdStamp0(I, k, S)); }
function kdStamp0(I, k, S) {
  const o = kdCv(S, S), c = o.getContext('2d'); if (!k.cap || !k.cap.length) return o;
  c.lineCap = c.lineJoin = 'round'; c.lineWidth = Math.max(3, S * .03); c.strokeStyle = 'rgba(92,45,14,.85)';
  k.cap.forEach(st => { c.beginPath(); st.forEach(([x, y], i) => { const X = S / 2 + x / 50 * S * .46, Y = S / 2 + y / 50 * S * .46; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); if (st.length === 1) c.lineTo(S / 2 + st[0][0] / 50 * S * .46 + .5, S / 2 + st[0][1] / 50 * S * .46); c.stroke(); });
  c.globalCompositeOperation = 'destination-in'; c.drawImage(kdMask(I, k, S), 0, 0); return o;
}
/* draw a finished cake (whole or split) centred at x,y with size S */
function kdDraw(c, I, k, x, y, S, split = 0) {
  const cake = kdCake(I, k, S, k.bake ?? .55), st = kdStamp(I, k, S), h = cake.height;
  c.save(); c.beginPath(); c.ellipse(x, y + S * .48, S * .42, S * .07, 0, 0, 7); c.fillStyle = 'rgba(69,50,30,.18)'; c.fill(); c.restore();
  if (!split) { c.drawImage(cake, x - S / 2, y - h / 2); c.drawImage(st, x - S / 2, y - h / 2); return; }
  const fill = I['kd_t_' + k.isi], gap = split * S * .22;
  if (fill) {   // the filling stretches between the halves and drips
    c.save(); c.beginPath(); c.ellipse(x, y, gap * .9 + S * .04, S * .3, 0, 0, 7);
    for (let i = 0; i < 3; i++) c.ellipse(x + (i - 1) * gap * .35, y + S * .3 + split * S * .06 * (1 + i % 2), S * .035, S * .05 + split * S * .05, 0, 0, 7);
    c.clip(); const s = S * .9 / fill.width; c.drawImage(fill, x - fill.width * s / 2, y - fill.height * s / 2, fill.width * s, fill.height * s); c.restore();
  }
  [-1, 1].forEach(sd => { c.save(); c.translate(x + sd * gap, y); c.rotate(sd * split * .12);
    const sx = sd < 0 ? 0 : cake.width / 2; c.drawImage(cake, sx, 0, cake.width / 2, h, sd < 0 ? -S / 2 : 0, -h / 2, S / 2, h); c.drawImage(st, sx, 0, st.width / 2, st.height, sd < 0 ? -S / 2 : 0, -h / 2, S / 2, st.height); c.restore(); });
  for (let i = 0; i < 3; i++) { const t = (performance.now() / 1400 + i / 3) % 1; c.globalAlpha = split * (1 - t) * .6; c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); const sx = x + (i - 1) * S * .08; c.moveTo(sx, y - S * .25 - t * S * .4); c.quadraticCurveTo(sx + 10, y - S * .35 - t * S * .4, sx, y - S * .45 - t * S * .4); c.stroke(); c.globalAlpha = 1; }
}
function kueRun(g) {
  JG.k = JG.k || { step:0, sh:'bulat', pts:null, isi:'kacang', pour:0, side:0, b:[0, 0], bake:0, cap:[], split:0 };
  const K = JG.k;
  if (!K.I) { gameShell(g, '<section class="jg2" id="jg2" style="--c:' + g.c + ';height:300px"><div class="jg2-load">Menyiapkan dapur…</div></section>', '');
    return g2Load(KD_IMGS).then(I => { K.I = I; if (JG && JG.k === K && document.body.dataset.view === 'main') kueRun(g); }); }
  const I = K.I, step = K.step;
  const chips = step === 0 ? `<div class="kd-chips">${KD_BENTUK.map(([k, n]) => `<button class="kd-chip ${K.sh === k ? 'on' : ''}" data-kdsh="${k}"><img src="${jimg('main2/kd_b_' + k + '.webp')}" alt="">${n}</button>`).join('')}<button class="kd-chip ${K.sh === 'gambar' ? 'on' : ''}" data-kdsh="gambar"><span>✏️</span>Gambar sendiri</button></div>`
    : step === 1 ? `<div class="kd-chips">${KD_ISI.map(([k, n]) => `<button class="kd-chip ${K.isi === k ? 'on' : ''}" data-kdisi="${k}"><img src="${jimg('main2/kd_isi_' + k + '.webp')}" alt="">${n}</button>`).join('')}</div>` : '';
  const ok0 = K.sh !== 'gambar' || (K.pts && K.pts.length >= 8);
  const ctrl = step === 0 ? chips + `<div class="jrow" style="gap:8px">${K.sh === 'gambar' ? jbtn('Hapus', 'data-kdclr', 'ghost') : ''}${jbtn('Pakai bentuk ini', 'data-kdgo' + (ok0 ? '' : ' disabled'), 'block')}</div>`
    : step === 1 ? chips + jbtn('Lanjut', 'data-kdgo', 'block')
    : step === 2 ? (K.pour >= 1 ? jbtn('Tutup dan panggang', 'data-kdgo', 'block') : '')
    : step === 3 ? jbtn(!K.on ? 'Nyalakan kompor' : K.side === 0 ? 'Balik!' : 'Angkat!', 'data-kdbake', 'block')
    : step === 4 ? `<div class="jrow" style="gap:8px">${jbtn('Hapus cap', 'data-kdclr', 'ghost')}${jbtn(K.cap.length ? 'Pakai cap ini' : 'Tanpa cap', 'data-kdgo')}</div>` : '';
  const tip = [K.sh === 'gambar' ? 'Gambar bentuk kuemu dengan satu tarikan jari. Ujungnya akan disambung otomatis.' : 'Pilih bentuk cetakan, atau gambar bentukmu sendiri.',
    'Pilih isi kuenya.', K.pour >= 1 ? 'Isinya sudah di tengah. Tutup dan panggang!' : 'TAHAN jari di cetakan untuk menuang adonan.',
    !K.on ? 'Nyalakan kompor dulu.' : K.side === 0 ? 'Sisi pertama dipanggang. Ketuk Balik saat jarum di hijau.' : 'Sisi kedua. Ketuk Angkat saat jarum di hijau.',
    'Gambar wajah atau hiasan dengan jari. Garisnya jadi cap di kue.', 'Usap ke SAMPING melintasi kue untuk membelahnya.'][step];
  const W = Math.min(($('#v-main') || document.body).clientWidth - 16, 480), H = Math.round(Math.min(W * 1.1, 520));
  gameShell(g, `<div class="mo-steps">${KD_STEPS.map((s, i) => `<span class="${i === step ? 'on' : i < step ? 'ok' : ''}">${i + 1}. ${s}</span>`).join('')}</div>
    <section class="jg2 mo-ar" id="jg2" style="--c:${g.c};height:${H}px"><canvas id="jg2c" aria-label="Kue Dorayaki Jimon"></canvas></section>
    <p class="mo-tip">${tip}</p>${ctrl}`, 'Langkah ' + (step + 1) + ' dari 6');
  const cv = $('#jg2c'), dpr = Math.min(2, devicePixelRatio || 1), c = cv.getContext('2d'), cw = $('#jg2').clientWidth;
  cv.width = Math.round(cw * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + 'px'; c.scale(dpr, dpr);
  const cx = cw / 2, cy = H * .52, S = Math.min(cw, H) * .62, Sp = Math.round(S * dpr);
  const toN = (x, y) => [Math.round((x - cx) / (S * .46) * 50), Math.round((y - cy) / (S * .46) * 50)];
  let last = 0, sw = null, line = null, hold = false;
  const frame = now => {
    if (!JG || JG.k !== K || JG.phase !== 'run' || !cv.isConnected || document.body.dataset.view !== 'main') return;
    const dt = Math.min(.05, last ? (now - last) / 1000 : 0); last = now; K.t = (K.t || 0) + dt;
    if (!window.JREST) {
      if (step === 2 && hold && K.pour < 1) { K.pour = Math.min(1, K.pour + dt / 1.8); if (K.pour >= 1) { sfx('plop'); jbuzz(15); kueRun(g); return; } }
      if (step === 3 && K.on && !K.done) { K.b[K.side] = Math.min(1, K.b[K.side] + dt / 4.5); if (K.b[K.side] >= 1) { kdFlip(g); return; } }
      if (step === 5 && K.splitGo) { K.split = Math.min(1, K.split + dt * 1.3); if (K.split >= 1 && !K.fin) { K.fin = 1; setTimeout(() => kdResult(g), 700); } }
    }
    cover(c, I.bg_dapur_kue, cw, H);
    const kk = { sh:K.sh, pts:K.pts, isi:K.isi, cap:K.cap, bake:K.bake };
    if (step === 0) {
      if (K.sh === 'gambar') {
        c.save(); c.setLineDash([8, 8]); c.beginPath(); c.arc(cx, cy, S * .46, 0, 7); c.lineWidth = 2; c.strokeStyle = 'rgba(69,80,106,.45)'; c.stroke(); c.restore();
        if (K.pts && K.pts.length > 2 && !line) drawMold(c, I, kk, cx, cy, S, Sp);
        const P = line || []; if (P.length > 1) { c.lineCap = c.lineJoin = 'round'; c.beginPath(); P.forEach(([x, y], i) => { const X = cx + x / 50 * S * .46, Y = cy + y / 50 * S * .46; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.lineWidth = 6; c.strokeStyle = '#45506A'; c.stroke(); }
      } else drawMold(c, I, kk, cx, cy, S, Sp);
    } else if (step === 1) {
      drawMold(c, I, kk, cx, cy, S, Sp);
      const b = I['kd_t_' + K.isi]; if (b) { c.save(); c.beginPath(); c.arc(cx, cy, S * .14, 0, 7); c.clip(); c.drawImage(b, cx - S * .16, cy - S * .16, S * .32, S * .32); c.restore(); c.beginPath(); c.arc(cx, cy, S * .14, 0, 7); c.lineWidth = 2; c.strokeStyle = 'rgba(69,50,30,.35)'; c.stroke(); }
    } else if (step === 2) {
      drawMold(c, I, kk, cx, cy, S, Sp);
      if (K.pour > 0) { const raw = kdMemo('r' + kdKey(kk) + Sp, () => kdTex(I.kd_mentah, kdMask(I, kk, Sp))); c.save(); c.beginPath(); c.arc(cx, cy, S * .75 * K.pour, 0, 7); c.clip(); c.drawImage(raw, cx - S / 2, cy - S / 2, S, S); c.restore(); }
      if (K.pour >= 1) { const b = I['kd_t_' + K.isi]; if (b) { c.save(); c.beginPath(); c.arc(cx, cy, S * .13, 0, 7); c.clip(); c.drawImage(b, cx - S * .15, cy - S * .15, S * .3, S * .3); c.restore(); } }
      const J = I.j_koki_tuang; if (J) dImg(c, J, cw - 8, H - 4, wOf(J, H * .34), H * .34, { ax:1, ay:1 });
      if (!hold && K.pour < 1) { c.globalAlpha = .6 + .4 * Math.sin(K.t * 5); pill(c, '👆 tahan di sini', cx, cy - 15, 'center'); c.globalAlpha = 1; }
    } else if (step === 3) {
      const st = I.kd_kompor, md = I.kd_cetakan_tutup, sw2 = cw * .6, sh2 = hOf(st, sw2), by = H * .86;
      if (st) dImg(c, st, cx, by, sw2, sh2, { ay:1 });
      if (md) { const mw = cw * .62, wob = K.flipT > 0 ? Math.sin(K.flipT * 20) * .25 : 0; dImg(c, md, cx + mw * .08, by - sh2 * .78, mw, hOf(md, mw), { ay:1, rot:wob }); }
      if (K.on) for (let i = 0; i < 3; i++) { const t = (K.t * .7 + i / 3) % 1; c.globalAlpha = (1 - t) * .7; c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; const x0 = cx - 30 + i * 30, y0 = by - sh2 * .78 - H * .12 - t * H * .2; c.beginPath(); c.moveTo(x0, y0 + 30); c.quadraticCurveTo(x0 + 14, y0 + 15, x0, y0); c.stroke(); c.globalAlpha = 1; }
      if (K.flipT > 0) K.flipT -= dt;
      const J = I[K.flipT > 0 ? 'j_koki_balik' : 'j_koki_tuang']; if (J && K.flipT > 0) dImg(c, J, 8, H - 4, wOf(J, H * .34), H * .34, { ax:0, ay:1 });
      /* heat meters for both sides */
      [0, 1].forEach(sd => { const mx = cw * .12, my = 16 + sd * 30, mw = cw * .76; c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(mx - 6, my - 4, mw + 12, 22);
        const gr = c.createLinearGradient(mx, 0, mx + mw, 0); gr.addColorStop(0, '#F6E7B8'); gr.addColorStop(.55, '#D9963F'); gr.addColorStop(1, '#7A3E14'); c.fillStyle = gr; c.fillRect(mx, my, mw, 14);
        c.strokeStyle = '#27AE60'; c.lineWidth = 3; c.strokeRect(mx + mw * .42, my - 1, mw * .3, 16);
        c.fillStyle = '#0F1D3D'; c.fillRect(mx + mw * K.b[sd] - 2, my - 4, 4, 22); c.font = '800 10px system-ui'; c.fillText(sd ? 'Sisi 2' : 'Sisi 1', mx + 3, my + 11); });
    } else if (step === 4) {
      kdDraw(c, I, kk, cx, cy, S);
      if (line && line.length > 1) { c.lineCap = c.lineJoin = 'round'; c.beginPath(); line.forEach(([x, y], i) => { const X = cx + x / 50 * S * .46, Y = cy + y / 50 * S * .46; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.lineWidth = Math.max(3, S * .03); c.strokeStyle = 'rgba(92,45,14,.85)'; c.stroke(); }
    } else if (step === 5) {
      kdDraw(c, I, kk, cx, cy, S, K.split);
      if (!K.splitGo) { const a = (K.t * 1.3) % 1; c.globalAlpha = 1 - a; c.font = '900 30px system-ui'; c.textAlign = 'center'; c.fillStyle = '#E07A2E'; c.fillText('➡', cx - S * .4 + a * S * .8, cy - S * .6); c.globalAlpha = 1; c.textAlign = 'left'; }
    }
    JG.raf = requestAnimationFrame(frame);
  };
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.onpointerdown = e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} const [x, y] = pos(e); sw = { x, y };
    if (step === 0 && K.sh === 'gambar') { line = [toN(x, y)]; K.pts = null; }
    if (step === 2) { hold = true; sfx('plop'); }
    if (step === 4) { line = [toN(x, y)]; } };
  cv.onpointermove = e => { if (!sw) return; e.preventDefault(); const [x, y] = pos(e);
    if (line) { const p = toN(x, y), q = line[line.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= 2 && line.length < 300) line.push([Math.max(-54, Math.min(54, p[0])), Math.max(-54, Math.min(54, p[1]))]); return; }
    if (step === 5 && !K.splitGo && Math.abs(x - sw.x) > S * .55) { K.splitGo = 1; sfx('slice'); jbuzz(20); } };
  cv.onpointerup = cv.onpointercancel = () => {
    hold = false; sw = null;
    if (line && step === 0) { K.pts = kdNorm(line); line = null; return kueRun(g); }
    if (line && step === 4) { K.cap = K.cap.concat([line.filter((p, i) => i % 2 === 0 || i === line.length - 1)]); line = null; }
  };
  cancelAnimationFrame(JG.raf); JG.raf = requestAnimationFrame(frame);
}
/* a drawn outline becomes the mold: centred and scaled to fill the pan */
function kdNorm(P) {
  if (!P || P.length < 8) return null;
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); if (span < 25) return null;
  const k = 100 / span, out = []; P.forEach((p, i) => { if (i % 2 && i !== P.length - 1) return; out.push([Math.round((p[0] - mx) * k), Math.round((p[1] - my) * k)]); });
  return out.slice(0, 150);
}
/* an empty mold (dark metal with a rim) in the cake's shape */
function drawMold(c, I, k, x, y, S, Sp) {
  const o = kdMemo('d' + kdKey(k) + Sp, () => { const m = kdMask(I, k, Sp), o = kdCv(Sp, Sp), t = o.getContext('2d');
  t.drawImage(m, 0, 0); t.globalCompositeOperation = 'source-in'; const g = t.createRadialGradient(Sp * .4, Sp * .35, Sp * .05, Sp / 2, Sp / 2, Sp * .6); g.addColorStop(0, '#5B6475'); g.addColorStop(1, '#2C323F'); t.fillStyle = g; t.fillRect(0, 0, Sp, Sp); return o; });
  c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 10; c.shadowOffsetY = 6; c.drawImage(o, x - S / 2, y - S / 2, S, S); c.restore();
}
function kdFlip(g) {
  const K = JG.k; if (!K) return;
  if (K.side === 0) { K.side = 1; K.flipT = .8; sfx('jump'); jbuzz(15); return kueRun(g); }
  K.done = 1; K.bake = (K.b[0] + K.b[1]) / 2; sfx('tidy');
  K.bakeN = K.bake < .42 ? 'masih pucat dan lembut' : K.bake <= .72 ? 'matang pas, keemasan' : 'kecokelatan dan harum';
  setTimeout(() => { if (JG && JG.k === K) { K.step = 4; kueRun(g); } }, 400);
}
function kdResult(g) {
  const K = JG.k; if (!K) return;
  const k = { sh:K.sh, pts:K.pts, isi:K.isi, cap:K.cap, bake:K.bake }; K.name = kdName(k); JG.phase = 'kue-end';
  gameShell(g, `<section class="jcard" style="align-items:center;text-align:center;background:var(--jkidcard)">
    <div class="kd-res"><canvas id="kdRes" style="width:200px;height:170px" aria-label="${esc(K.name)}"></canvas>${K.I.j_koki_makan ? `<img src="${jimg('main2/j_koki_makan.webp')}" alt="Jimon makan kue" class="ka-hop">` : ''}</div>
    <h2>${esc(K.name)} jadi!</h2><span class="jmut">Hasil panggang: ${K.bakeN || 'matang pas'}. Sebelum makan, baca bismillah ya!</span>
    ${jbtn('Simpan ke Galeri Kue', 'data-kdsave', 'block')}${jbtn('Bikin kue lagi', 'data-kdagain', 'ghost block')}<a class="jb ghost block" href="#main">Pilih permainan lain</a></section>${kdGallery()}`, 'Selesai');
  const cv = $('#kdRes'), dpr = Math.min(2, devicePixelRatio || 1); cv.width = 200 * dpr; cv.height = 170 * dpr; const c = cv.getContext('2d'); c.scale(dpr, dpr);
  const loop = () => { if (!cv.isConnected) return; c.clearRect(0, 0, 200, 170); kdDraw(c, K.I, k, 100, 90, 128, 1); requestAnimationFrame(loop); }; loop();
  kdPaintGallery(); jvoice(jpick(['v_pendek_horee', 'c_selesai']));
}
function kdGallery() {
  const L = kdList(); if (!L.length) return '';
  return `<section class="jcard"><b>Galeri Kue (${L.length}/${KD_MAX})</b><div class="mo-gal">${L.map((k, i) => `<figure><canvas data-kdg="${i}"></canvas><figcaption>${esc(k.n)}</figcaption><button class="mo-del" data-kddel="${i}" aria-label="Hapus">×</button></figure>`).join('')}</div></section>`;
}
function kdPaintGallery() {
  const L = kdList(), dpr = Math.min(2, devicePixelRatio || 1), go = I => document.querySelectorAll('[data-kdg]').forEach(cv => { const k = L[+cv.dataset.kdg]; if (!k) return;
    cv.width = 96 * dpr; cv.height = 84 * dpr; cv.style.width = '96px'; cv.style.height = '84px'; const c = cv.getContext('2d'); c.scale(dpr, dpr); kdDraw(c, I, k, 48, 40, Math.round(64 * dpr) / dpr); });
  g2Load(KD_IMGS).then(go);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-kdsh],[data-kdisi],[data-kdgo],[data-kdclr],[data-kdbake],[data-kdsave],[data-kdagain],[data-kddel]');
  if (!t || t.disabled || !JG || JG.id !== 'kue') return;
  const K = JG.k, g = JGAMES.find(x => x.id === 'kue');
  if (t.dataset.kddel !== undefined) { const L = kdList(); L.splice(+t.dataset.kddel, 1); jset('kue', L); const s = t.closest('.jcard'); if (s) s.outerHTML = kdGallery() || ''; kdPaintGallery(); return; }
  if (t.dataset.kdagain !== undefined) { JG.k = null; JG.phase = 'run'; return kueRun(g); }
  if (t.dataset.kdsave !== undefined) {
    const L = kdList(); if (L.length >= KD_MAX) L.shift();
    L.push({ n:K.name, sh:K.sh, pts:K.sh === 'gambar' ? K.pts : undefined, isi:K.isi, bake:Math.round(K.bake * 100) / 100, cap:K.cap, d:todayK() });
    jset('kue', L); t.disabled = true; t.textContent = 'Tersimpan di Galeri ✓'; sfx('tidy');
    const old = document.querySelector('.mo-gal'), sec = old && old.closest('.jcard'), html = kdGallery();
    if (sec) sec.outerHTML = html; else t.closest('.jcard').insertAdjacentHTML('afterend', html); kdPaintGallery(); return;
  }
  if (!K) return;
  if (t.dataset.kdsh) { K.sh = t.dataset.kdsh; if (K.sh !== 'gambar') K.pts = null; sfx('pop'); return kueRun(g); }
  if (t.dataset.kdisi) { K.isi = t.dataset.kdisi; sfx('pop'); return kueRun(g); }
  if (t.dataset.kdclr !== undefined) { if (K.step === 0) K.pts = null; else K.cap = []; return kueRun(g); }
  if (t.dataset.kdbake !== undefined) { if (!K.on) { K.on = 1; sfx('jump'); return kueRun(g); } return kdFlip(g); }
  if (t.dataset.kdgo !== undefined) { if (K.step === 4) { K.step = 5; sfx('tidy'); return kueRun(g); } K.step++; sfx('tidy'); return kueRun(g); }
});
