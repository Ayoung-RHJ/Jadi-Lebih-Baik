/* =========================================================
   Tadabbur Alam (jlb55, dewasa): peta Jaringan Ayat (#tadabbur) dan halaman topik (#tadabbur/K-01).
   Data: js/jlb_tadabburdata.js (window.TD). Bingkai: tadabbur (renungan), bukan pembuktian ilmiah.
   Tanpa kuis dan poin. Bintang dan catatan pribadi hanya di perangkat ini (tdLoad/tdSave di jlb_core.js).
   ========================================================= */
const TD_STEPS = [0.32, 0.62, 1.2], TD_LV = ['Jauh', 'Sedang', 'Dekat'];
const TD_TABS = [['ayat', 'Ayat*'], ['tafsir', 'Tafsir*'], ['sains', 'Sains*'], ['praktik', 'Praktik*'], ['sumber', 'Sumber']];
const TD_KINDS = ['Ayat atau terjemah', 'Tafsir', 'Sains', 'Lainnya'];
const TD_AIR = [['Menguap', 'Panas Matahari mengubah air laut dan permukaan bumi menjadi uap air yang naik ke atmosfer.'], ['Awan', 'Uap naik, mendingin, lalu mengembun di sekitar partikel kecil dan membentuk awan.'], ['Hujan', 'Tetes air di awan membesar sampai terlalu berat, lalu jatuh sebagai hujan.'], ['Mengalir', 'Air meresap ke tanah dan mengalir lewat sungai kembali ke laut. Daur pun berulang.']];
let TDM = { hide: false, z: 0.32, px: 0, py: 0, sel: 'H-01', fl: -1, trail: ['H-01'] }, TDT = null, TDG = null, TDDRAG = null, TDMOVED = false, TDPULSE = null, TDB = null; /* TDB: posisi geser saat lapisan peta terakhir digambar */

/* jlb78: tata letak organik seperti jaringan sel saraf. Posisi tetap (acak berbiji per id), tanpa cincin/pusat. */
const TD_HUB = [[430, 330], [1010, 380], [330, 900], [820, 1010], [1110, 760]];
const TD_HUBLINK = [[0, 1], [0, 2], [2, 3], [3, 4], [1, 4], [0, 3]];
const TD_NV = 6; /* jumlah gambar neuron-v1..vN yang sudah ada; 0 = pakai neuron-topik yang diputar */
function tdSeed(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function tdGraph() {
  if (TDG) return TDG;
  const G = { nodes: {}, cores: [] };
  const hubs = TD.B.map((r, i) => ({ id: 'h' + i, kind: 'hub', r: i, x: TD_HUB[i][0], y: TD_HUB[i][1] }));
  hubs.forEach(h => { G.nodes[h.id] = h; });
  const by = {}; Object.keys(TD.T).forEach(id => { const t = TD.T[id]; (by[t.b] = by[t.b] || []).push(id); });
  Object.keys(by).forEach(k => {
    const list = by[k], h = hubs[+k], n = list.length, rnd = tdSeed('b' + k), a0 = rnd() * 6.283;
    list.forEach((id, j) => { const t = TD.T[id], q = tdSeed(id), a = a0 + j * 6.283 / n + (q() - 0.5) * 0.9, R = (n >= 9 ? 150 : 120) + q() * (n >= 9 ? 150 : 120);
      const nd = { id, kind: 'core', r: +k, sh: t.sn, title: t.n, ayat: t.ref, x: h.x + R * Math.cos(a), y: h.y + R * Math.sin(a), a, kids: [], rot: Math.round(q() * 360), sc: 0.8 + q() * 0.45, v: 1 + Math.floor(q() * 6) };
      G.nodes[id] = nd; G.cores.push(nd); });
  });
  /* dorong node yang terlalu dekat supaya tidak menumpuk */
  const all = hubs.concat(G.cores);
  for (let it = 0; it < 60; it++) for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const A = all[i], B = all[j], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1, min = (A.kind === 'hub' || B.kind === 'hub') ? 110 : 88;
    if (d < min) { const m = (min - d) / 2, ux = dx / d, uy = dy / d; if (A.kind !== 'hub') { A.x -= ux * m; A.y -= uy * m; } if (B.kind !== 'hub') { B.x += ux * m; B.y += uy * m; } }
  }
  G.cores.forEach(c => { c.a = Math.atan2(c.y - G.nodes['h' + c.r].y, c.x - G.nodes['h' + c.r].x); TD.T[c.id].p.forEach(p => c.kids.push(p[0])); });
  G.cores.forEach(c => { const q = tdSeed(c.id + 'p'), n = c.kids.length; TD.T[c.id].p.forEach((p, j) => { const a = c.a + (j - (n - 1) / 2) * (1.9 / Math.max(n - 1, 1)) + (q() - 0.5) * 0.5, L = 46 + q() * 34; G.nodes[p[0]] = { id: p[0], kind: 'sat', parent: c.id, r: c.r, type: p[1], title: p[2], ayat: p[3], ar: p[4], tj: p[5], x: c.x + L * Math.cos(a), y: c.y + L * Math.sin(a) }; }); });
  return (TDG = G);
}
function tdRefs(ref) { const out = []; String(ref).replace(/(\d+):(\d+)(?:-(\d+))?/g, (m, s, a, b) => { out.push({ s: +s, a: +a, b: b ? +b : +a, t: m }); }); return out; }
const tdDone = () => tdLoad();
const tdNebula = ['hue-rotate(-18deg)', 'hue-rotate(40deg)', 'hue-rotate(-48deg)', 'hue-rotate(160deg) saturate(1.4)', 'hue-rotate(-95deg) saturate(1.2)'];

