/* =========================================================
   Tadabbur Alam (jlb55, dewasa): peta Jaringan Ayat (#tadabbur) dan halaman topik (#tadabbur/K-01).
   Data: js/jlb_tadabburdata.js (window.TD). Bingkai: tadabbur (renungan), bukan pembuktian ilmiah.
   Tanpa kuis dan poin. Bintang dan catatan pribadi hanya di perangkat ini (tdLoad/tdSave di jlb_core.js).
   ========================================================= */
const TD_STEPS = [0.32, 0.62, 1.2], TD_LV = ['Jauh', 'Sedang', 'Dekat'];
const TD_TABS = [['ayat', 'Ayat*'], ['tafsir', 'Tafsir*'], ['sains', 'Sains*'], ['praktik', 'Praktik*'], ['sumber', 'Sumber']];
const TD_KINDS = ['Ayat atau terjemah', 'Tafsir', 'Sains', 'Lainnya'];
const TD_AIR = [['Menguap', 'Panas Matahari mengubah air laut dan permukaan bumi menjadi uap air yang naik ke atmosfer.'], ['Awan', 'Uap naik, mendingin, lalu mengembun di sekitar partikel kecil dan membentuk awan.'], ['Hujan', 'Tetes air di awan membesar sampai terlalu berat, lalu jatuh sebagai hujan.'], ['Mengalir', 'Air meresap ke tanah dan mengalir lewat sungai kembali ke laut. Daur pun berulang.']];
let TDM = { z: 0.32, px: 0, py: 0, sel: 'H-01', fl: -1, trail: ['H-01'] }, TDT = null, TDG = null, TDDRAG = null, TDMOVED = false;

