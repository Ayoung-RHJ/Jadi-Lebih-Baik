/* JLB service worker
   - pages: network first, cached copy when offline
   - js/css/json: stale-while-revalidate (files carry ?v=, so a new release is a new URL)
   - pictures and fonts: cache first
   - anything else (Supabase sync, other sites): never touched
   Bump VER on every release. Bump IMG when a picture or sound keeps its name but changes (jlb7: Jimon accessories).
   Pictures are fetched with cache:'no-cache' when they go into IMG, so the browser checks Netlify
   instead of reusing its own 30-day copy (v4: the old scarf and headband stayed after v3).
   jlb12 adds new pictures and sounds under new names only (img/jlb/kisah, Jimon pose/barang/stiker/suara t_*), so IMG stays v4
   and phones do not download every old picture again. Kisah pictures are cached when a story is first opened.
   jlb13 (Jimon Teman Setia) also adds only new names (jimon/rig, new pose/barang, suara v_*), so IMG stays v4.
   jlb14 (Main bersama Musim 2) adds img/jlb/main2 and suara v_game_*: new names again, IMG stays v4.
   jlb87 Mode Offline: js/jlb_offline.js mengisi cache IMG yang sama (konstanta OFFC di sana harus sama dengan IMG di sini),
   font sekarang di folder fonts/ (tidak lagi Google Fonts) dan ikut PRE.
   jlb15 (batch 2) adds only code (sign-up, gate, Tentang/Donasi), so IMG stays v4. */
const VER = 'jlb87';
const SHELL = 'jlb-shell-' + VER, RUN = 'jlb-run-' + VER, IMG = 'jlb-img-v7';
const PRE = ['./', 'index.html', 'manifest.webmanifest',
  'css/app.css?v=jlb87', 'css/jlb.css?v=jlb87', 'css/fonts.css?v=jlb87',
  'fonts/saira-latin-standard-normal.woff2', 'fonts/saira-latin-ext-standard-normal.woff2', 'fonts/amiri-arabic-400-normal.woff2', 'fonts/amiri-arabic-700-normal.woff2', 'fonts/amiri-latin-400-normal.woff2', 'fonts/amiri-latin-700-normal.woff2', 'fonts/caveat-latin-500-normal.woff2', 'fonts/caveat-latin-700-normal.woff2',
  'js/core.js?v=jlb87', 'js/sync.js?v=jlb87', 'js/figures.js?v=jlb87', 'js/data.js?v=jlb87', 'js/engine.js?v=jlb87',
  'js/calendar.js?v=jlb87', 'js/dalil_data.js?v=jlb87', 'js/journal.js?v=jlb87', 'js/ui.js?v=jlb87', 'js/player.js?v=jlb87',
  'js/handwrap.js?v=jlb87', 'js/workouts.js?v=jlb87', 'js/jlb_core.js?v=jlb87', 'js/jlb_offline.js?v=jlb87', 'js/jlb_offline.json?v=jlb87', 'js/jlb_gerak.js?v=jlb87', 'js/boot.js?v=jlb87',
  'js/jlb_adult.js?v=jlb87', 'js/jlb_buddy.js?v=jlb87', 'js/jlb_hafalan.js?v=jlb87', 'js/jlb_jimon.js?v=jlb87', 'js/jlb_jimonpus.js?v=jlb87', 'js/jlb_kids.js?v=jlb87', 'js/jlb_kisah.js?v=jlb87', 'js/jlb_kisah_nabi.js?v=jlb87', 'js/jlb_kisah_rasul.js?v=jlb87', 'js/jlb_kisahdata.js?v=jlb87', 'js/jlb_kotak.js?v=jlb87', 'js/jlb_learn.js?v=jlb87', 'js/jlb_main2.js?v=jlb87', 'js/jlb_main3.js?v=jlb87', 'js/jlb_rekap.js?v=jlb87', 'js/jlb_soal.js?v=jlb87', 'js/jlb_tadabbur.js?v=jlb87', 'js/jlb_coba.js?v=jlb87', 'js/jlb_tadabburdata.js?v=jlb87', 'js/jlb_teman.js?v=jlb87', 'js/jlb_tentang.js?v=jlb87', 'js/jlb_doa.json?v=jlb87', 'js/jlb_ayat.json?v=jlb87', 'js/jlb_juz30.json?v=jlb87',
  'img/jlb/brand/emblem-96.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(PRE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jlb-') && ![SHELL, RUN, IMG].includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const isFont = u => u.hostname === 'fonts.gstatic.com' || u.hostname === 'fonts.googleapis.com';

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  /* jlb87: rekaman murattal (everyayah) yang sudah disimpan lewat Mode Offline diputar dari simpanan */
  if (u.hostname === 'everyayah.com') { e.respondWith(caches.open(IMG).then(c => c.match(r.url, { ignoreVary:true }).then(hit => hit || fetch(r)))); return; }
  if (u.origin !== location.origin && !isFont(u)) return;

  if (r.mode === 'navigate') {
    /* jlb87: network first, but on a slow signal the saved copy opens after 3.5 s instead of a long blank wait.
       The network answer still refreshes the saved copy for next time. */
    const net = fetch(r).then(res => { const c = res.clone(); caches.open(SHELL).then(x => x.put('index.html', c)); return res; });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(new Promise(done => {
      let over = false; const fin = x => { if (!over && x) { over = true; done(x); } };
      const t = setTimeout(() => caches.match('index.html').then(fin), 3500);
      net.then(res => { clearTimeout(t); fin(res); }).catch(() => caches.match('index.html').then(c => { clearTimeout(t); if (c) fin(c); else if (!over) { over = true; done(Response.error()); } }));
    }));
    return;
  }
  if (isFont(u) || /\.(webp|png|jpe?g|svg|gif|woff2?|mp3)$/i.test(u.pathname)) {
    e.respondWith(caches.open(IMG).then(c => c.match(r).then(hit => hit || fetch(isFont(u) ? r : new Request(r, { cache:'no-cache' })).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }))));
    return;
  }
  if (/\.(js|css|json|webmanifest)$/i.test(u.pathname)) {
    e.respondWith(caches.open(RUN).then(c => caches.match(r).then(hit => {
      const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit || caches.match(r));
      if (hit) e.waitUntil(net.catch(() => {}));   // jlb63: the background refresh is allowed to finish
      return hit || net;
    })));
  }
});