/* ---------------- Peta ---------------- */
function tdMap() {
  const G = tdGraph(), el = $('#v-tadabbur'), D = tdDone(), N = G.nodes;
  const n = G.cores.filter(c => D[c.id] && D[c.id].ok).length;
  const sn = N[TDM.sel] || N['H-01'], lv = TDM.z < 0.5 ? 1 : (TDM.z < 1.0 ? 2 : 3);
  const options = TD.B.map((r, i) => `<option value="h${i}">Bidang · ${esc(r[1])}</option>`).join('') + G.cores.map(c => `<option value="${c.id}">${esc(TD.B[c.r][1].split(' ')[0])} · ${esc(c.title)}</option>`).join('');
  const chips = [['Semua', -1]].concat(TD.B.map((r, i) => [r[1], i])).map(([t, i]) => `<button class="tdchip" data-fl="${i}" aria-pressed="${TDM.fl === i}">${esc(t)}</button>`).join('');
  el.innerHTML = `<div class="td tdmap"><div class="tdh"><a class="tdback" href="#belajar" aria-label="Kembali ke Belajar">${I('chev', 'flip')}</a><b>Jaringan Ayat</b><span class="tdpill">${n}/${TD_N} menyala</span></div>
    <div class="tdc"><select id="tdJump" aria-label="Lompat ke topik">${options}</select><button class="tdz" data-zm="-1" aria-label="Perkecil">−</button><span class="tdlv">${TD_LV[lv - 1]}</span><button class="tdz" data-zm="1" aria-label="Perbesar">+</button></div>
    <div class="tdtabs2" role="tablist" aria-label="Peta atau Jalur"><a role="tab" aria-selected="true" href="#tadabbur">Peta</a><a role="tab" aria-selected="false" href="#tadabbur/jalur">Jalur${tdJalurAktif() ? ' · aktif' : ''}</a></div><div class="tdchips">${chips}</div><div class="tdstage" id="tdStage"></div>
    <div class="tdleg"><span>● emas: sudah kurenungi</span><span>○ siap dibuka</span><span>* dalam tinjauan ustadz</span><span>┄ hubungan antar-topik</span>${tdJalurAktif() ? '<span style="color:#34D1BF">━ jejak jalur aktif</span>' : ''}</div></div>`;
  $('#tdJump').value = sn.id;
  tdStage();
}
function tdStage() {
  const G = tdGraph(), st = $('#tdStage'); if (!st) return;
  const N = G.nodes, z = TDM.z, sel = TDM.sel, fl = TDM.fl, W = st.clientWidth || 390, D = tdDone();
  const tx = W / 2 - 700 * z + TDM.px, ty = 200 - 650 * z + TDM.py, sx = x => x * z + tx, sy = y => y * z + ty;
  const lv = z < 0.5 ? 1 : (z < 1.0 ? 2 : 3), sn = N[sel], op = sn.kind === 'core' ? sel : (sn.kind === 'sat' ? sn.parent : null);
  const on = r => fl < 0 || fl === r, L = (a, b) => { const q = tdSeed(a.id < b.id ? a.id + b.id : b.id + a.id), x1 = sx(a.x), y1 = sy(a.y), x2 = sx(b.x), y2 = sy(b.y), k = (q() - 0.5) * 0.7, cx = (x1 + x2) / 2 - (y2 - y1) * k, cy = (y1 + y2) / 2 + (x2 - x1) * k; return 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1); };
  const jl = tdJalurAktif(), jt = jl ? jl.t.filter(id => N[id]) : [];
  let dIn = '', dCr = '', dHi = '', dOr = '', glows = '', pills = '', nodes = '', labels = '';
  G.cores.forEach(c => { const seg = L(N['h' + c.r], c); dIn += seg; if (sel === c.id || sel === 'h' + c.r) dHi += seg; });
  TD_HUBLINK.forEach(([i, j]) => { dIn += L(N['h' + i], N['h' + j]); });
  let dJl = ''; for (let i = 1; i < jt.length; i++) dJl += L(N[jt[i - 1]], N[jt[i]]);
  let pulse = ''; if (TDPULSE === sel && sn.kind === 'core' && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { const pls = [L(sn, N['h' + sn.r])]; TD.X.forEach(e => { if (e[0] === sel && N[e[1]]) pls.push(L(sn, N[e[1]])); else if (e[1] === sel && N[e[0]]) pls.push(L(sn, N[e[0]])); }); pulse = pls.map((d, i) => `<circle r="3.2" fill="#E8FBFF" opacity="0"><animate attributeName="opacity" values="0;1;1;0" dur="0.9s" begin="${(i * 0.06).toFixed(2)}s" fill="freeze"/><animateMotion dur="0.9s" begin="${(i * 0.06).toFixed(2)}s" fill="freeze" path="${d}"/></circle>`).join(''); TDPULSE = null; }
  TD.X.forEach(e => { const a = N[e[0]], b = N[e[1]]; if (!a || !b) return; const seg = L(a, b); dCr += seg; if (sel === e[0] || sel === e[1]) { dHi += seg; if (lv >= 2) pills += `<span class="tdpl" style="left:${(sx((a.x + b.x) / 2) - 65).toFixed(0)}px;top:${(sy((a.y + b.y) / 2) - 10).toFixed(0)}px">${esc(e[2])}</span>`; } });
  const btn = (x, y, hit, d, bg, glow, ring, opa, pe, aria, attrs) => `<button class="tdn" ${attrs} aria-label="${esc(aria)}" style="left:${(x - hit / 2).toFixed(0)}px;top:${(y - hit / 2).toFixed(0)}px;width:${hit}px;height:${hit}px;border:${ring};opacity:${opa};pointer-events:${pe}"><span style="width:${d}px;height:${d}px;background:${bg};box-shadow:${glow}"></span></button>`;
  const lab = (t, x, y, s, w, c, opa) => `<span class="tdlb" style="left:${(x - 55).toFixed(0)}px;top:${y.toFixed(0)}px;font-size:${s}px;font-weight:${w};color:${c};opacity:${opa}">${esc(t)}</span>`;
  TD.B.forEach((r, i) => { const h = N['h' + i], x = sx(h.x), y = sy(h.y), dd = 26 + z * 16, sz = Math.round((460 * z) | 0), col = r[2];
    glows += `<div class="tdgl" aria-hidden="true" style="left:${(x - 230 * z).toFixed(0)}px;top:${(y - 230 * z).toFixed(0)}px;width:${sz}px;height:${sz}px;background:radial-gradient(circle,${col}40 0%,rgba(0,0,0,0) 70%)"><img src="img/tadabbur/nebula.webp" alt="" style="filter:${tdNebula[i]}" decoding="async"></div>`;
    nodes += `<img class="tdneu" aria-hidden="true" alt="" src="img/tadabbur/neuron-hub.webp" style="left:${(x - 62).toFixed(0)}px;top:${(y - 62).toFixed(0)}px;opacity:${on(i) ? 0.55 : 0.12}" decoding="async">`;
    nodes += btn(x, y, 44, dd, col, `0 0 20px 6px ${col}88`, sel === h.id ? '2px solid #FFFFFF' : '2px solid transparent', on(i) ? 1 : 0.25, 'auto', 'Bidang ' + r[1], `data-hub="${h.id}"`);
    labels += lab(r[1].toUpperCase(), x, y + dd / 2 + 4, lv === 1 ? 12 : 11, 800, col, on(i) ? 1 : 0.3); });
  let doneN = 0;
  G.cores.forEach(c => { const col = TD.B[c.r][2], x = sx(c.x), y = sy(c.y), dn = !!(D[c.id] && D[c.id].ok), dd = 8 + z * 8; if (dn) doneN++;
    { const ns = Math.round((60 + 70 * z) * c.sc), src = TD_NV ? 'neuron-v' + (1 + (c.v - 1) % TD_NV) : 'neuron-topik', lit = dn || jt.indexOf(c.id) >= 0; nodes += `<img class="tdneu" aria-hidden="true" alt="" src="img/tadabbur/${src}.webp" style="left:${(x - ns / 2).toFixed(0)}px;top:${(y - ns / 2).toFixed(0)}px;width:${ns}px;height:${ns}px;transform:rotate(${TD_NV ? 0 : c.rot}deg);opacity:${on(c.r) ? (sel === c.id ? 1 : (lit ? 0.95 : 0.7)) : 0.12};filter:${lit ? 'brightness(1.35)' : 'none'}" decoding="async">`; }
    nodes += btn(x, y, 44, dd, dn ? '#F2B705' : col, dn ? '0 0 14px 5px rgba(242,183,5,.6)' : `0 0 8px 2px ${col}88`, sel === c.id ? '2px solid #FFFFFF' : '2px solid transparent', on(c.r) ? 1 : 0.2, lv === 1 ? 'none' : 'auto', c.title + (dn ? ', sudah kurenungi' : ''), `data-core="${c.id}"`);
    if (lv >= 2 || sel === c.id) labels += lab(c.sh, x, y + dd / 2 + 4, 11, 700, '#E6ECFF', on(c.r) ? 1 : 0.3); });
  if (lv === 3 && op) { const p = N[op]; p.kids.forEach(kid => { const k = N[kid], x = sx(k.x), y = sy(k.y), col = TD.B[k.r][2]; dOr += L(p, k); if (sel === kid) dHi += L(p, k);
    nodes += `<img class="tdneu" aria-hidden="true" alt="" src="img/tadabbur/neuron-kecil.webp" style="left:${(x - 24).toFixed(0)}px;top:${(y - 24).toFixed(0)}px;width:48px;height:48px;opacity:${sel === kid ? 1 : 0.8}" decoding="async">`;
    nodes += btn(x, y, 32, 11, k.type === 'P' ? col : '#FFFFFF', `0 0 6px 1px ${col}99`, sel === kid ? '2px solid #F2B705' : '2px solid transparent', 1, 'auto', (k.type === 'P' ? 'Ayat paralel: ' : 'Ayat kauniyah: ') + k.title, `data-sat="${kid}"`);
    if (sel === kid) labels += lab(k.title.length > 18 ? k.title.slice(0, 17) + '…' : k.title, x, y + 12, 11, 700, '#FFE08A', 1); }); }
  /* kartu */
  let card;
  if (sn.kind === 'hub') { const cnt = G.cores.filter(c => c.r === sn.r).length, lit = G.cores.filter(c => c.r === sn.r && D[c.id] && D[c.id].ok).length;
    card = `<span class="tdk" style="color:#2450D6">BIDANG</span><b class="tdt">${esc(TD.B[sn.r][1])}</b><span class="tdm2">${cnt} topik inti · ${lit} menyala</span><button class="tdbtn blue" data-act="zoomhub">Jelajahi bidang ini</button>`;
  } else if (sn.kind === 'core') {
    const nbs = []; TD.X.forEach(e => { if (e[0] === sel) nbs.push([e[1], e[2]]); else if (e[1] === sel) nbs.push([e[0], e[2]]); });
    const np = sn.kids.filter(k => N[k].type === 'P').length, nu = sn.kids.length - np, dn = !!(D[sel] && D[sel].ok);
    card = `<div class="tdrow"><img class="tdthumb" src="img/tadabbur/topik-${sel}.webp" alt="" decoding="async" onerror="this.style.visibility='hidden'"><div class="tdcol"><span class="tdk" style="color:${TD.B[sn.r][2]}">${esc(TD.B[sn.r][1].toUpperCase())}</span><b class="tdt">${esc(sn.title)}</b><span class="tdm2">${esc(sn.ayat)}${dn ? ' · sudah kurenungi' : ''}</span></div></div>
      ${nbs.length ? `<div class="tdnb">${nbs.slice(0, 3).map(([id, why]) => `<button data-go="${id}"><b>→ ${esc(N[id].sh)}</b><span>${esc(why)}</span></button>`).join('')}</div>` : ''}
      ${sn.kids.length ? `<button class="tdbtn blue" data-act="orbit">Buka orbit ayat: ${np} paralel · ${nu} kauniyah</button>` : ''}
      <a class="tdbtn go" href="#tadabbur/${sel}">${dn ? 'Buka lagi' : 'Buka topik'}</a>`;
  } else { const p = N[sn.parent];
    card = `<div class="tdrow"><span class="tdk" style="color:${sn.type === 'P' ? '#13836F' : '#B86E12'}">${sn.type === 'P' ? 'AYAT PARALEL' : 'AYAT KAUNIYAH'}</span><span class="tdm2">${esc(sn.ayat)}</span></div><b class="tdt">${esc(sn.title)}</b>
      <div class="tdar" lang="ar" dir="rtl">${esc(sn.ar)}</div><p class="tdtj">${esc(sn.tj)}</p><span class="tdok">Cocok mushaf · tafsir dalam tinjauan ustadz</span>
      <button class="tdbtn" data-go="${sn.parent}">← ${esc(p.title)}</button>`; }
  const trail = TDM.trail.map(id => { const q = N[id]; return q.kind === 'hub' ? TD.B[q.r][1] : (q.kind === 'core' ? q.sh : q.title.slice(0, 14)); }).join(' › ');
  st.innerHTML = `<div class="tdlayer">${glows}<svg class="tdsvg" aria-hidden="true" width="${W}" height="600" viewBox="0 0 ${W} 600"><path d="${dIn}" fill="none" stroke="#3A4F8F" stroke-width="1" opacity=".7"/><path d="${dOr}" fill="none" stroke="#6C80B8" stroke-width="1" opacity=".8"/><path d="${dCr}" fill="none" stroke="#9FB3E8" stroke-width="1.4" stroke-dasharray="4 5"/><path d="${dJl}" fill="none" stroke="#34D1BF" stroke-width="2.2" stroke-linecap="round" opacity=".85"/><path d="${dHi}" fill="none" stroke="#F2B705" stroke-width="2.4" stroke-linecap="round"/>${pulse}</svg>${pills}${nodes}${labels}</div>
    <div class="tdhint"><span>Geser untuk menjelajah · +/− untuk zoom · ketuk dua kali pada sel untuk membuka ayat pendampingnya</span><b>Jejak: ${esc(trail)}</b></div>${TDM.hide && sn.kind === 'core' ? `<div class="tdcard tdmini"><img class="tdthumb" src="img/tadabbur/topik-${sel}.webp" alt="" onerror="this.style.visibility='hidden'"><b class="tdt">${esc(sn.sh)}</b><a class="tdbtn go" href="#tadabbur/${sel}">Buka topik</a><button class="tdup" data-act="showcard" aria-label="Tampilkan kartu topik">⌃</button></div>` : `<div class="tdcard">${sn.kind === 'core' ? '<button class="tdhide" data-act="hidecard" aria-label="Sembunyikan kartu topik">Sembunyikan ⌄</button>' : ''}${card}</div>`}`;
  TDB = { px: TDM.px, py: TDM.py };
}
function tdPick(id, z2) {
  const n = tdGraph().nodes[id]; if (!n) return;
  let z = z2 || TDM.z; if (!z2 && z < 0.5 && n.kind !== 'hub') z = 0.62;
  TDM = Object.assign(TDM, { hide: false, sel: id, z, px: (700 - n.x) * z, py: (650 - n.y) * z, trail: TDM.trail.filter(t => t !== id).concat([id]).slice(-4) });
  if (n.kind === 'core') TDPULSE = id;
  tdMap();
}
function tdZoom(dir) {
  const G = tdGraph(), sn = G.nodes[TDM.sel], t = sn.kind === 'sat' ? G.nodes[sn.parent] : sn; let i = 0;
  TD_STEPS.forEach((s, k) => { if (Math.abs(s - TDM.z) < Math.abs(TD_STEPS[i] - TDM.z)) i = k; });
  const j = Math.max(0, Math.min(2, i + dir)); TDM.z = TD_STEPS[j]; TDM.px = (700 - t.x) * TD_STEPS[j]; TDM.py = (650 - t.y) * TD_STEPS[j]; tdMap();
}