function tdGraph() {
  if (TDG) return TDG;
  const G = { nodes: {}, cores: [] }, CX = 700, CY = 650, HR = 430;
  const hubs = TD.B.map((r, i) => { const a = (-90 + i * 72) * Math.PI / 180; return { id: 'h' + i, kind: 'hub', r: i, x: CX + HR * Math.cos(a), y: CY + HR * Math.sin(a), a }; });
  hubs.forEach(h => { G.nodes[h.id] = h; });
  const by = {}; Object.keys(TD.T).forEach(id => { const t = TD.T[id]; (by[t.b] = by[t.b] || []).push(id); });
  Object.keys(by).forEach(k => {
    const list = by[k], h = hubs[+k], n = list.length, R = n >= 9 ? 205 : (n >= 6 ? 170 : 130);
    list.forEach((id, j) => { const t = TD.T[id], a = h.a + j * 2 * Math.PI / n; const nd = { id, kind: 'core', r: +k, sh: t.sn, title: t.n, ayat: t.ref, x: h.x + R * Math.cos(a), y: h.y + R * Math.sin(a), a, kids: [] }; G.nodes[id] = nd; G.cores.push(nd); });
  });
  G.cores.forEach(c => { TD.T[c.id].p.forEach(p => c.kids.push(p[0])); });
  G.cores.forEach(c => { TD.T[c.id].p.forEach((p, j) => { const n = c.kids.length, a = c.a + j * 2 * Math.PI / n + 0.3; G.nodes[p[0]] = { id: p[0], kind: 'sat', parent: c.id, r: c.r, type: p[1], title: p[2], ayat: p[3], ar: p[4], tj: p[5], x: c.x + 54 * Math.cos(a), y: c.y + 54 * Math.sin(a) }; }); });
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
    <div class="tdchips">${chips}</div><div class="tdstage" id="tdStage"></div>
    <div class="tdleg"><span>● emas: sudah kurenungi</span><span>○ siap dibuka</span><span>* dalam tinjauan ustadz</span><span>┄ hubungan antar-topik</span></div></div>`;
  $('#tdJump').value = sn.id;
  tdStage();
}
function tdStage() {
  const G = tdGraph(), st = $('#tdStage'); if (!st) return;
  const N = G.nodes, z = TDM.z, sel = TDM.sel, fl = TDM.fl, W = st.clientWidth || 390, D = tdDone();
  const tx = W / 2 - 700 * z + TDM.px, ty = 200 - 650 * z + TDM.py, sx = x => x * z + tx, sy = y => y * z + ty;
  const lv = z < 0.5 ? 1 : (z < 1.0 ? 2 : 3), sn = N[sel], op = sn.kind === 'core' ? sel : (sn.kind === 'sat' ? sn.parent : null);
  const on = r => fl < 0 || fl === r, L = (a, b) => 'M' + sx(a.x).toFixed(1) + ' ' + sy(a.y).toFixed(1) + 'L' + sx(b.x).toFixed(1) + ' ' + sy(b.y).toFixed(1);
  let dIn = '', dCr = '', dHi = '', dOr = '', glows = '', pills = '', nodes = '', labels = '';
  G.cores.forEach(c => { const seg = L(N['h' + c.r], c); dIn += seg; if (sel === c.id || sel === 'h' + c.r) dHi += seg; });
  for (let i = 0; i < 5; i++) dIn += L(N['h' + i], N['h' + ((i + 1) % 5)]);
  TD.X.forEach(e => { const a = N[e[0]], b = N[e[1]]; if (!a || !b) return; const seg = L(a, b); dCr += seg; if (sel === e[0] || sel === e[1]) { dHi += seg; if (lv >= 2) pills += `<span class="tdpl" style="left:${(sx((a.x + b.x) / 2) - 65).toFixed(0)}px;top:${(sy((a.y + b.y) / 2) - 10).toFixed(0)}px">${esc(e[2])}</span>`; } });
  const btn = (x, y, hit, d, bg, glow, ring, opa, pe, aria, attrs) => `<button class="tdn" ${attrs} aria-label="${esc(aria)}" style="left:${(x - hit / 2).toFixed(0)}px;top:${(y - hit / 2).toFixed(0)}px;width:${hit}px;height:${hit}px;border:${ring};opacity:${opa};pointer-events:${pe}"><span style="width:${d}px;height:${d}px;background:${bg};box-shadow:${glow}"></span></button>`;
  const lab = (t, x, y, s, w, c, opa) => `<span class="tdlb" style="left:${(x - 55).toFixed(0)}px;top:${y.toFixed(0)}px;font-size:${s}px;font-weight:${w};color:${c};opacity:${opa}">${esc(t)}</span>`;
  TD.B.forEach((r, i) => { const h = N['h' + i], x = sx(h.x), y = sy(h.y), dd = 26 + z * 16, sz = Math.round((460 * z) | 0), col = r[2];
    glows += `<div class="tdgl" aria-hidden="true" style="left:${(x - 230 * z).toFixed(0)}px;top:${(y - 230 * z).toFixed(0)}px;width:${sz}px;height:${sz}px;background:radial-gradient(circle,${col}40 0%,rgba(0,0,0,0) 70%)"><img src="img/tadabbur/nebula.webp" alt="" style="filter:${tdNebula[i]}" loading="lazy" decoding="async"></div>`;
    nodes += `<img class="tdneu" aria-hidden="true" alt="" src="img/tadabbur/neuron-hub.webp" style="left:${(x - 62).toFixed(0)}px;top:${(y - 62).toFixed(0)}px;opacity:${on(i) ? 0.55 : 0.12}" loading="lazy" decoding="async">`;
    nodes += btn(x, y, 44, dd, col, `0 0 20px 6px ${col}88`, sel === h.id ? '2px solid #FFFFFF' : '2px solid transparent', on(i) ? 1 : 0.25, 'auto', 'Bidang ' + r[1], `data-hub="${h.id}"`);
    labels += lab(r[1].toUpperCase(), x, y + dd / 2 + 4, lv === 1 ? 12 : 11, 800, col, on(i) ? 1 : 0.3); });
  let doneN = 0;
  G.cores.forEach(c => { const col = TD.B[c.r][2], x = sx(c.x), y = sy(c.y), dn = !!(D[c.id] && D[c.id].ok), dd = 8 + z * 8; if (dn) doneN++;
    { const ns = Math.round(60 + 70 * z); nodes += `<img class="tdneu" aria-hidden="true" alt="" src="img/tadabbur/neuron-topik.webp" style="left:${(x - ns / 2).toFixed(0)}px;top:${(y - ns / 2).toFixed(0)}px;width:${ns}px;height:${ns}px;opacity:${on(c.r) ? (sel === c.id ? 1 : 0.85) : 0.12}" loading="lazy" decoding="async">`; }
    nodes += btn(x, y, 44, dd, dn ? '#F2B705' : col, dn ? '0 0 14px 5px rgba(242,183,5,.6)' : `0 0 8px 2px ${col}88`, sel === c.id ? '2px solid #FFFFFF' : '2px solid transparent', on(c.r) ? 1 : 0.2, lv === 1 ? 'none' : 'auto', c.title + (dn ? ', sudah kurenungi' : ''), `data-core="${c.id}"`);
    if (lv >= 2 || sel === c.id) labels += lab(c.sh, x, y + dd / 2 + 4, 11, 700, '#E6ECFF', on(c.r) ? 1 : 0.3); });
  if (lv === 3 && op) { const p = N[op]; p.kids.forEach(kid => { const k = N[kid], x = sx(k.x), y = sy(k.y), col = TD.B[k.r][2]; dOr += L(p, k); if (sel === kid) dHi += L(p, k);
    nodes += `<img class="tdneu" aria-hidden="true" alt="" src="img/tadabbur/neuron-kecil.webp" style="left:${(x - 24).toFixed(0)}px;top:${(y - 24).toFixed(0)}px;width:48px;height:48px;opacity:${sel === kid ? 1 : 0.8}" loading="lazy" decoding="async">`;
    nodes += btn(x, y, 32, 11, k.type === 'P' ? col : '#FFFFFF', `0 0 6px 1px ${col}99`, sel === kid ? '2px solid #F2B705' : '2px solid transparent', 1, 'auto', (k.type === 'P' ? 'Ayat paralel: ' : 'Ayat kauniyah: ') + k.title, `data-sat="${kid}"`);
    if (sel === kid) labels += lab(k.title.length > 18 ? k.title.slice(0, 17) + '…' : k.title, x, y + 12, 11, 700, '#FFE08A', 1); }); }
  /* kartu */
  let card;
  if (sn.kind === 'hub') { const cnt = G.cores.filter(c => c.r === sn.r).length, lit = G.cores.filter(c => c.r === sn.r && D[c.id] && D[c.id].ok).length;
    card = `<span class="tdk" style="color:#2450D6">BIDANG</span><b class="tdt">${esc(TD.B[sn.r][1])}</b><span class="tdm2">${cnt} topik inti · ${lit} menyala</span><button class="tdbtn blue" data-act="zoomhub">Jelajahi bidang ini</button>`;
  } else if (sn.kind === 'core') {
    const nbs = []; TD.X.forEach(e => { if (e[0] === sel) nbs.push([e[1], e[2]]); else if (e[1] === sel) nbs.push([e[0], e[2]]); });
    const np = sn.kids.filter(k => N[k].type === 'P').length, nu = sn.kids.length - np, dn = !!(D[sel] && D[sel].ok);
    card = `<div class="tdrow"><img class="tdthumb" src="img/tadabbur/topik-${sel}.webp" alt="" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'"><div class="tdcol"><span class="tdk" style="color:${TD.B[sn.r][2]}">${esc(TD.B[sn.r][1].toUpperCase())}</span><b class="tdt">${esc(sn.title)}</b><span class="tdm2">${esc(sn.ayat)}${dn ? ' · sudah kurenungi' : ''}</span></div></div>
      ${nbs.length ? `<div class="tdnb">${nbs.slice(0, 3).map(([id, why]) => `<button data-go="${id}"><b>→ ${esc(N[id].sh)}</b><span>${esc(why)}</span></button>`).join('')}</div>` : ''}
      ${sn.kids.length ? `<button class="tdbtn blue" data-act="orbit">Buka orbit ayat: ${np} paralel · ${nu} kauniyah</button>` : ''}
      <a class="tdbtn go" href="#tadabbur/${sel}">${dn ? 'Buka lagi' : 'Buka topik'}</a>`;
  } else { const p = N[sn.parent];
    card = `<div class="tdrow"><span class="tdk" style="color:${sn.type === 'P' ? '#13836F' : '#B86E12'}">${sn.type === 'P' ? 'AYAT PARALEL' : 'AYAT KAUNIYAH'}</span><span class="tdm2">${esc(sn.ayat)}</span></div><b class="tdt">${esc(sn.title)}</b>
      <div class="tdar" lang="ar" dir="rtl">${esc(sn.ar)}</div><p class="tdtj">${esc(sn.tj)}</p><span class="tdok">Cocok mushaf · tafsir dalam tinjauan ustadz</span>
      <button class="tdbtn" data-go="${sn.parent}">← ${esc(p.title)}</button>`; }
  const trail = TDM.trail.map(id => { const q = N[id]; return q.kind === 'hub' ? TD.B[q.r][1] : (q.kind === 'core' ? q.sh : q.title.slice(0, 14)); }).join(' › ');
  st.innerHTML = `${glows}<svg class="tdsvg" aria-hidden="true" width="${W}" height="600" viewBox="0 0 ${W} 600"><path d="${dIn}" fill="none" stroke="#3A4F8F" stroke-width="1" opacity=".7"/><path d="${dOr}" fill="none" stroke="#6C80B8" stroke-width="1" opacity=".8"/><path d="${dCr}" fill="none" stroke="#9FB3E8" stroke-width="1.4" stroke-dasharray="4 5"/><path d="${dHi}" fill="none" stroke="#F2B705" stroke-width="2.4" stroke-linecap="round"/></svg>${pills}${nodes}${labels}
    <div class="tdhint"><span>Geser untuk menjelajah · +/− untuk zoom · ketuk dua kali pada node inti untuk membuka orbit ayatnya</span><b>Jejak: ${esc(trail)}</b></div><div class="tdcard">${card}</div>`;
}
function tdPick(id, z2) {
  const n = tdGraph().nodes[id]; if (!n) return;
  let z = z2 || TDM.z; if (!z2 && z < 0.5 && n.kind !== 'hub') z = 0.62;
  TDM = Object.assign(TDM, { sel: id, z, px: (700 - n.x) * z, py: (650 - n.y) * z, trail: TDM.trail.filter(t => t !== id).concat([id]).slice(-4) });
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
    return `<svg role="img" aria-label="Skema daur air: laut, uap, awan, hujan, sungai" viewBox="0 0 358 190" class="tdfig"><rect width="358" height="190" fill="#CFE8FF"/><circle cx="306" cy="36" r="19" fill="#F2B705"/><polygon points="226,152 288,66 358,152 358,190 226,190" fill="#6B8F71"/><polygon points="288,66 273,90 283,86 290,94 298,85 304,88" fill="#F4F7FB"/><rect y="150" width="358" height="40" fill="#2F7FD1"/><path d="M0 158 C30 150 50 166 80 158 C110 150 130 166 160 158 C190 150 210 166 240 158 L240 190 L0 190 Z" fill="#4B97E6"/>
      <g opacity="${o(1)}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7"><path d="M36 148 C26 130 46 122 36 100"/><path d="M84 148 C74 130 94 122 84 104"/><path d="M132 148 C122 130 142 122 132 106"/></g>
      <g opacity="${o(2)}"><ellipse cx="150" cy="66" rx="44" ry="19" fill="#F4F7FB"/><ellipse cx="118" cy="74" rx="30" ry="14" fill="#E5ECF6"/><ellipse cx="186" cy="74" rx="30" ry="14" fill="#E5ECF6"/></g>
      <g opacity="${o(3)}" stroke="#1D5FB8" stroke-width="3" stroke-linecap="round"><path d="M122 94 L118 118"/><path d="M138 96 L134 124"/><path d="M154 94 L150 120"/><path d="M170 96 L166 126"/><path d="M186 94 L182 118"/></g>
      <g opacity="${o(4)}" fill="none" stroke="#2F7FD1" stroke-width="6" stroke-linecap="round"><path d="M276 112 C268 132 246 140 232 150"/></g>
      <g font-family="Saira, sans-serif" font-size="10" font-weight="700" fill="#0F1D3D"><text x="8" y="14">SKEMA DAUR AIR</text><text x="26" y="96" opacity="${o(1)}">Evaporasi</text><text x="104" y="40" opacity="${o(2)}">Kondensasi</text><text x="204" y="112" opacity="${o(3)}">Presipitasi</text><text x="226" y="178" opacity="${o(4)}" fill="#FFFFFF">Aliran</text></g></svg>
      <div class="tdfb"><div class="tdsteps">${TD_AIR.map((t, i) => `<button data-tdstep="${i + 1}" aria-pressed="${s === i + 1}">${i + 1}. ${t[0]}</button>`).join('')}</div><div class="tdstx"><b>${TD_AIR[s - 1][0]}</b><p>${TD_AIR[s - 1][1]}</p><span>Skema ringkas; rujukan: NASA GPM, Water Cycle.</span></div></div>`; }
  if (id === 'G-03') { const R = 6371, rs = [['Kerak', 6371, '#8A6A45', '5–70 km, padat'], ['Mantel', 6336, '#C9843A', 'sampai ±2.890 km, padat tetapi mengalir sangat lambat'], ['Inti luar', 3481, '#F2B705', '±2.890–5.150 km, cair'], ['Inti dalam', 1220, '#FFF2B8', 'dari ±5.150 km ke pusat, padat (jari-jari ±1.220 km)']];
    return `<div class="tdfb tdlay"><svg role="img" aria-label="Skema lapisan Bumi dengan jari-jari sesuai skala" viewBox="0 0 200 200" class="tdfig sq">${rs.map(r => `<circle cx="100" cy="100" r="${(r[1] / R * 92).toFixed(1)}" fill="${r[2]}"/>`).join('')}<circle cx="100" cy="100" r="92" fill="none" stroke="#0F1D3D" stroke-width="1" opacity=".4"/></svg><ul class="tdlg">${rs.map(r => `<li><i style="background:${r[2]}"></i><b>${r[0]}</b> ${r[3]}</li>`).join('')}<li class="tdnote">Skala jari-jari sesuai angka di atas; ketebalan kerak digambar tipis.</li></ul></div>`; }
  if (id === 'K-01') { const pts = [[18, 8], [30, 20], [44, 24], [58, 40], [72, 44], [86, 62], [100, 64], [116, 84], [130, 86], [146, 106], [160, 108], [176, 126]];
    return `<div class="tdfb"><svg role="img" aria-label="Skema hubungan jarak dan kecepatan menjauh galaksi" viewBox="0 0 220 150" class="tdfig"><rect width="220" height="150" fill="#10204A"/><path d="M28 124 H206 M28 124 V10" stroke="#9FB3E8" stroke-width="1.5" fill="none"/><path d="M28 124 L200 20" stroke="#F2B705" stroke-width="1.6" stroke-dasharray="4 4"/>${pts.map(p => `<circle cx="${28 + p[0]}" cy="${124 - p[1] * 0.84 - 4}" r="3.2" fill="#7C9CFF"/>`).join('')}<text x="206" y="138" text-anchor="end" font-size="9" fill="#E6ECFF" font-family="Saira,sans-serif">jarak galaksi →</text><text x="34" y="18" font-size="9" fill="#E6ECFF" font-family="Saira,sans-serif">↑ kecepatan menjauh</text></svg><span class="tdnote2">Skema untuk membayangkan: makin jauh, makin cepat menjauh. Bukan data hasil ukur.</span></div>`; }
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
  el.innerHTML = `<div class="td tdtopic"><div class="tdh light"><a class="tdback" href="#tadabbur" aria-label="Kembali ke Jaringan Ayat">${I('chev', 'flip')}</a><b>${esc(TD.B[d.b][1])}</b><span class="tdref">${esc(d.ref)}</span></div>
    <div class="tdttl"><h1>${esc(d.n)}</h1><p>${esc(d.q)}</p></div>
    <section class="tdhero">${fig || `<img src="img/tadabbur/topik-${id}.webp" alt="Ilustrasi: ${esc(d.n)}" width="1280" height="720" decoding="async" onerror="this.style.display='none'">`}<span class="tdil">${fig ? 'Skema' : 'Ilustrasi'}</span></section>
    <div class="tdtabs" role="tablist">${TD_TABS.map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${T.tab === k}" aria-pressed="${T.tab === k}">${n}</button>`).join('')}</div>
    <div id="tdBody">${tdTab(d, T.tab)}</div>
    <section class="tdsec dark ren"><div class="tdrh"><b>Renungi*</b><span>langkah ${T.r} dari 3</span></div>
      ${T.r >= 1 ? `<div class="tdstep"><b>1 · Amati</b><p>${esc(d.r[0])}</p></div>` : ''}${T.r >= 2 ? `<div class="tdstep"><b>2 · Renungkan</b><p>${esc(d.r[1])}</p></div>` : ''}${T.r >= 3 ? `<div class="tdstep gold"><b>3 · Kembali kepada Allah</b><p>${esc(d.r[2])}</p></div>` : ''}
      ${T.r < 3 ? `<button class="tdbtn ghost" data-act="next">${T.r === 1 ? 'Lanjut: renungkan' : 'Lanjut: kembali kepada Allah'}</button>` : ''}</section>
    <section class="tdsec"><label for="tdNote" class="tdh3">CATATAN SAYA (opsional)</label><textarea id="tdNote" rows="3" maxlength="1500" placeholder="Apa yang terasa dari ayat ini?">${esc(rec.note || '')}</textarea><span class="tdnote2">Disimpan di perangkat ini saja.</span></section>
    <div class="tddone"><button class="tddn ${rec.ok ? 'on' : ''}" data-act="done" aria-pressed="${!!rec.ok}">${rec.ok ? 'Bintangku menyala ✓ (ketuk untuk batal)' : 'Sudah kurenungi'}</button><span class="tdnote2 c">Tanpa kuis dan poin. Bintangmu menyala di peta.</span></div>
    <section class="tdrep"><button class="tdrept" data-act="rep" aria-expanded="${T.rep}"><span>${T.rep ? 'Tutup form koreksi' : '* Dalam tinjauan ustadz. Ada koreksi? Ketuk untuk melapor.'}</span><span aria-hidden="true">${T.rep ? '−' : '+'}</span></button>
      ${T.rep && !T.sent ? `<div class="tdrf"><span>Topik ini masih dalam tinjauan ustadz. Koreksimu membantu kami memperbaikinya.</span><div class="tdkinds">${TD_KINDS.map((k, i) => `<button data-rk="${i}" aria-pressed="${T.rk === i}">${k}</button>`).join('')}</div><label for="tdKor" class="tdh3">APA YANG PERLU DIPERBAIKI?</label><textarea id="tdKor" rows="3" maxlength="1200" placeholder="Tulis bagian yang keliru dan saranmu">${esc(T.rtext)}</textarea><button class="tdbtn go" data-act="send">Kirim koreksi</button><span class="tdnote2">Yang dikirim hanya isi koreksi dan nama topik. Catatan pribadimu tetap di perangkat ini.</span></div>` : ''}
      ${T.rep && T.sent ? `<div class="tdthx"><b>Terima kasih.</b> Koreksimu sudah dikirim dan akan diperiksa sebelum isi topik diperbarui.</div>` : ''}</section></div>`;
  el.style.setProperty('--tdc', col);
}
function tdSend() {
  const T = TDT, d = TD.T[T.id], txt = ($('#tdKor') ? $('#tdKor').value : T.rtext).trim(); T.rtext = txt;
  if (!txt) { jtoast('Tulis dulu bagian yang perlu diperbaiki'); return; }
  const body = new URLSearchParams({ 'form-name': 'koreksi-topik', 'bot-field': '', topik: T.id + ' · ' + d.n, jenis: TD_KINDS[T.rk], koreksi: txt }).toString();
  fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body }).then(r => { if (!r.ok) throw 0; T.sent = true; T.rtext = ''; tdTopic(T.id); }).catch(() => jtoast('Belum terkirim. Cek koneksi lalu coba lagi.'));
}
function renderTadabbur() {
  if (isKidP()) { location.hash = '#taman'; return; }
  const a = ROUTE_ARG;
  if (a && TD.T[a]) return tdTopic(a);
  TDT = null; tdMap();
}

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
  if ((b = q('[data-fl]'))) { TDM.fl = +b.dataset.fl; return tdMap(); }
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
document.addEventListener('pointermove', e => { const g = TDDRAG; if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (Math.abs(dx) + Math.abs(dy) > 6) TDMOVED = true; if (TDMOVED) { TDM.px = g.px + dx; TDM.py = g.py + dy; tdStage(); } });
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => { TDDRAG = null; }));