/* ---------------- Gambar kode: skema yang berangka atau berlabel ---------------- */
function tdFig(id) {
  if (id === 'H-01') { const s = TDT.step || 1, o = k => s === k ? 1 : 0.25;
    return `<img src="img/tadabbur/topik-H-01-${s}.webp" alt="Daur air, langkah ${s}: ${TD_AIR[s - 1][0]}" width="1280" height="720" decoding="async" class="tdpic">
      <div class="tdfb"><div class="tdsteps">${TD_AIR.map((t, i) => `<button data-tdstep="${i + 1}" aria-pressed="${s === i + 1}">${i + 1}. ${t[0]}</button>`).join('')}</div><div class="tdstx"><b>${TD_AIR[s - 1][0]}</b><p>${TD_AIR[s - 1][1]}</p><span>Ilustrasi ringkas; rujukan: NASA GPM, Water Cycle.</span></div></div>`; }
  if (id === 'G-03') { const R = 6371, rs = [['Kerak', 6371, '#8A6A45', '5–70 km, padat'], ['Mantel', 6336, '#C9843A', 'sampai ±2.890 km, padat tetapi mengalir sangat lambat'], ['Inti luar', 3481, '#F2B705', '±2.890–5.150 km, cair'], ['Inti dalam', 1220, '#FFF2B8', 'dari ±5.150 km ke pusat, padat (jari-jari ±1.220 km)']];
    return `<div class="tdfb tdlay"><img src="img/tadabbur/topik-G-03-1.webp" alt="Irisan Bumi: kerak, mantel, inti luar, inti dalam" width="1280" height="720" decoding="async" class="tdpic"><ul class="tdlg">${rs.map(r => `<li><i style="background:${r[2]}"></i><b>${r[0]}</b> ${r[3]}</li>`).join('')}<li class="tdnote">Ilustrasi irisan Bumi; angka di atas adalah rujukan ukuran, gambar tidak persis berskala.</li></ul></div>`; }
  if (id === 'K-01') { const s = Math.min(TDT.step || 1, 3), KJ = [['Dekat', 'Galaksi yang dekat tampak besar dan jelas.'], ['Sedang', 'Makin jauh, galaksi tampak lebih kecil dan sedikit lebih merah.'], ['Jauh', 'Galaksi yang sangat jauh kecil, redup, dan paling cepat menjauh dari kita.']];
    return `<img src="img/tadabbur/topik-K-01-${s}.webp" alt="Galaksi pada jarak ${KJ[s - 1][0].toLowerCase()}" width="1280" height="720" decoding="async" class="tdpic"><div class="tdfb"><div class="tdsteps" style="grid-template-columns:repeat(3,minmax(0,1fr))">${KJ.map((t, i) => `<button data-tdstep="${i + 1}" aria-pressed="${s === i + 1}">${t[0]}</button>`).join('')}</div><div class="tdstx"><b>${KJ[s - 1][0]}</b><p>${KJ[s - 1][1]}</p><span>Ilustrasi untuk membayangkan: makin jauh, makin cepat menjauh. Bukan data hasil ukur.</span></div></div>`; }
  return '';
}

/* ---------------- Halaman topik ---------------- */
function tdListen(ref) { return tdRefs(ref).map(r => `<div class="tdlis"><span>${esc(r.t)}</span>${listenBtn({ s: r.s, a: r.a, b: r.b })}</div>`).join(''); }
function tdLinks(ls) { return ls.map(l => `<a class="tdlnk" href="${esc(l[1])}" target="_blank" rel="noopener noreferrer">${esc(l[0])} ↗</a>`).join(''); }
const tdLimit = lab => /^(Keterbatasan|Batas klaim|Cakupan)$/.test(lab);
/* Topik dengan lebih dari satu rujukan: pecah Arab & terjemah per rujukan dari data yang sama (tanpa ketik ulang). */
function tdAyatSet(d) {
  const refs = tdRefs(d.ref); if (refs.length < 2) return null;
  const ar = String(d.ar).split('۝').map(x => x.trim()).filter(Boolean);
  const tr = String(d.tr).split(/\(\d+:\d+(?:-\d+)?\)\s*/).slice(1).map(x => x.trim());
  const mk = String(d.tr).match(/\(\d+:\d+(?:-\d+)?\)/g) || [];
  const n = refs.reduce((a, r) => a + (r.b - r.a + 1), 0);
  if (ar.length !== n || tr.length !== n) return null;
  let k = 0;
  return refs.map(r => { const c = r.b - r.a + 1, i = k; k += c;
    return { t: r.t, s: r.s, a: r.a, b: r.b, ar: ar.slice(i, i + c).join(' ۝ '), tr: c === 1 ? tr[i] : tr.slice(i, i + c).map((x, j) => mk[i + j] + ' ' + x).join(' '), pre: c === 1 }; });
}
function tdAyatMain(d) {
  const set = tdAyatSet(d);
  if (!set) return `<section class="tdsec dark"><div class="tdar big" lang="ar" dir="rtl">${esc(d.ar)}</div><p class="tdtr">${esc(d.tr)}</p>${tdListen(d.ref)}</section>`;
  const i = Math.min(TDT && TDT.ref || 0, set.length - 1), c = set[i];
  return `<section class="tdsec dark"><b class="tdh3 gold">AYAT* · PILIH SATU</b><div class="tdchips" role="tablist" aria-label="Pilih ayat">${set.map((x, k) => `<button role="tab" class="tdch" data-tdref="${k}" aria-selected="${k === i}">${esc(x.t)}</button>`).join('')}</div><div class="tdar big" lang="ar" dir="rtl">${esc(c.ar)}</div><p class="tdtr">${c.pre ? `<b class="tdrf2">(${esc(c.t)})</b> ` : ''}${esc(c.tr)}</p>${tdListen(c.t)}</section>`;
}
function tdTab(d, t) {
  if (t === 'ayat') return `${tdAyatMain(d)}
    ${d.p.length ? `<section class="tdsec"><b class="tdh3">Ayat yang menemani</b>${d.p.map(p => `<details class="tdco"><summary><span class="tdtag ${p[1] === 'P' ? 'p' : 'u'}">${p[1] === 'P' ? 'Paralel' : 'Kauniyah'}</span> ${esc(p[2])} <small>${esc(p[3])}</small></summary><div class="tdar" lang="ar" dir="rtl">${esc(p[4])}</div><p class="tdtj">${esc(p[5])}</p>${tdListen(p[3])}</details>`).join('')}<span class="tdnote2">Cuplikan; buka mushaf atau tombol dengarkan untuk ayat lengkapnya.</span></section>` : ''}`;
  if (t === 'tafsir') return `<section class="tdsec"><p>Tafsir lengkap ayat ini sedang disusun bersama ustadz. Sementara itu, catatan berikut membantu membaca ayat dengan hati-hati.</p><div class="tdwarn"><b>Ada perbedaan penafsiran</b><p>${esc(d.k)}</p></div></section>`;
  if (t === 'sains') { const main = d.s.filter(x => !tdLimit(x[0])), lim = d.s.filter(x => tdLimit(x[0]));
    return `<section class="tdsec">${main.map(x => `<div class="tdsi"><b>${esc(x[0])}</b><p>${esc(x[1])}</p>${x[2].length ? `<div class="tdsrc">Sumber: ${tdLinks(x[2])}</div>` : ''}</div>`).join('')}
      <div class="tdwarn"><b>Batas penafsiran</b>${lim.map(x => `<p>${esc(x[1])}</p>`).join('')}<p>Fakta ini mengajak merenung, bukan “membuktikan” ayat. Temuan sains bisa berubah; ayatnya tidak.</p></div></section>`; }
  if (t === 'praktik') return `<section class="tdsec"><b class="tdh3 g">AMATI HARI INI</b><p>${esc(d.r[0])}</p><p>Luangkan satu menit mengamatinya di sekitarmu, lalu tutup dengan kalimat kembali kepada Allah di bawah.</p></section>`;
  const arts = d.a.length ? d.a : (() => { const seen = {}, out = []; d.s.forEach(x => x[2].forEach(l => { if (!seen[l[1]]) { seen[l[1]] = 1; out.push([l[0], [l]]); } })); return out; })();
  return `<section class="tdsec"><div class="tdcred">Ilustrasi dibuat khusus untuk JLB sebagai gambaran renungan; bukan foto asli.</div><b class="tdh3">ARTIKEL YANG BISA DICEK</b>${arts.map(a => `<div class="tdart"><b>${esc(a[0])}</b>${tdLinks(a[1])}</div>`).join('')}<span class="tdnote2">Tautan mengarah ke sumber aslinya agar bisa kamu periksa sendiri.</span></section>`;
}
function tdTopic(id) {
  const d = TD.T[id], el = $('#v-tadabbur'), D = tdDone(), rec = D[id] || {}, T = TDT && TDT.id === id ? TDT : (TDT = { id, tab: 'ayat', ref: 0, r: 1, step: 1, rep: false, rk: 0, sent: false, rtext: '' });
  const col = TD.B[d.b][2], fig = tdFig(id);
  el.innerHTML = `<div class="td tdtopic"><div class="tdh light"><a class="tdback" href="${JLRET ? '#tadabbur/' + JLRET : '#tadabbur'}" aria-label="${JLRET ? 'Kembali ke tahap jalur' : 'Kembali ke Jaringan Ayat'}">${I('chev', 'flip')}</a><b>${esc(TD.B[d.b][1])}</b><span class="tdref">${esc(d.ref)}</span></div>
    <div class="tdttl"><h1>${esc(d.n)}</h1><p>${esc(d.q)}</p></div>
    <section class="tdhero">${fig || `<img src="img/tadabbur/topik-${id}.webp" alt="Ilustrasi: ${esc(d.n)}" width="1280" height="720" decoding="async" onerror="this.style.display='none'">`}<span class="tdil">Ilustrasi</span></section>
    <div class="tdtabs" role="tablist">${TD_TABS.map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${T.tab === k}" aria-pressed="${T.tab === k}">${n}</button>`).join('')}</div>
    <div id="tdBody">${tdTab(d, T.tab)}</div>
    ${typeof csSection === 'function' ? csSection(id) : ''}
    <section class="tdsec dark ren"><div class="tdrh"><b>Renungi*</b><span>langkah ${T.r} dari 3</span></div>
      ${T.r >= 1 ? `<div class="tdstep"><b>1 · Amati</b><p>${esc(d.r[0])}</p></div>` : ''}${T.r >= 2 ? `<div class="tdstep"><b>2 · Renungkan</b><p>${esc(d.r[1])}</p></div>` : ''}${T.r >= 3 ? `<div class="tdstep gold"><b>3 · Kembali kepada Allah</b><p>${esc(d.r[2])}</p></div>` : ''}
      ${T.r < 3 ? `<button class="tdbtn ghost" data-act="next">${T.r === 1 ? 'Lanjut: renungkan' : 'Lanjut: kembali kepada Allah'}</button>` : ''}</section>
    <section class="tdsec"><label for="tdNote" class="tdh3">CATATAN SAYA (opsional)</label><textarea id="tdNote" rows="3" maxlength="1500" placeholder="Apa yang terasa dari ayat ini?">${esc(rec.note || '')}</textarea><span class="tdnote2">Disimpan di perangkat ini saja.</span></section>
    <div class="tddone"><button class="tddn ${rec.ok ? 'on' : ''}" data-act="done" aria-pressed="${!!rec.ok}">${rec.ok ? 'Bintangku menyala ✓ (ketuk untuk batal)' : 'Sudah kurenungi'}</button><span class="tdnote2 c">Tanpa kuis dan poin. Bintangmu menyala di peta.</span></div>
    <section class="tdrep"><button class="tdrept" data-act="rep" aria-expanded="${T.rep}"><span>${T.rep ? 'Tutup form koreksi' : '* Dalam tinjauan ustadz. Ada koreksi? Ketuk untuk melapor.'}</span><span aria-hidden="true">${T.rep ? '−' : '+'}</span></button>
      ${T.rep && !T.sent ? `<div class="tdrf"><span>Topik ini masih dalam tinjauan ustadz. Koreksimu membantu kami memperbaikinya.</span><div class="tdkinds">${TD_KINDS.map((k, i) => `<button data-rk="${i}" aria-pressed="${T.rk === i}">${k}</button>`).join('')}</div><label for="tdKor" class="tdh3">APA YANG PERLU DIPERBAIKI?</label><textarea id="tdKor" rows="3" maxlength="1200" placeholder="Tulis bagian yang keliru dan saranmu">${esc(T.rtext)}</textarea><button class="tdbtn go" data-act="send">Kirim koreksi</button><span class="tdnote2">Yang dikirim hanya isi koreksi dan nama topik. Catatan pribadimu tetap di perangkat ini.</span></div>` : ''}
      ${T.rep && T.sent ? `<div class="tdthx"><b>Terima kasih.</b> Koreksimu sudah dikirim dan akan diperiksa sebelum isi topik diperbarui.</div>` : ''}</section></div>`;
  el.style.setProperty('--tdc', col);
  if (typeof csFill === 'function') csFill();
}
function tdSend() {
  const T = TDT, d = TD.T[T.id], txt = ($('#tdKor') ? $('#tdKor').value : T.rtext).trim(); T.rtext = txt;
  if (!txt) { jtoast('Tulis dulu bagian yang perlu diperbaiki'); return; }
  const body = new URLSearchParams({ 'form-name': 'koreksi-topik', 'bot-field': '', topik: T.id + ' · ' + d.n, jenis: TD_KINDS[T.rk], koreksi: txt }).toString();
  fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body }).then(r => { if (!r.ok) throw 0; T.sent = true; T.rtext = ''; tdTopic(T.id); }).catch(() => jtoast('Belum terkirim. Cek koneksi lalu coba lagi.'));
}
let TD_FROMTOPIC = false;
function renderTadabbur() {
  if (isKidP()) { location.hash = '#taman'; return; }
  const a = ROUTE_ARG;
  if (a && /^jalur/.test(a)) { TDT = null; TD_FROMTOPIC = true; if (!/^jalur-\d+$/.test(a)) JLSTOP = false; return tdRenderJalur(a); }
  if (a && TD.T[a]) { TD_FROMTOPIC = true; return tdTopic(a); }
  JLRET = null;
  TDT = null; tdMap();
  /* jlb82: the welcome card shows at most once per app session, only when Tafakur is opened from another page,
     never on a quiet refresh after sync */
  let seen = false; try { seen = sessionStorage.getItem('jlb_tfk') === '1'; } catch (e) {}
  if (!TD_FROMTOPIC && !window.SOFT_RT && !seen && !store.get('tafakur_hide', 0)) { try { sessionStorage.setItem('jlb_tfk', '1'); } catch (e) {} tfkOpen(); }
  TD_FROMTOPIC = false;
}
/* jlb77: pop-up sambutan Tafakur Alam (bingkai sama dengan sambutan pertama aplikasi) */
function tfkOpen() {
  let m = document.getElementById('tfk');
  if (!m) { m = document.createElement('div'); m.id = 'tfk'; m.className = 'welcome tfk'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'tfkT'); document.body.appendChild(m); }
  m.innerHTML = `<div class="welcome-card"><div class="wc-top tfk-top" style="background-image:linear-gradient(rgba(11,27,68,.55),rgba(11,27,68,.72)),url(img/tadabbur/kartu-tadabbur.webp)"><button class="tfk-x" data-tfk="x">Tutup</button><img src="img/jlb/brand/emblem.webp" alt="JLB" width="96" height="95"></div>
    <div class="wc-body"><h2 id="tfkT">Selamat datang di Tafakur Alam!</h2>
    <p>Ruang untuk merenungi ciptaan Allah. Amati alam, baca ayat yang terkait, lalu tulis satu renungan. Peta Jaringan Ayat menghubungkan antar-topik: geser, zoom, dan ketuk untuk menjelajah.</p>
    <div class="tfk-steps"><span>1 · Amati</span><span>2 · Renungkan</span><span>3 · Catat</span></div>
    <div class="tfk-ayat"><span class="tfk-k">AYAT PEMBUKA</span><div class="tfk-ar" lang="ar" dir="rtl">ٱلَّذِینَ یَذۡكُرُونَ ٱللَّهَ قِیَـٰمࣰا وَقُعُودࣰا وَعَلَىٰ جُنُوبِهِمۡ <mark>وَیَتَفَكَّرُونَ</mark> فِی خَلۡقِ ٱلسَّمَـٰوَ ٰ⁠تِ وَٱلۡأَرۡضِ رَبَّنَا مَا خَلَقۡتَ هَـٰذَا بَـٰطِلࣰا سُبۡحَـٰنَكَ فَقِنَا عَذَابَ ٱلنَّارِ</div>
    <p class="tfk-tj">(Yaitu) orang-orang yang mengingat Allah sambil berdiri, duduk atau berbaring, dan mereka <mark>bertafakkur</mark> memikirkan penciptaan langit dan bumi (seraya berkata), “Ya Tuhan kami, tidaklah Engkau menciptakan semua ini sia-sia; Mahasuci Engkau, lindungilah kami dari azab neraka.”</p><span class="tfk-q">QS Ali 'Imran: 191</span></div>
    <button class="btn primary block" data-tfk="go" id="tfkGo">Mulai bertafakur</button>
    <label class="tfk-no"><input type="checkbox" id="tfkNo"> Jangan tampilkan lagi</label></div></div>`;
  m.hidden = false; document.body.classList.add('wlock'); setTimeout(() => { const b = document.getElementById('tfkGo'); if (b) b.focus({ preventScroll:true }); }, 50);
}
function tfkClose() { const m = document.getElementById('tfk'), c = document.getElementById('tfkNo'); if (c && c.checked) store.set('tafakur_hide', 1); if (m) m.hidden = true; document.body.classList.remove('wlock'); }
document.addEventListener('click', e => { const t = e.target.closest('[data-tfk]'); if (t) return tfkClose(); if (e.target.id === 'tfk') tfkClose(); });
document.addEventListener('keydown', e => { const m = document.getElementById('tfk'); if (e.key === 'Escape' && m && !m.hidden) tfkClose(); });

const JL = [{"id": "1", "n": "Dari Debu Bintang ke Tubuhmu", "ah": "Al-Khaliq", "ahm": "Yang Maha Mencipta", "ahr": "QS 59:24", "arah": "Unsur di tubuh kita pernah ditempa di dalam bintang; semuanya berasal dari satu Pencipta.", "t": ["K-02", "K-07", "K-08", "B-06"], "q": ["Jejak apa yang menunjukkan alam semesta pernah sangat panas dan padat?", "Apa yang terjadi pada unsur-unsur di dalam bintang besar saat ia meledak?", "Dari mana besi di bumi berasal menurut sains, dan mengapa ayat menyebutnya \"diturunkan\"?", "Ceritakan urutan tahap penciptaan manusia dalam QS 23:12-14 dengan kata-katamu."], "sm": ["Alam pernah sangat panas dan padat, dan jejaknya masih terukur.", "Bintang besar yang meledak menebar unsur ke alam semesta.", "Besi di bumi ditempa di dalam bintang.", "Manusia diciptakan bertahap dari saripati tanah."], "ayr": "QS Adz-Dzariyat 51:20-21", "ren": "Besi di dalam darahmu pernah menjadi bagian dari bintang yang jauh. Allah membawanya melintasi ruang dan waktu yang tak terbayang, lalu menitipkannya di tubuhmu agar jantungmu berdetak hari ini. Jika perjalanan sebutir unsur pun Dia atur, betapa lebih Dia memperhatikan hidupmu. Maka jangan merasa sendirian, dan jangan merasa tak berharga.", "ay": {"s": 51, "a": 20, "b": 21, "ar": ["وَفِي ٱلۡأَرۡضِ ءَايَٰتٞ لِّلۡمُوقِنِينَ", "وَفِيٓ أَنفُسِكُمۡۚ أَفَلَا تُبۡصِرُونَ"], "tr": ["Dan di bumi terdapat tanda-tanda (kebesaran Allah) bagi orang-orang yang yakin", "dan (juga) pada dirimu sendiri. Maka apakah kamu tidak memperhatikan"]}}, {"id": "2", "n": "Langit di Atasmu", "ah": "Al-Badi'", "ahm": "Pencipta langit dan bumi tanpa contoh", "ahr": "QS 2:117", "arah": "Langit yang begitu luas tertata tanpa cacat.", "t": ["K-01", "K-04", "K-05", "K-09", "K-06", "K-03"], "q": ["Apa arti \"galaksi yang lebih jauh menjauh lebih cepat\"?", "Dari mana energi matahari berasal, dan apa jadinya bumi tanpanya?", "Mengapa bentuk bulan berubah, dan apa gunanya bagi kalender Hijriah?", "Apa tandanya bumi berputar walau kita tidak merasakannya?", "Apa itu pulsar, dan mengapa denyutnya begitu teratur?", "Apa saja kemungkinan akhir alam semesta menurut sains, dan apa kata ayatnya?"], "sm": ["Alam semesta terus meluas.", "Matahari menjadi sumber energi bumi.", "Bulan berubah bentuk untuk hitungan bulan.", "Bumi terus berputar.", "Pulsar berdenyut sangat teratur.", "Alam semesta pun punya akhir."], "ayr": "QS Al-Mulk 67:3-4", "ren": "Kita diajak memandang langit berulang kali, dan setiap kali pandangan itu kembali lelah tanpa menemukan cacat. Langit seluas itu pun akan sampai pada akhirnya, seperti umur kita. Yang tetap hanya Allah. Malam ini, sebelum tidur, tengoklah langit sejenak dan bisikkan dalam hati: Engkau tidak menciptakan semua ini sia-sia.", "ay": {"s": 67, "a": 3, "b": 4, "ar": ["ٱلَّذِي خَلَقَ سَبۡعَ سَمَٰوَٰتٖ طِبَاقٗاۖ مَّا تَرَىٰ فِي خَلۡقِ ٱلرَّحۡمَٰنِ مِن تَفَٰوُتٖۖ فَٱرۡجِعِ ٱلۡبَصَرَ هَلۡ تَرَىٰ مِن فُطُورٖ", "ثُمَّ ٱرۡجِعِ ٱلۡبَصَرَ كَرَّتَيۡنِ يَنقَلِبۡ إِلَيۡكَ ٱلۡبَصَرُ خَاسِئٗا وَهُوَ حَسِيرٞ"], "tr": ["Yang menciptakan tujuh langit berlapis-lapis. Tidak akan kamu lihat sesuatu yang tidak seimbang pada ciptaan Tuhan Yang Maha Pengasih. Maka lihatlah sekali lagi, adakah kamu lihat sesuatu yang cacat", "Kemudian ulangi pandangan(mu) sekali lagi (dan) sekali lagi, niscaya pandanganmu akan kembali kepadamu tanpa menemukan cacat dan ia (pandanganmu) dalam keadaan letih"]}}, {"id": "3", "n": "Air Kehidupan", "ah": "Ar-Rahman", "ahm": "Yang Maha Pengasih", "ahr": "QS 55:1", "arah": "Air adalah rahmat yang diatur dengan ukuran.", "t": ["H-01", "H-02", "H-03", "H-04", "B-05"], "q": ["Jelaskan perjalanan air dari laut sampai turun lagi sebagai hujan.", "Bagaimana awan kumulonimbus terbentuk dan menghasilkan petir?", "Apa itu gelombang internal, dan mengapa tidak terlihat dari permukaan?", "Mengapa dua massa air bisa bertemu tanpa langsung bercampur?", "Apa peran air dan cahaya dalam fotosintesis?"], "sm": ["Air berputar dari laut ke awan, lalu turun sebagai hujan.", "Awan menjulang membawa petir dan hujan.", "Laut menyimpan gelombang yang tak terlihat dari permukaan.", "Dua massa air bertemu tanpa langsung bercampur.", "Air dan cahaya menjadi makanan bagi tumbuhan."], "ayr": "QS Al-Waqi'ah 56:68-70", "ren": "Setiap teguk air yang kita minum telah menempuh perjalanan panjang: menguap dari laut, menjadi awan, turun sebagai hujan, lalu tersaring di dalam bumi. Allah bisa saja menjadikannya asin, tetapi Dia memilih menjadikannya tawar untuk kita. Sudah berapa kali hari ini kita minum tanpa mengucap alhamdulillah?", "ay": {"s": 56, "a": 68, "b": 70, "ar": ["أَفَرَءَيۡتُمُ ٱلۡمَآءَ ٱلَّذِي تَشۡرَبُونَ", "ءَأَنتُمۡ أَنزَلۡتُمُوهُ مِنَ ٱلۡمُزۡنِ أَمۡ نَحۡنُ ٱلۡمُنزِلُونَ", "لَوۡ نَشَآءُ جَعَلۡنَٰهُ أُجَاجٗا فَلَوۡلَا تَشۡكُرُونَ"], "tr": ["Pernahkah kamu memperhatikan air yang kamu minum", "Kamukah yang menurunkannya dari awan ataukah Kami yang menurunkan", "Sekiranya Kami menghendaki, niscaya Kami menjadikannya asin, mengapa kamu tidak bersyukur"]}}, {"id": "4", "n": "Bumi yang Kokoh", "ah": "Al-Matin", "ahm": "Yang Maha Kokoh", "ahr": "QS 51:58", "arah": "Bumi yang tampak diam ternyata bergerak, dan tetap dijaga.", "t": ["G-03", "G-02", "G-04", "G-01"], "q": ["Sebutkan lapisan bumi dari luar ke dalam.", "Apa maksud gunung punya \"akar\", dan apa kaitannya dengan pasak?", "Mengapa lempeng benua bisa bergerak?", "Apa yang terjadi saat gempa, dan bagaimana tsunami terbentuk?"], "sm": ["Bumi tersusun berlapis.", "Gunung punya akar yang menancap.", "Lempeng benua bergerak perlahan.", "Gempa dan tsunami terjadi saat energi yang tertahan terlepas."], "ayr": "QS An-Naml 27:88", "ren": "Tanah yang kita pijak terasa diam, padahal ia bergerak setiap saat. Kita aman bukan karena bumi berhenti bergerak, tetapi karena Allah menjaganya dengan ukuran yang tepat. Begitu pula hidup kita: tenang bukan karena tak pernah diguncang, tetapi karena bersandar kepada Yang Maha Kokoh.", "ay": {"s": 27, "a": 88, "b": 88, "ar": ["وَتَرَى ٱلۡجِبَالَ تَحۡسَبُهَا جَامِدَةٗ وَهِيَ تَمُرُّ مَرَّ ٱلسَّحَابِۚ صُنۡعَ ٱللَّهِ ٱلَّذِيٓ أَتۡقَنَ كُلَّ شَيۡءٍۚ إِنَّهُۥ خَبِيرُۢ بِمَا تَفۡعَلُونَ"], "tr": ["Dan engkau akan melihat gunung-gunung, yang engkau kira tetap di tempatnya, padahal ia berjalan (seperti) awan berjalan. (Itulah) ciptaan Allah yang mencipta dengan sempurna segala sesuatu. Sungguh, Dia Mahateliti atas apa yang kamu kerjakan"]}}, {"id": "5", "n": "Guru-guru Kecil", "ah": "Al-Latif", "ahm": "Yang Maha Halus", "ahr": "QS 67:14", "arah": "Makhluk kecil diberi petunjuk yang menakjubkan.", "t": ["B-01", "F-06", "B-02", "B-04", "B-03"], "q": ["Bagaimana lebah memberi tahu kawannya letak bunga?", "Mengapa segi enam adalah bentuk yang hemat untuk sarang?", "Bagaimana semut saling berkomunikasi?", "Apa keistimewaan sutra laba-laba, dan mengapa rumahnya tetap disebut lemah?", "Bagaimana ikan berkomunikasi di dalam air?"], "sm": ["Lebah memberi tahu kawannya letak bunga.", "Sarang segi enam hemat bahan dan kuat.", "Semut berkomunikasi lewat jejak kimia.", "Sutra laba-laba kuat, tetapi rumahnya rapuh.", "Ikan bersuara di dalam air."], "ayr": "QS Al-An'am 6:38", "ren": "Lebah tidak pernah belajar matematika dan semut tidak pernah sekolah, tetapi keduanya hidup teratur karena mengikuti petunjuk Allah. Kita diberi akal dan wahyu, petunjuk yang jauh lebih terang. Laba-laba mengajarkan satu hal lagi: rumah sekuat apa pun tetap rapuh bila sandarannya bukan Allah.", "ay": {"s": 6, "a": 38, "b": 38, "ar": ["وَمَا مِن دَآبَّةٖ فِي ٱلۡأَرۡضِ وَلَا طَـٰٓئِرٖ يَطِيرُ بِجَنَاحَيۡهِ إِلَّآ أُمَمٌ أَمۡثَالُكُمۚ مَّا فَرَّطۡنَا فِي ٱلۡكِتَٰبِ مِن شَيۡءٖۚ ثُمَّ إِلَىٰ رَبِّهِمۡ يُحۡشَرُونَ"], "tr": ["Dan tidak ada seekor binatang pun yang ada di bumi dan burung-burung yang terbang dengan kedua sayapnya, melainkan semuanya merupakan umat-umat (juga) seperti kamu. Tidak ada sesuatu pun yang Kami luputkan di dalam Kitab, kemudian kepada Tuhan mereka dikumpulkan"]}}, {"id": "6", "n": "Segala Sesuatu Menurut Ukuran", "ah": "Al-Hasib", "ahm": "Yang Maha Membuat Perhitungan", "ahr": "QS 4:6", "arah": "Alam berjalan dengan hitungan yang teliti.", "t": ["F-05", "F-01", "F-04", "F-02", "B-10"], "q": ["Bagaimana matahari dan bulan dipakai untuk menghitung waktu?", "Mengapa waktu bisa berjalan berbeda menurut sains, dan apa kata ayatnya tentang satu hari di sisi Allah?", "Apa yang terjadi saat cahaya putih terurai, dan apa yang bisa kita pelajari darinya?", "Apa itu antimateri, dan apa makna \"berpasang-pasangan\" dalam ayatnya?", "Apa yang terjadi bila keseimbangan alam dirusak manusia?"], "sm": ["Matahari dan bulan menjadi alat hitung waktu.", "Waktu bisa berjalan berbeda.", "Cahaya putih menyimpan banyak warna.", "Materi punya pasangan.", "Keseimbangan alam rusak oleh tangan manusia."], "ayr": "QS Al-Qamar 54:49", "ren": "Semua yang kita pelajari di jalur ini terukur dengan teliti: waktu, cahaya, partikel, dan keseimbangan alam. Jika alam saja dihitung sampai sekecil itu, amal kita pun tidak luput dari hitungan-Nya. Itu bukan ancaman, melainkan kabar gembira: tidak ada kebaikan kecil yang sia-sia di sisi Allah.", "ay": {"s": 54, "a": 49, "b": 49, "ar": ["إِنَّا كُلَّ شَيۡءٍ خَلَقۡنَٰهُ بِقَدَرٖ"], "tr": ["Sungguh, Kami menciptakan segala sesuatu menurut ukuran"]}}, {"id": "7", "n": "Dirimu Sendiri", "ah": "Al-Musawwir", "ahm": "Yang Membentuk Rupa", "ahr": "QS 59:24", "arah": "Tanda kebesaran Allah paling dekat ada di tubuh kita sendiri.", "t": ["B-09", "B-08", "B-07"], "q": ["Mengapa sidik jari tiap orang berbeda, bahkan pada kembar identik?", "Apa fungsi bagian otak di belakang dahi, dan apa kaitannya dengan ubun-ubun dalam ayat?", "Mengapa dada terasa sesak di tempat yang sangat tinggi?"], "sm": ["Sidik jari tiap orang unik.", "Bagian otak di belakang dahi menimbang keputusan.", "Tubuh langsung bereaksi saat oksigen berkurang."], "ayr": "QS At-Tin 95:4", "ren": "Tidak ada satu pun orang di dunia yang memiliki sidik jarimu. Allah membentukmu dalam rupa terbaik dan memberimu akal untuk memilih. Pertanyaannya bukan lagi apakah kita berharga, tetapi untuk apa keistimewaan ini kita gunakan hari ini.", "ay": {"s": 95, "a": 4, "b": 4, "ar": ["لَقَدۡ خَلَقۡنَا ٱلۡإِنسَٰنَ فِيٓ أَحۡسَنِ تَقۡوِيمٖ"], "tr": ["Sungguh, Kami telah menciptakan manusia dalam bentuk yang sebaik-baiknya"]}}];
const JL_DOA = {"ar": "رَبَّنَا مَا خَلَقۡتَ هَٰذَا بَٰطِلٗا سُبۡحَٰنَكَ فَقِنَا عَذَابَ ٱلنَّارِ", "tr": "Ya Tuhan kami, tidaklah Engkau menciptakan semua ini sia-sia; Mahasuci Engkau, lindungilah kami dari azab neraka."};

/* ---------------- jlb78: Jalur Tafakur ----------------
   Jalur merangkai topik menjadi perjalanan bertahap; tujuannya menambah iman dan mengagungkan Allah.
   Tahap selesai = paham (menulis "Yang kupahami"), bukan kuis, tanpa XP. Satu jalur aktif dalam satu waktu.
   Disimpan per profil: jget('jalur') = { act, p: { id: { i, done[], ans{}, sv{}, read{}, start, last, fin, refl, nm, n } }, fin }. */
const JL_COVER = true; /* true setelah gambar jalur-1..7 dari Gem dipasang */
let JLRET = null;
const jlState = () => { const s = jget('jalur', {}) || {}; s.p = s.p || {}; return s; };
const jlSave = s => jset('jalur', s);
const jlFind = id => JL.find(j => j.id === String(id));
function tdJalurAktif() { const s = jlState(), j = s.act && jlFind(s.act); return j ? { id: j.id, t: j.t } : null; }
const jlCover = j => JL_COVER ? `img/tadabbur/jalur-${j.id}.webp` : `img/tadabbur/topik-${j.t[Math.min(1, j.t.length - 1)]}.webp`;
const jlSteps = j => j.t.length + 1;
const jlDoneN = (j, p) => p ? (p.done || []).filter(Boolean).length + (p.fin ? 1 : 0) : 0;
function jlMaha(id) { const r = (TD.T[id] && TD.T[id].r[2]) || '', m = r.match(/^Yang (.+?) adalah satu; tiada tuhan selain Allah\.?$/); return m ? 'Maka Maha Suci Allah yang ' + m[1].replace(/,\s*$/, '') + '.' : r; }
function jlSent(t) { t = String(t); const m = t.match(/^.+?[.!?](?=\s+[A-Z“"]|$)/); let r = m ? m[0] : t; if (r.length < 45 && m) { const m2 = t.slice(r.length).match(/^\s*.+?[.!?](?=\s+[A-Z“"]|$)/); if (m2) r += m2[0]; } return r.trim(); }
function jlPoin(id) { const d = TD.T[id]; return d.s.filter(x => !tdLimit(x[0])).slice(0, 3).map(x => ({ k: x[0], t: jlSent(x[1]) })); }
function jlHead(back, title, light) { return `<div class="tdh${light ? ' light' : ''}"><a class="tdback" href="${back}" aria-label="Kembali">${I('chev', 'flip')}</a><b>${esc(title)}</b></div>`; }
function jlTabs(on) { return `<div class="tdtabs2" role="tablist" aria-label="Peta atau Jalur"><a role="tab" aria-selected="${on === 'peta'}" href="#tadabbur">Peta</a><a role="tab" aria-selected="${on === 'jalur'}" href="#tadabbur/jalur">Jalur</a></div>`; }
function jlBar(j, p) { const n = jlSteps(j), d = jlDoneN(j, p); return `<div class="jlbar" aria-hidden="true">${Array.from({ length: n }, (_, k) => `<i class="${k < d ? 'on' : ''}"></i>`).join('')}</div>`; }

function jlList() {
  const s = jlState(), el = $('#v-tadabbur'), order = JL.slice().sort((a, b) => (b.id === s.act) - (a.id === s.act));
  el.innerHTML = `<div class="td tdjl">${jlHead('#belajar', 'Jaringan Ayat')}${jlTabs('jalur')}
    <p class="jlintro">Jalur merangkai beberapa topik menjadi perjalanan bertahap, ditutup dengan renungan iman. Tempo bebas, tanpa poin.</p>
    <div class="jllist">${order.map(j => { const p = s.p[j.id], act = s.act === j.id, fin = p && p.fin;
      const st = act ? `<span class="jltag on">Aktif · Tahap ${Math.min((p.i || 0) + 1, jlSteps(j))}/${jlSteps(j)}</span>` : (fin ? '<span class="jltag ok">Selesai ✓</span>' : `<span class="jltag">${jlSteps(j)} tahap</span>`);
      return `<a class="jlcard${act ? ' act' : ''}" href="#tadabbur/jalur-${j.id}"><img src="${jlCover(j)}" alt="" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'"><span class="jlc-t"><b>${esc(j.n)}</b><span>${esc(j.ah)} · ${esc(j.ahm)}</span>${jlBar(j, p)}</span>${st}</a>`; }).join('')}</div></div>`;
}
function jlDetail(j) {
  const s = jlState(), p = s.p[j.id] || null, act = s.act === j.id, other = s.act && s.act !== j.id ? jlFind(s.act) : null, el = $('#v-tadabbur'), cur = p ? (p.i || 0) : -1, n = j.t.length;
  const row = (k, nm, sub) => { const done = p && (k < n ? (p.done || [])[k] : p.fin), now = act && k === cur && !done, open = done || now;
    const dot = done ? '✓' : String(k + 1), inner = `<span class="jlst ${done ? 'ok' : (now ? 'now' : '')}">${dot}</span><span class="jlr-t"><b>${esc(nm)}</b><span>${esc(sub)}</span></span>`;
    return open ? `<a class="jlrow" href="#tadabbur/jalur-${j.id}/${k + 1}">${inner}<span aria-hidden="true">›</span></a>` : `<div class="jlrow off">${inner}</div>`; };
  const rows = j.t.map((id, k) => row(k, (TD.T[id] ? TD.T[id].n : id), (p && (p.done || [])[k]) ? 'Dipahami' : (act && k === cur ? 'Sekarang' : TD.T[id] ? TD.T[id].ref : ''))).join('') + row(n, 'Penutup iman', 'Rangkuman, ayat, renungan');
  let act2;
  if (act) act2 = `<a class="tdbtn blue big" href="#tadabbur/jalur-${j.id}/${cur + 1}">${cur >= n ? 'Buka Penutup iman' : 'Lanjut Tahap ' + (cur + 1)}</a>${JLSTOP ? `<div class="jlconf"><span>Hentikan jalur ini? Progresmu tetap tersimpan.</span><button class="tdbtn" data-jl="stopok">Ya, hentikan</button><button class="tdbtn" data-jl="stopno">Batal</button></div>` : '<button class="jlstop" data-jl="stop">Hentikan jalur ini</button>'}`;
  else if (other) act2 = `<div class="tdwarn"><b>Satu jalur dalam satu waktu</b><p>Selesaikan atau hentikan dulu jalur <a href="#tadabbur/jalur-${other.id}">${esc(other.n)}</a>.</p></div>`;
  else act2 = `<button class="tdbtn go" data-jl="start" data-jid="${j.id}">${p && p.fin ? 'Ulangi jalur ini' : (p ? 'Lanjutkan jalur ini' : 'Mulai jalur')}</button>`;
  el.innerHTML = `<div class="td tdjl">${jlHead('#tadabbur/jalur', 'Jalur ' + j.id)}
    <section class="jlhero"><img src="${jlCover(j)}" alt="" decoding="async" onerror="this.style.display='none'"><span class="tdk">JALUR ${j.id} · ${esc(j.ah.toUpperCase())}</span><h1>${esc(j.n)}</h1><p>${esc(j.arah)}</p></section>
    <section class="jlsteps">${rows}</section><div class="jlact">${act2}<span class="tdnote2 c">Tempo bebas, tanpa poin. Jawabanmu tersimpan di perangkat ini.</span></div></div>`;
}
function jlTahap(j, k) {
  const s = jlState(), p = s.p[j.id], n = j.t.length, el = $('#v-tadabbur');
  if (!p || (k > (p.i || 0) && !(k < n ? (p.done || [])[k] : p.fin))) { location.hash = '#tadabbur/jalur-' + j.id; return; }
  if (k >= n) return jlPenutup(j, p);
  const id = j.t[k], d = TD.T[id], done = !!(p.done || [])[k], sv = done || !!(p.sv || {})[k], ans = (p.ans || {})[k] || '', rd = !!(p.read || {})[k];
  el.innerHTML = `<div class="td tdtopic tdjlt">${jlHead('#tadabbur/jalur-' + j.id, j.n, true)}
    <section class="jltop" style="--tdc:${TD.B[d.b][2]}"><span class="tdk">JALUR ${j.id} · TAHAP ${k + 1} DARI ${n + 1}</span><div class="tdrow"><img class="tdthumb" src="img/tadabbur/topik-${id}.webp" alt="" onerror="this.style.visibility='hidden'"><div class="tdcol"><b class="tdt">${esc(d.n)}</b><span class="tdm2">${esc(d.ref)}</span></div></div>
      <a class="tdbtn" href="#tadabbur/${id}" data-jl="read" data-jid="${j.id}" data-k="${k}">${rd ? 'Baca lagi topik lengkap ✓' : 'Buka topik lengkap: ayat, sains, renungan'}</a></section>
    <section class="tdsec"><label class="tdh3" for="jlAns">YANG KUPAHAMI</label><p class="jlq">${esc(j.q[k])}</p><textarea id="jlAns" rows="4" maxlength="1500" placeholder="Jelaskan dengan kata-katamu sendiri…" data-jid="${j.id}" data-k="${k}">${esc(ans)}</textarea>
      ${sv ? '' : `<button class="tdbtn blue" data-jl="save" data-jid="${j.id}" data-k="${k}">Simpan pemahamanku</button>`}<span class="tdnote2">Bukan kuis dan tanpa nilai. Tersimpan di perangkat ini saja.</span></section>
    ${sv ? `<section class="tdsec"><b class="tdh3">COCOKKAN: 3 POIN KUNCI</b>${jlPoin(id).map((x, i) => `<div class="jlpk"><i>${i + 1}</i><p><b>${esc(x.k)}.</b> ${esc(x.t)}</p></div>`).join('')}</section>
      <section class="tdsec dark jlmaha"><b class="tdh3 gold">KEMBALI KEPADA ALLAH</b><p>${esc(jlMaha(id))}</p></section>
      <div class="tddone">${done ? `<a class="tdbtn go" href="#tadabbur/jalur-${j.id}">Kembali ke jalur</a>` : `<button class="tdbtn go" data-jl="done" data-jid="${j.id}" data-k="${k}">Tahap ${k + 1} selesai</button>`}</div>` : ''}</div>`;
}
function jlPenutup(j, p) {
  const el = $('#v-tadabbur'), a = j.ay, refs = a.ar.map((x, i) => ({ ar: x, tr: a.tr[i], n: a.a + i }));
  el.innerHTML = `<div class="td tdtopic tdjlt">${jlHead('#tadabbur/jalur-' + j.id, j.n, true)}
    <section class="jltop"><span class="tdk">JALUR ${j.id} · PENUTUP IMAN</span><h1 class="jlh1">${esc(j.n)}</h1></section>
    <section class="tdsec"><b class="tdh3">RANGKUMAN PERJALANAN</b>${j.sm.map((x, k) => `<div class="jlsum"><b>Tahap ${k + 1} · ${esc(TD.T[j.t[k]].n)}</b><p>${esc(x)}</p>${(p.ans || {})[k] ? `<span class="jlmy">Jawabanku: “${esc(p.ans[k])}”</span>` : ''}</div>`).join('')}</section>
    <section class="tdsec dark"><b class="tdh3 gold">AYAT PENUTUP · ${esc(j.ayr)}</b>${refs.map(r => `<div class="tdar big" lang="ar" dir="rtl">${esc(r.ar)}</div><p class="tdtr">(${a.s}:${r.n}) ${esc(r.tr)}</p>`).join('')}${listenBtn({ s: a.s, a: a.a, b: a.b })}<span class="jlah">${esc(j.ah)} · ${esc(j.ahm)} (${esc(j.ahr)})</span></section>
    <section class="tdsec"><b class="tdh3">RENUNGAN</b><p class="jlren">${esc(j.ren)}</p></section>
    <section class="tdsec jldoa"><b class="tdh3">DOA</b><div class="tdar" lang="ar" dir="rtl">${esc(JL_DOA.ar)}</div><p class="tdtr">${esc(JL_DOA.tr)}</p><span class="tdnote2">QS Ali 'Imran 3:191</span></section>
    <section class="tdsec"><label class="tdh3" for="jlRefl">BERCERMIN DIRI</label><p class="jlq">Satu langkah yang ingin kulakukan supaya lebih dekat kepada Allah…</p><textarea id="jlRefl" rows="4" maxlength="1500" data-jid="${j.id}">${esc(p.refl || '')}</textarea><span class="tdnote2">Tersimpan di perangkat ini saja.</span></section>
    <div class="tddone">${p.fin ? `<a class="tdbtn go" href="#tadabbur/jalur">Jalur selesai ✓ · lihat jalur lain</a>` : `<button class="tdbtn go" data-jl="fin" data-jid="${j.id}">Sudah kurenungi</button>`}</div></div>`;
}
let JLSTOP = false;
function tdRenderJalur(a) {
  JLRET = null;
  if (a === 'jalur') return jlList();
  const m = a.match(/^jalur-(\d+)(?:\/(\d+))?$/), j = m && jlFind(m[1]);
  if (!j) return jlList();
  if (m[2]) return jlTahap(j, +m[2] - 1);
  return jlDetail(j);
}
function jlNext(j) { const s = jlState(); return JL.find(x => +x.id > +j.id && !(s.p[x.id] || {}).fin) || JL.find(x => !(s.p[x.id] || {}).fin && x.id !== j.id) || null; }
document.addEventListener('click', e => {
  if (document.body.dataset.view !== 'tadabbur') return;
  const b = e.target.closest('[data-jl]'); if (!b) return;
  const act = b.dataset.jl, j = jlFind(b.dataset.jid || (jlState().act || '')), k = +b.dataset.k, s = jlState();
  if (act === 'stop') { JLSTOP = true; return jlDetail(jlFind(s.act)); }
  if (act === 'stopno') { JLSTOP = false; return jlDetail(jlFind(s.act)); }
  if (act === 'stopok') { const id = s.act; s.act = null; jlSave(s); JLSTOP = false; jtoast('Jalur dihentikan. Progresmu tetap tersimpan.'); return jlDetail(jlFind(id)); }
  if (!j) return;
  const p = s.p[j.id] = s.p[j.id] || {};
  if (act === 'start') { if (s.act && s.act !== j.id) return; if (p.fin) { s.p[j.id] = { }; } const q = s.p[j.id]; q.i = q.i || 0; q.done = q.done || []; q.start = q.start || Date.now(); q.last = Date.now(); q.nm = j.n; q.n = jlSteps(j); s.act = j.id; jlSave(s); location.hash = '#tadabbur/jalur-' + j.id + '/' + (q.i + 1); return; }
  if (act === 'read') { p.read = p.read || {}; p.read[k] = 1; jlSave(s); JLRET = 'jalur-' + j.id + '/' + (k + 1); return; }
  if (act === 'save') { const v = ($('#jlAns') || {}).value || ''; if (v.trim().length < 10) { jtoast('Tulis pemahamanmu dulu, minimal satu kalimat'); return; } p.ans = p.ans || {}; p.ans[k] = v.trim(); p.sv = p.sv || {}; p.sv[k] = 1; p.last = Date.now(); jlSave(s); return jlTahap(j, k); }
  if (act === 'done') { p.done = p.done || []; p.done[k] = 1; p.i = Math.max(p.i || 0, k + 1); p.last = Date.now(); jlSave(s);
    const D = tdLoad(), id = j.t[k]; if (!(D[id] && D[id].ok)) { D[id] = Object.assign({}, D[id] || {}, { ok: 1, d: todayK(), at: Date.now() }); tdSave(D); }
    jtoast(p.i >= j.t.length ? 'Tahap terakhir selesai. Lanjut ke Penutup iman.' : 'Tahap ' + (k + 1) + ' selesai. Bintangnya menyala di peta.'); location.hash = '#tadabbur/jalur-' + j.id; return; }
  if (act === 'fin') { const v = ($('#jlRefl') || {}).value || ''; if (!v.trim()) { jtoast('Tulis satu langkahmu dulu'); return; } p.refl = v.trim(); p.fin = Date.now(); p.last = Date.now(); s.act = null; s.fin = { id: j.id, at: Date.now() }; jlSave(s);
    const nx = jlNext(j); if (typeof CELQ !== 'undefined') { CELQ.push({ h: 'Jalur selesai', t: 'Alhamdulillah, jalur ' + j.n + ' selesai. Semoga imanmu bertambah dan hatimu makin dekat kepada Allah.', go: nx ? ['Lihat jalur berikutnya', '#tadabbur/jalur-' + nx.id] : ['Lihat semua jalur', '#tadabbur/jalur'], img: 'titik/lentera_nyala.webp' }); celShow(); }
    return jlPenutup(j, p); }
});
document.addEventListener('input', e => {
  if (document.body.dataset.view !== 'tadabbur') return;
  const t = e.target; if (t.id !== 'jlAns' && t.id !== 'jlRefl') return;
  const s = jlState(), p = s.p[t.dataset.jid]; if (!p) return;
  if (t.id === 'jlAns') { p.ans = p.ans || {}; p.ans[+t.dataset.k] = t.value; } else p.refl = t.value;
  jlSave(s);
});

/* ---------------- Interaksi ---------------- */
document.addEventListener('click', e => {
  if (document.body.dataset.view !== 'tadabbur') return;
  const t = e.target, q = s => t.closest(s);
  if (TDMOVED && q('#tdStage')) { TDMOVED = false; return; }
  let b;
  if ((b = q('[data-core]'))) return tdPick(b.dataset.core, 0);
  if ((b = q('[data-hub]'))) return tdPick(b.dataset.hub, TDM.z < 0.5 ? 0.62 : 0);
  if ((b = q('[data-sat]'))) { TDM.sel = b.dataset.sat; TDM.trail = TDM.trail.filter(x => x !== TDM.sel).concat([TDM.sel]).slice(-4); return tdMap(); }
  if ((b = q('[data-go]'))) return tdPick(b.dataset.go, 0);
  if ((b = q('[data-zm]'))) return tdZoom(+b.dataset.zm);
  if ((b = q('[data-fl]'))) { TDM.fl = +b.dataset.fl; if (TDM.fl < 0) { TDM = Object.assign(TDM, { z:TD_STEPS[0], px:0, py:0 }); return tdMap(); } return tdPick('h' + TDM.fl, TD_STEPS[1]); }   /* jlb74: the chip also flies the map to that field */
  if (q('[data-act="hidecard"]')) { TDM.hide = true; return tdMap(); }
  if (q('[data-act="showcard"]')) { TDM.hide = false; return tdMap(); }
  if (q('[data-act="orbit"]')) return tdPick(TDM.sel, 1.2);
  if (q('[data-act="zoomhub"]')) return tdPick(TDM.sel, 0.62);
  if (!TDT) return;
  if ((b = q('[data-tab]'))) { TDT.tab = b.dataset.tab; document.querySelectorAll('[data-tab]').forEach(x => { x.setAttribute('aria-selected', x.dataset.tab === TDT.tab); x.setAttribute('aria-pressed', x.dataset.tab === TDT.tab); }); $('#tdBody').innerHTML = tdTab(TD.T[TDT.id], TDT.tab); return; }
  if ((b = q('[data-tdref]'))) { TDT.ref = +b.dataset.tdref; $('#tdBody').innerHTML = tdTab(TD.T[TDT.id], TDT.tab); return; }
  if ((b = q('[data-tdstep]'))) { TDT.step = +b.dataset.tdstep; return tdTopic(TDT.id); }
  if ((b = q('[data-rk]'))) { const v = $('#tdKor'); if (v) TDT.rtext = v.value; TDT.rk = +b.dataset.rk; return tdTopic(TDT.id); }
  if (q('[data-act="next"]')) { TDT.r = Math.min(3, TDT.r + 1); return tdTopic(TDT.id); }
  if (q('[data-act="rep"]')) { TDT.rep = !TDT.rep; TDT.sent = false; return tdTopic(TDT.id); }
  if (q('[data-act="send"]')) return tdSend();
  if (q('[data-act="done"]')) { const D = tdLoad(), r = Object.assign({}, D[TDT.id] || {}); if (r.ok) { r.ok = 0; } else { r.ok = 1; r.d = todayK(); } r.at = Date.now(); D[TDT.id] = r; tdSave(D); if (r.ok) jtoast('Bintangmu menyala di peta'); return tdTopic(TDT.id); }
});
document.addEventListener('dblclick', e => { if (document.body.dataset.view !== 'tadabbur') return; const b = e.target.closest('[data-core]'); if (b) tdPick(b.dataset.core, 1.2); });
document.addEventListener('change', e => { if (document.body.dataset.view === 'tadabbur' && e.target.id === 'tdJump') tdPick(e.target.value, 0); });
document.addEventListener('input', e => {
  if (document.body.dataset.view !== 'tadabbur' || !TDT) return;
  if (e.target.id === 'tdNote') { const D = tdLoad(), r = Object.assign({}, D[TDT.id] || {}); r.note = e.target.value; r.at = Date.now(); D[TDT.id] = r; tdSave(D); }
  if (e.target.id === 'tdKor') TDT.rtext = e.target.value;
});
document.addEventListener('pointerdown', e => { const st = e.target.closest('#tdStage'); if (!st || e.target.closest('.tdcard')) return; TDDRAG = { x: e.clientX, y: e.clientY, px: TDM.px, py: TDM.py }; TDMOVED = false; });
document.addEventListener('pointermove', e => { const g = TDDRAG; if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (Math.abs(dx) + Math.abs(dy) > 6) TDMOVED = true; if (TDMOVED) { TDM.px = g.px + dx; TDM.py = g.py + dy; const ly = document.querySelector('#tdStage .tdlayer'); if (!ly || !TDB) return tdStage(); ly.style.transform = `translate3d(${TDM.px - TDB.px}px,${TDM.py - TDB.py}px,0)`; } }); /* jlb80: geser = pindahkan lapisan saja, tanpa menggambar ulang */
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => { TDDRAG = null; }));

/* jlb77: geser kartu ke bawah untuk menyembunyikan, ke atas untuk membuka */
(function () { let y0 = null;
  document.addEventListener('touchstart', e => { const c = e.target.closest('.tdcard'); y0 = c ? e.touches[0].clientY : null; }, { passive:true });
  document.addEventListener('touchend', e => { if (y0 == null) return; const c = e.target.closest && e.target.closest('.tdcard'), dy = e.changedTouches[0].clientY - y0; y0 = null;
    if (!c || document.body.dataset.view !== 'tadabbur') return;
    if (c.classList.contains('tdmini') && dy < -30) { TDM.hide = false; tdMap(); }
    else if (!c.classList.contains('tdmini') && dy > 60 && c.scrollTop <= 0 && c.querySelector('[data-act="hidecard"]')) { TDM.hide = true; tdMap(); } }, { passive:true });
})();
