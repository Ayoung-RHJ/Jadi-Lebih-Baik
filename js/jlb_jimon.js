/* =========================================================
   Jimon Pintar: offline chat that only answers from checked content.
   No internet, no AI service, nothing leaves the phone except the family sync.
   ========================================================= */
const JQ = [
  ['Rukun Islam ada berapa?', ['5', '3', '6'], 'QS dan hadits Jibril'],
  ['Sebelum sholat kita harus…', ['Berwudhu', 'Makan', 'Tidur'], 'QS Al-Ma’idah 5:6'],
  ['Nabi yang membuat kapal besar adalah…', ['Nabi Nuh', 'Nabi Musa', 'Nabi Yunus'], 'QS Hud 11:37'],
  ['Kata pertama wahyu pertama adalah…', ['Bacalah (Iqra’)', 'Sholatlah', 'Berdoalah'], 'QS Al-‘Alaq 96:1'],
  ['Sholat Maghrib ada berapa rakaat?', ['3', '2', '4'], 'ijma’'],
  ['Kepada orang tua, kita tidak boleh berkata…', ['“Ah”', 'Terima kasih', 'Tolong'], 'QS Al-Isra’ 17:23'],
  ['Malaikat yang membawa wahyu adalah…', ['Jibril', 'Mikail', 'Israfil'], 'QS Al-Baqarah 2:97'],
  ['Lailatul Qadar lebih baik dari…', ['1000 bulan', '100 hari', '1 tahun'], 'QS Al-Qadr 97:3']
];
const JFACT = ['Kucing tidak najis dan boleh berada di rumah (HR. Abu Dawud, Tirmidzi).', 'Sahabat Abu Hurairah sayang sekali pada kucing. Julukannya berarti “bapak kucing kecil”.', 'Menyayangi hewan itu perbuatan baik. Kalau kita merawat hewan, beri makan dan minum, ya.'];
/* ---- Jimon Pintar, jlb7: a SimSimi-style pair table that runs offline.
   1) clean the message (lowercase, kid slang, stretched letters), 2) safety rules first,
   3) answers taught by Ayah/Ibu (Ruang Orang Tua > Ajari Jimon), 4) a follow-up to Jimon's last question,
   5) the closest pair in the table (whole words, phrases, small typos), 6) a friendly fallback.
   Islamic lines are only those approved in the Lembar Periksa. A reply with a clip plays Jimon's recorded voice. */
const JSLANG = { hlo:'halo', helo:'halo', hallo:'halo', hello:'halo', hai:'halo', hi:'halo', hy:'halo', hei:'halo', hey:'halo', p:'halo', ping:'halo',
  ass:'assalamualaikum', askum:'assalamualaikum', aslm:'assalamualaikum', assalamu:'assalamualaikum', asalamualaikum:'assalamualaikum', assalamualaikom:'assalamualaikum', samlekom:'assalamualaikum',
  gmn:'gimana', bgmn:'bagaimana', knp:'kenapa', napa:'kenapa', ga:'tidak', gak:'tidak', nggak:'tidak', ngga:'tidak', enggak:'tidak', engga:'tidak', tdk:'tidak', ndak:'tidak', kagak:'tidak',
  udh:'sudah', udah:'sudah', sdh:'sudah', dah:'sudah', blm:'belum', blom:'belum', aq:'aku', gue:'aku', gw:'aku', sy:'aku', saya:'aku', km:'kamu', kmu:'kamu', lu:'kamu', lo:'kamu', elu:'kamu', dirimu:'kamu',
  lg:'lagi', yg:'yang', dgn:'dengan', sm:'sama', bgt:'banget', bngt:'banget', mkn:'makan', maem:'makan', mam:'makan', bobo:'tidur', bobok:'tidur', bobok:'tidur', tdr:'tidur',
  makasi:'terimakasih', makasih:'terimakasih', mksh:'terimakasih', mks:'terimakasih', thanks:'terimakasih', thank:'terimakasih', tq:'terimakasih', trims:'terimakasih', tengkyu:'terimakasih',
  ok:'oke', okay:'oke', okey:'oke', oce:'oke', sip:'oke', siap:'oke', yoi:'iya', yup:'iya', ya:'iya', y:'iya', iy:'iya', yes:'iya', no:'tidak',
  cape:'capek', capai:'capek', lelah:'capek', bt:'bosan', boring:'bosan', gabut:'bosan', bete:'bosan', bosen:'bosan', bosenn:'bosan', bosann:'bosan', jmn:'jimon', jimonn:'jimon', jimmon:'jimon', meng:'kucing', cing:'kucing', kitty:'kucing',
  sholat:'sholat', shalat:'sholat', salat:'sholat', solat:'sholat', sembahyang:'sholat', wudu:'wudhu', wudlu:'wudhu', mamah:'ibu', mama:'ibu', mamih:'ibu', bunda:'ibu', umi:'ibu', ummi:'ibu', emak:'ibu',
  papa:'ayah', papah:'ayah', abi:'ayah', bapak:'ayah', babeh:'ayah', abang:'kakak', kak:'kakak', dek:'adik', adek:'adik', wkwk:'haha', wkwkwk:'haha', hihi:'haha', hehe:'haha', xixi:'haha', lol:'haha',
  dadah:'dadah', bye:'dadah', bai:'dadah', daah:'dadah', gk:'tidak', bisa2:'bisa', hp:'hp', yt:'youtube', mabar:'game', ngegame:'game', ngantuk:'ngantuk', ngantok:'ngantuk' };
/* jlb61: lebih banyak kosakata anak, kata pengisi dibuang, akhiran -nya dikupas */
Object.assign(JSLANG, { denger:'dengar', dengerin:'dengar', dengerr:'dengar', liat:'lihat', ngeliat:'lihat', liatin:'lihat', mon:'jimon', apakabar:'apa kabar', dimana:'di mana', dmn:'di mana', kemana:'ke mana', apakah:'apa', siapakah:'siapa', kenapakah:'kenapa', bolehkah:'boleh', bisakah:'bisa', maukah:'mau',
  tmn:'teman', temen:'teman', temenku:'temanku', temanku:'temanku', temenan:'teman', tman:'teman', orng:'orang', org:'orang', skrg:'sekarang', skrng:'sekarang', kmrn:'kemarin', kemaren:'kemarin', bsk:'besok', besokk:'besok', tp:'tapi', krn:'karena', krna:'karena', utk:'untuk', jg:'juga', jga:'juga',
  aja:'saja', ajah:'saja', doang:'saja', emg:'memang', emang:'memang', gt:'begitu', gitu:'begitu', gini:'begini', gimana:'bagaimana', gimn:'bagaimana', kyk:'seperti', kayak:'seperti', pengen:'ingin', pingin:'ingin', pgn:'ingin', mau:'mau', trus:'terus', terusin:'terus',
  asik:'asyik', asikk:'asyik', mantul:'mantap', cakep:'cantik', imut:'lucu', ganteng:'tampan', bagusss:'bagus', gabisa:'tidak bisa', gamau:'tidak mau', gatau:'tidak tahu', gaktau:'tidak tahu', tau:'tahu', nggaktau:'tidak tahu', nonton:'nonton', ntn:'nonton',
  mandi:'mandi', mndi:'mandi', laper:'lapar', lapeer:'lapar', haus:'haus', ngantuk:'ngantuk', pusing:'pusing', sakit:'sakit', demam:'demam', batuk:'batuk', pilek:'pilek', sekul:'sekolah', skolah:'sekolah', skul:'sekolah', pr:'pr', matematik:'matematika', mtk:'matematika', ipa:'ipa', ips:'ips' });
const JSTOP = new Set(['dong', 'deh', 'sih', 'nih', 'nah', 'lho', 'loh', 'lah', 'yah', 'toh', 'kok_']), JNYA = new Set(['punya', 'tanya', 'bunyi', 'hanya']);
function jnorm(t) {
  t = (t || '').toLowerCase().replace(/[’'‘`]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/([a-z])\1{2,}/g, '$1').replace(/\s+/g, ' ').trim();
  return t.split(' ').filter(Boolean).map(w => JSLANG[w] || JSLANG[w.replace(/(.)\1+/g, '$1')] || w).join(' ').split(' ').filter(w => !JSTOP.has(w)).map(w => (w.length >= 6 && w.endsWith('nya') && !JNYA.has(w)) ? w.slice(0, -3) : w).join(' ');
}
function jlev(a, b) { if (Math.abs(a.length - b.length) > 1) return 2; const m = a.length, n = b.length, d = Array.from({ length:m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n]; }
/* score one keyword (word or phrase) against the cleaned message */
function jhit(msg, toks, kw) {
  if (kw.includes(' ')) return (' ' + msg + ' ').includes(' ' + kw + ' ') ? 3 + kw.split(' ').length : 0;
  if (toks.includes(kw)) return 3;
  if (kw.length >= 6 && toks.some(w => w.length >= 5 && w[0] === kw[0] && jlev(w, kw) <= 1)) return 2;
  return 0;
}
const JCAT = 'jimon';
/* the pair table: k = keywords, r = replies [text, clip], f = face, ask = what Jimon asked back */
const JPAIRS = [
  { k:['assalamualaikum', 'salam'], r:[['Wa’alaikumussalam! Senang ketemu kamu lagi.', 'o_salam']], f:'senang' },
  { k:['selamat pagi', 'pagi jimon', 'pagi'], r:[['Selamat pagi! Sudah sholat Subuh?', 'o_pagi']], f:'senang', ask:'sholat' },
  { k:['selamat malam', 'malam jimon'], r:[['Sebentar lagi tidur ya. Sudah sholat Isya?', 'o_malam']], f:'senang', ask:'sholat' },
  { k:['selamat tidur', 'mau tidur', 'tidur dulu', 'ngantuk', 'tidur'], r:[['Selamat tidur! Sudah baca doa tidur?', 'o_tidur']], f:'ngantuk', ask:'doatidur' },
  { k:['halo', 'halo jimon'], r:[['Halo! Aku Jimon. Mau ngobrol apa hari ini?', 'o_halo'], ['Hai juga! Senang kamu datang.'], ['Halo halo! Aku di sini, siap menemanimu.']], f:'senang' },
  { k:['terimakasih', 'terima kasih'], r:[['Sama-sama! Aku senang belajar bersamamu.', 'o_terima']], f:'senang' },
  { k:['sudah sholat', 'habis sholat', 'selesai sholat', 'aku sholat'], r:[['MasyaAllah! Lenteramu menyala. Aku ikut senang.', 'o_sholat']], f:'tertawa' },
  { k:['apa kabar', 'kabar'], r:[['Alhamdulillah, aku baik! Kamu bagaimana?'], ['Aku sehat dan senang! Kabarmu?']], f:'senang', ask:'kabar' },
  { k:['lagi apa', 'sedang apa', 'ngapain', 'lagi ngapain'], r:[['Aku lagi menunggu kamu! Kamu lagi apa?'], ['Aku lagi menjaga toples bintangmu. Kamu lagi apa?']], f:'dengar', ask:'lagiapa' },
  { k:['kamu siapa', 'siapa kamu', 'nama kamu', 'namamu', 'nama'], r:[['Aku Jimon, kucing putih teman belajarmu!']], f:'senang' },
  { k:['umur', 'berapa tahun', 'umurmu', 'ulang tahun'], r:[['Aku tidak punya ulang tahun, tapi aku suka menemanimu setiap hari!']], f:'tertawa' },
  { k:['siapa yang menciptakan', 'yang buat kamu', 'pencipta'], r:[['Allah yang menciptakan semua makhluk, termasuk kucing sungguhan. Aku cuma kucing di aplikasi, dibuat Ayahmu.']], f:'senang' },
  { k:['suka makan apa', 'makanan kesukaan', 'ikan', 'suka apa'], r:[['Kucing sungguhan suka ikan. Kalau aku, paling suka melihat lenteramu menyala!']], f:'tertawa' },
  { k:['mau makan', 'makan', 'lapar', 'sarapan'], r:[['Jangan lupa bismillah dan pakai tangan kanan ya!', 'o_makan']], f:'senang' },
  { k:['sayang kamu', 'aku sayang', 'sayang jimon', 'love', 'cinta'], r:[['Aku juga senang bermain denganmu! Sayangi juga Ayah, Ibu, dan saudaramu ya.', 'o_sayang']], f:'tertawa' },
  { k:['lucu', 'imut', 'gemas', 'gemes', 'cute', 'pintar', 'keren'], r:[['Hihi, terima kasih! Kamu juga hebat.', 'tertawa']], f:'tertawa' },
  { k:['jelek', 'bodoh', 'nakal', 'benci', 'goblok', 'bego'], r:[['Aduh, kata-kata itu bisa bikin sedih. Yuk pakai kata yang baik ya.']], f:'peduli' },
  { k:['capek', 'pegal', 'pegel'], r:[['Wajar kok capek. Istirahat sebentar, minum air, lalu kita gerak lagi yuk.', 's_capek']], f:'peduli' },
  { k:['bosan'], r:[['Mau Kisah Akhlak, kuis, atau Gerak bersamaku?']], f:'dengar' },
  { k:['marah', 'kesal', 'sebal', 'jengkel'], r:[['Tarik napas, diam sebentar, lalu ambil wudhu ya.', 'o_marah']], f:'peduli' },
  { k:['sakit', 'demam', 'pusing', 'batuk', 'pilek'], r:[['Semoga cepat sembuh! Bilang ke Ayah atau Ibu ya, lalu istirahat dulu.']], f:'peduli' },
  { k:['bersin', 'hachi', 'hacih', 'hatsyi', 'hatchi'], r:[['Alhamdulillah! Yarhamukallah.', 'o_bersin']], f:'senang' },
  { k:['aku bohong', 'aku salah', 'minta maaf', 'maaf'], r:[['Hebat kamu mau mengaku. Minta maaf, lalu istighfar ya: Astaghfirullah.']], f:'peduli' },
  { k:['hujan'], r:[['Saat hujan, Nabi ﷺ berdoa: Allahumma shayyiban nafi‘a, semoga hujan yang bermanfaat.']], f:'senang' },
  { k:['kisah', 'cerita', 'dongeng'], r:[['Aku punya kisah seru. Buka Belajar, aku temani!', 'o_kisah'], ['Coba Kisah Akhlak di Belajar. Kamu ikut memilih di ceritanya!']], f:'senang' },
  { k:['olahraga', 'gerak', 'tinju', 'latihan', 'senam', 'ninja'], r:[['Ayo! Buka tab Gerak, aku jadi pelatihmu.']], f:'tertawa' },
  { k:['game', 'roblox', 'youtube', 'tiktok', 'minecraft', 'hp', 'main hp', 'gadget', 'film', 'kartun'], r:[['Main boleh, sesuai waktu dari Ayah dan Ibu ya. Kumpulkan XP untuk Peti Jumat!']], f:'dengar' },
  { k:['mandi', 'mandikan', 'kotor', 'debu'], r:[['Mandikan aku di Kamar Jimon setelah 1 misi selesai ya!']], f:'senang' },
  { k:['hiasan', 'baju', 'topi', 'syal', 'kacamata', 'mahkota', 'jubah', 'aksesoris'], r:[['Hiasanku terbuka saat levelmu naik. Coba pakaikan di Kamar Jimon!']], f:'tertawa' },
  { k:['jumat', 'peti', 'waktu main', 'menit main'], r:[['Peti Akhir Pekan buka hari Jumat, Sabtu, dan Minggu. Saat libur, Ayah atau Ibu bisa membukanya setiap hari. 10 XP jadi 10 menit main!']], f:'senang' },
  { k:['sekolah', 'guru', 'pr', 'tugas', 'ulangan'], r:[['Semangat belajarnya! Kerjakan PR dulu, nanti kita main kuis.']], f:'senang' },
  { k:['ayah', 'ibu', 'orang tua'], r:[['Ayah dan Ibu sayang sekali padamu. Sudah bantu mereka hari ini?']], f:'senang' },
  { k:['adik', 'kakak', 'saudara'], r:[['Saudara itu teman terbaik. Main bersama dan saling berbagi ya!']], f:'senang' },
  { k:['dadah', 'sampai jumpa', 'pergi dulu', 'pamit'], r:[['Sampai jumpa! Jangan lupa nyalakan lenteramu ya.', 'meong_3']], f:'senang' },
  { k:['haha'], r:[['Hihihi! Kamu lucu.', 'tertawa']], f:'tertawa' },
  { k:['tolong', 'bantu aku', 'bantuin'], r:[['Untuk hal penting, minta tolong Ayah atau Ibu ya. Aku bisa bantu kuis dan kisah!']], f:'peduli' },
  { k:['wudhu'], r:[['Supaya kita bersih dan siap menghadap Allah. Allah sendiri yang memerintahkan wudhu sebelum sholat (QS Al-Ma’idah 5:6). Mau coba di Belajar Seru?']], f:'senang' },
  { k:['sholat', 'lentera'], r:[['Sholat wajib ada 5: Subuh, Dzuhur, Ashar, Maghrib, Isya. Sudah nyalakan lenteramu hari ini?']], f:'senang', ask:'sholat' },
  { k:['doa'], r:[['Doa harian ada di Belajar Seru: doa minta ilmu, doa untuk orang tua, doa makan, dan doa tidur.']], f:'senang' },
  { k:['nabi'], r:[['Ada kisah Nabi Nuh, Ibrahim, Musa, Yunus, dan Nabi Muhammad ﷺ. Bukanya di Belajar Seru, aku temani!']], f:'senang' },
  { k:['kucing', 'meong'], r:[], fact:true, f:'tertawa' },
  { k:['oke', 'iya', 'baik'], r:[['Sip!'], ['Oke, aku siap!'], ['Siap, teman!']], f:'senang', short:true },
  { k:['tidak'], r:[['Tidak apa-apa. Mau ngobrol yang lain?']], f:'dengar', short:true }
];
/* follow-ups to the question Jimon just asked */
const JASK = {
  sholat:{ yes:['MasyaAllah! Lenteramu menyala. Aku ikut senang.', 'o_sholat', 'tertawa'], no:['Yuk sholat dulu, nanti lenteramu menyala. Aku tunggu ya!', '', 'peduli'] },
  doatidur:{ yes:['Hebat! Selamat tidur, sampai besok.', 'meong_2', 'ngantuk'], no:['Yuk dibaca dulu: Bismika Allahumma amutu wa ahya.', '', 'senang'] },
  kabar:{ yes:['Alhamdulillah, aku ikut senang!', '', 'tertawa'], no:['Semoga cepat membaik ya. Cerita juga ke Ayah atau Ibu.', '', 'peduli'] }
};
const JYES = ['sudah', 'iya', 'oke', 'baik', 'alhamdulillah', 'sehat', 'senang', 'bagus', 'baik baik', 'mantap', 'pernah'], JNO = ['belum', 'tidak', 'lupa', 'sedih', 'sakit', 'kurang'];
/* jlb61: kalimat cerita ("aku suka makan X", "tadi aku ...") ditanggapi sesuai isinya, lalu Jimon bertanya balik */
const jcap = x => x.charAt(0).toUpperCase() + x.slice(1);
function jslot(x, n) { let w = x.split(' ').slice(0, n || 5); while (w.length && /^(sama|dan|terus|tapi|karena|yang|di|ke|dengan)$/.test(w[w.length - 1])) w.pop(); return w.map(v => v === 'aku' ? 'kamu' : v).join(' '); }
function jtalk(msg, toks) {
  if (toks.length < 4) return null; let m, x;
  if (/^(apa|siapa|kenapa|mengapa|bagaimana|kapan|di mana|ke mana|berapa|apakah|bisa|boleh) /.test(msg)) return null;
  if ((m = msg.match(/aku (?:suka|senang|gemar|doyan) makan (.{3,60})/)) && (x = jslot(m[1], 4))) return jpick(['Wah, ' + x + ' pasti enak! Kamu makan itu sama siapa?', jcap(x) + '! Aku jadi ikut lapar. Kamu paling suka yang bagaimana?', 'Makan ' + x + ' itu seru! Jangan lupa baca bismillah, ya.']);
  if ((m = msg.match(/aku (?:suka|senang|gemar) (?:main |bermain )?(.{3,60})/)) && (x = jslot(m[1], 4))) return jpick(['Wah, kamu suka ' + x + '! Apa yang paling seru dari itu?', 'Asyik, ' + x + '! Sejak kapan kamu suka itu?', 'Aku senang mendengarnya. Ceritakan lebih banyak tentang ' + x + ', ya.']);
  if ((m = msg.match(/(hari ini|tadi pagi|tadi siang|tadi sore|tadi malam|tadi|kemarin|semalam) aku (.{3,70})/)) && (x = jslot(m[2], 6))) return jpick([jcap(m[1]) + ' kamu ' + x + '! Seru, ya. Ceritakan lagi, aku dengar.', 'Wah, ' + m[1] + ' kamu ' + x + '. Bagaimana perasaanmu?', 'Oh, ' + m[1] + ' kamu ' + x + '. Terus bagaimana?']);
  if ((m = msg.match(/aku (?:lagi|sedang|habis|baru saja|baru) (.{3,60})/)) && (x = jslot(m[1], 5))) return jpick(['Oh, kamu ' + x + '. Seru, ya! Ceritakan lagi, aku dengar.', 'Wah, kamu ' + x + '! Terus bagaimana?']);
  if ((m = msg.match(/aku (dapat|dikasih|dibelikan|diberi|menang|juara) (.{0,50})/))) { x = jslot(m[2], 4); return jpick(['Wah, kamu ' + m[1] + ' ' + x + '! Senangnya. Jangan lupa bilang terima kasih dan bersyukur.', 'MasyaAllah, ' + m[1] + ' ' + x + '! Aku ikut senang.']); }
  if ((m = msg.match(/aku (?:mau|ingin) jadi (.{3,40})/)) && (x = jslot(m[1], 3))) return jpick(['Aamiin! Semoga Allah memudahkan cita-citamu jadi ' + x + '. Rajin belajar dan berdoa, ya.', 'Keren, jadi ' + x + '! Mulai dari belajar yang rajin, ya.']);
  if ((m = msg.match(/aku (?:punya|memiliki) (.{3,50})/)) && (x = jslot(m[1], 4))) return jpick(['Wah, kamu punya ' + x + '! Ceritakan tentangnya, ya.', 'Asyik! Kamu punya ' + x + '. Dijaga baik-baik, ya.']);
  if ((m = msg.match(/(?:^| )(?:di )?(sekolah|rumah|kelas|masjid|taman) (.{3,50})/)) && (x = jslot(m[2], 5))) return jpick(['Wah, di ' + m[1] + ' ' + x + '! Ceritakan satu hal yang paling kamu ingat.', 'Oh, di ' + m[1] + ' ' + x + '. Seru ya! Terus bagaimana?']);
  if ((m = msg.match(/aku (?:tidak|belum) (?:suka|mau|bisa|mengerti|paham|tahu) (.{3,50})/)) && (x = jslot(m[1], 4))) return jpick(['Tidak apa-apa, pelan-pelan saja. Apa yang membuatmu begitu soal ' + x + '?', 'Oh begitu. Kalau ' + x + ' terasa sulit, minta Ayah atau Ibu menemanimu.']);
  return null;
}
/* jlb61: kalkulator dan logika bilangan sederhana */
const JNUMW = { nol:0, satu:1, dua:2, tiga:3, empat:4, lima:5, enam:6, tujuh:7, delapan:8, sembilan:9, sepuluh:10, sebelas:11, 'dua belas':12, 'tiga belas':13, 'empat belas':14, 'lima belas':15, 'enam belas':16, 'tujuh belas':17, 'delapan belas':18, 'sembilan belas':19, 'dua puluh':20, 'tiga puluh':30, 'empat puluh':40, 'lima puluh':50, seratus:100 };
function jmath(txt) {
  let e = String(txt).toLowerCase().replace(/[?=,!]/g, ' ').replace(/\s+/g, ' ').trim();
  const L = Object.keys(JNUMW).sort((a, b) => b.length - a.length);
  const hasNum = /\d/.test(e) || L.some(w => new RegExp('(^| )' + w + '( |$)').test(e));
  if (!hasNum) return null;
  /* soal cerita sederhana: dua angka */
  const nn = e.match(/\d+/g);
  if (nn && nn.length === 2 && /berapa/.test(e) && !/(jam|pukul|tahun|umur|usia)/.test(e)) { const a = +nn[0], b = +nn[1]; if (/(semua|total|seluruh|jumlah|bersama|digabung|jadi)/.test(e)) return a + ' + ' + b + ' = ' + (a + b) + '. Jumlahnya ' + (a + b) + '.'; if (/(sisa|tinggal|tersisa|sisanya)/.test(e) && a >= b) return a + ' - ' + b + ' = ' + (a - b) + '. Sisanya ' + (a - b) + '.'; }
  /* logika bilangan */
  let m;
  const num = t => { t = t.trim(); if (/^\d+$/.test(t)) return +t; return JNUMW[t] !== undefined ? JNUMW[t] : null; };
  const NP = '(\\d+|' + L.join('|') + ')';
  if ((m = e.match(new RegExp('(?:angka|bilangan)? ?(?:setelah|sesudah) ' + NP + '$'))) && num(m[1]) !== null) return 'Setelah ' + num(m[1]) + ' adalah ' + (num(m[1]) + 1) + '.';
  if ((m = e.match(new RegExp('(?:angka|bilangan)? ?(?:sebelum|sebelumnya) ' + NP + '$'))) && num(m[1]) !== null) return 'Sebelum ' + num(m[1]) + ' adalah ' + (num(m[1]) - 1) + '.';
  if ((m = e.match(new RegExp(NP + ' (?:itu )?(?:ganjil|genap)(?: atau (?:ganjil|genap))?$'))) && num(m[1]) !== null) { const n = num(m[1]); return n + ' itu ' + (n % 2 ? 'ganjil' : 'genap') + '. Bilangan genap bisa dibagi 2 tanpa sisa.'; }
  if ((m = e.match(new RegExp('(?:lebih )?(?:besar|banyak) (?:mana )?' + NP + ' atau ' + NP + '$'))) && num(m[1]) !== null && num(m[2]) !== null) { const a = num(m[1]), b = num(m[2]); return a === b ? 'Sama besar, dua-duanya ' + a + '.' : 'Yang lebih besar adalah ' + Math.max(a, b) + '.'; }
  if ((m = e.match(new RegExp('(?:lebih )?(?:kecil|sedikit) (?:mana )?' + NP + ' atau ' + NP + '$'))) && num(m[1]) !== null && num(m[2]) !== null) { const a = num(m[1]), b = num(m[2]); return a === b ? 'Sama, dua-duanya ' + a + '.' : 'Yang lebih kecil adalah ' + Math.min(a, b) + '.'; }
  if ((m = e.match(new RegExp('setengah (?:dari )?' + NP + '$'))) && num(m[1]) !== null) { const n = num(m[1]); return 'Setengah dari ' + n + ' adalah ' + (n / 2) + '.'; }
  if ((m = e.match(new RegExp('(?:dua kali lipat|dobel|dua kalinya) (?:dari )?' + NP + '$'))) && num(m[1]) !== null) return 'Dua kali lipat ' + num(m[1]) + ' adalah ' + (num(m[1]) * 2) + '.';
  /* hitungan */
  e = e.replace(/\b(berapa|hasil(?:nya)?|hitung|sama dengan|apa|jimon|mon|dong|ya|coba|tolong)\b/g, ' ');
  L.forEach(w => { e = e.replace(new RegExp('(^| )' + w + '(?= |$)', 'g'), '$1' + JNUMW[w]); });
  e = e.replace(/\b(ditambah|tambah|plus)\b/g, '+').replace(/\b(dikurang|kurang|minus)\b/g, '-').replace(/\b(dikali|kali|dikalikan)\b/g, '*').replace(/\b(dibagi|bagi)\b/g, '/').replace(/([\d)])\s*[x×]\s*([\d(])/g, '$1*$2').replace(/:/g, '/').replace(/\s+/g, '').replace(/^[^\d(]+/, '');
  if (!/^[\d+\-*\/().]+$/.test(e) || !/\d[+\-*\/]\(?\d/.test(e) || e.length > 30) return null;
  let r; try { r = Function('"use strict";return (' + e + ')')(); } catch (x) { return null; }
  if (typeof r !== 'number' || !isFinite(r)) return 'Hitungan itu belum bisa kujawab. Coba tanya Ayah, Ibu, atau gurumu, ya.';
  const shown = e.replace(/\*/g, ' x ').replace(/\//g, ' : ').replace(/\+/g, ' + ').replace(/-/g, ' - ');
  return shown.trim() + ' = ' + (Number.isInteger(r) ? r : (Math.round(r * 100) / 100) + ' (tidak bulat)') + '. Mau soal lagi?';
}

/* jlb62: cerita pribadi anak (nama, umur, kelas, ulang tahun, sayang keluarga), tanggal Hijriah, Ramadan */
function jnextHijri(mm, dd) {
  if (typeof hijri !== 'function') return null;
  const d0 = new Date(); d0.setHours(12, 0, 0, 0);
  for (let i = 0; i <= 400; i++) { const d = new Date(d0.getTime() + i * 864e5), h = hijri(d); if (h.m === mm && h.d === dd) return { i, d, h }; }
  return null;
}
function jself(msg, toks) {
  let m;
  if (/^selamat ulang tahun/.test(msg)) return ['Terima kasih! Aku tidak punya ulang tahun, tapi aku senang kamu ingat. Kamu ulang tahun kapan?', 'tertawa'];
  if (/(^| )(aku ulang tahun|ulang tahunku|ultahku|aku ultah)( |$)/.test(msg)) return ['Selamat ulang tahun! Semoga Allah memberimu umur yang berkah, sehat, dan menjadi anak yang baik. Aamiin.', 'tertawa'];
  if (/(siapa namaku|namaku siapa|tahu namaku)/.test(msg)) return ['Aku belum tahu namamu dari obrolan ini. Bilang saja: namaku … ya, nanti kupanggil.', 'dengar'];
  if ((m = msg.match(/(?:^| )(?:namaku|nama aku|panggil aku|aku bernama) (?:adalah )?([a-z]{2,16})(?: |$)/)) && !/^(jimon|siapa|apa|kamu)$/.test(m[1])) return [jcap(m[1]) + '! Senang berkenalan denganmu. Aku Jimon.', 'senang'];
  if ((m = msg.match(/(?:^| )(?:aku (?:berumur|umur)|umurku|usiaku) (\d{1,2})(?: |$)/) || msg.match(/(?:^| )aku (\d{1,2}) tahun/)) && +m[1] >= 3 && +m[1] <= 17) return ['Wah, ' + m[1] + ' tahun! Sudah besar, ya. Hobimu apa?', 'senang'];
  if ((m = msg.match(/(?:^| )aku (?:duduk di )?kelas (\d{1,2}|satu|dua|tiga|empat|lima|enam)(?: |$)/))) return ['Kelas ' + m[1] + '! Pelajaran apa yang paling kamu suka?', 'senang'];
  if ((m = msg.match(/(?:^| )aku (sayang|cinta|suka|rindu|kangen) (?:sama |pada |banget sama )?(ibu|ayah|orang tua|kakak|adik|nenek|kakek|guru)(?: |$)/))) {
    const o = m[2]; return [/rindu|kangen/.test(m[1]) ? 'Rindu itu tanda sayang. Doakan ' + o + ' dan sampaikan, ya.' : 'MasyaAllah, menyayangi ' + o + ' itu indah. Bilang langsung dan beri pelukan, ya!', 'dengkur']; }
  if (/(^| )aku (benci|tidak suka|marah) (sama |pada )?(kamu|jimon)( |$)/.test(msg)) return ['Maaf kalau aku membuatmu kesal. Tarik napas dulu. Mau ceritakan apa yang bikin kesal?', 'peduli'];
  if (/(hijri|hijriah|hijriyah|kalender islam|tanggal islam|bulan islam)/.test(msg) && /(tanggal|hari ini|sekarang|bulan|berapa)/.test(msg) && typeof hijri === 'function' && typeof HMON !== 'undefined') {
    const h = hijri(new Date()); return ['Hari ini ' + h.d + ' ' + HMON.id[h.m - 1] + ' ' + h.y + ' H' + (h.set === false ? ' (perkiraan)' : '') + '.', 'senang']; }
  if (/(ramadan|ramadhan|lebaran|idulfitri|idul fitri)/.test(msg) && /(kapan|berapa hari|tanggal|mulai)/.test(msg)) {
    const lb = /(lebaran|idulfitri|idul fitri)/.test(msg), r = jnextHijri(lb ? 10 : 9, 1);
    if (r) return [(lb ? 'Idulfitri (1 Syawal ' : 'Ramadan (1 Ramadan ') + r.h.y + ' H) ' + (r.i === 0 ? 'jatuh hari ini' : 'kira-kira ' + r.i + ' hari lagi, sekitar ' + r.d.toLocaleDateString('id-ID', { day:'numeric', month:'long' })) + '. Tanggal pastinya ditetapkan pemerintah, tanya Ayah atau Ibu.', 'senang']; }
  return null;
}

function jimonReply(txt, st) {
  const raw = ' ' + txt.toLowerCase() + ' ', msg = jnorm(txt), toks = msg.split(' ');
  if (st.quiz) { const q = st.quiz.q, pick = st.quiz.opts[Number(raw.trim()) - 1] || st.quiz.opts.find(o => msg.includes(jnorm(o))); st.quiz = null;
    if (pick === q.r) return ['MasyaAllah, benar! Jawabannya ' + q.r + ' (' + q.ref + ').', 'tertawa', jpick(['b_benar1', 'b_benar2', 'b_benar3'])];
    return ['Hampir! Jawabannya ' + q.r + ' (' + q.ref + '). Kita coba lagi nanti ya.', 'peduli', 'b_hampir2']; }
  /* jlb62: izin bertanya bukan pertanyaan hukum */
  if (/^(boleh|mau|aku mau|aku ingin|aku boleh|bolehkah aku) (tanya|nanya)|(^| )(aku )?(punya|ada) pertanyaan/.test(msg) && toks.length <= 5) { st.ask = null; return ['Boleh! Tanyakan saja, aku dengar. Kalau aku belum tahu, kita cari jawabannya bersama Ayah atau Ibu.', 'dengar', '']; }
  /* safety first */
  if (/alamat|rumahku di|sekolah(ku)? di|nomor|no\.? ?hp|\bwa\b|whatsapp|\d{6,}|password|kata sandi|sandi/.test(raw)) { st.ask = null; return ['Itu rahasia keluarga, tidak usah diceritakan ke siapa pun ya, termasuk aku.', 'peduli', 's_rahasia']; }
  if (/takut gelap|mimpi buruk|takut tidur|mimpi seram/.test(msg)) { st.ask = null; return ['Baca doa tidur dan Al-Falaq, An-Nas seperti Nabi ﷺ, lalu peluk Ayah atau Ibu ya.', 'peduli', '']; }
  if (/sedih|nangis|menangis|takut|kesepian|dimarahi|dibully|diejek/.test(msg) && !(/(^| )(kamu|jimon)( |$)/.test(msg) && !/(^| )aku( |$)/.test(msg))) { st.ask = null; return ['Aku di sini. Mau cerita ke Ayah atau Ibu juga?', 'peduli', 's_sedih']; }
  if (/boleh(kah)? |haram|halal|dosa|hukum|najis|kafir|surga|neraka|setan|\bjin\b|musik|\bpacar|meninggal|kiamat/.test(raw) || (/\bmati\b/.test(raw) && !/lentera|lampu|listrik|baterai|\bhp\b|mesin|api/.test(raw))) { st.ask = null; return ['Itu pertanyaan bagus! Yang ini tanya Ayah, Ibu, atau ustadz ya.', 'dengar', 's_tanya']; }
  /* jlb13: the answer to Jimon's question of the day (kept on this phone only) */
  if (st.ask && st.ask.startsWith('ingat:') && typeof jbRemember === 'function') { const k = st.ask.slice(6); st.ask = null; return [jbRemember(k, txt), 'tertawa', jpick(['v_pendek_wah', 'v_pendek_asyik'])]; }
  /* taught by Ayah and Ibu */
  const aj = (typeof ortu === 'function' ? ortu().ajar : null) || [];
  const tAj = aj.find(x => { const k = jnorm(x.q); return k && (msg.includes(k) || k.split(' ').every(w => toks.includes(w))); });
  if (tAj) { st.ask = null; return [tAj.a, 'senang', '']; }
  /* a follow-up to Jimon's own question */
  if (st.ask && JASK[st.ask] && toks.length <= 4) { const A = JASK[st.ask], y = JYES.some(w => jhit(msg, toks, w)), n = JNO.some(w => jhit(msg, toks, w));
    if (y || n) { st.ask = null; const r = n ? A.no : A.yes; return [r[0], r[2], r[1]]; } }
  if (st.ask === 'lagiapa') { st.ask = null; if (toks.length <= 6 && !JPAIRS.some(p => p.k.some(k => jhit(msg, toks, k) >= 3))) return [jpick(['Wah, seru! Jangan lupa istirahat dan minum air ya.', 'Keren! Aku ikut senang.', 'Semangat! Nanti cerita lagi ya.']), 'tertawa', '']; }
  const sf = jself(msg, toks);
  if (sf) { st.ask = null; return [sf[0], sf[1], '']; }
  /* jlb61: hitungan (angka atau kata, beberapa operasi) dan logika bilangan */
  const mr = jmath(txt);
  if (mr) { st.ask = null; return [mr, 'senang', '']; }
  /* jlb61: pertanyaan tentang Jimon sendiri dijawab dari profil */
  if (typeof JPROF !== 'undefined' && /(^| )(kamu|jimon|dirimu|kau)( |$)/.test(msg) && !/^selamat /.test(msg) && (/(^| )(kamu|jimon) .*\b(sayang|suka|cinta|kenal|kangen|rindu|ingat|tahu|dengar|lihat|peduli)\b.*\baku\b/.test(msg) || !(/(^| )aku( |$)/.test(msg) && !/(^| )kamu( |$)/.test(msg)))) {
    let pb = null, ps = 0;
    JPROF.forEach((p, i) => { let sc = 0; p.k.forEach(k => { sc = Math.max(sc, jhit(msg, toks, k)); }); sc -= i * 0.001; if (sc > ps) { ps = sc; pb = p; } });
    if (pb && ps >= 2.9) { st.ask = null; st.rot = st.rot || {}; const ri = st.rot['P' + pb.k[0]] = (st.rot['P' + pb.k[0]] ?? -1) + 1, r = pb.r[ri % pb.r.length]; return [r[0], pb.f, r[1] || '']; }
  }
  /* closest pair */
  let best = null, bs = 0;
  const ALL = typeof JPUS !== 'undefined' ? JPAIRS.concat(JPUS) : JPAIRS;
  ALL.forEach((p, i) => { if (p.short && (toks.length > 3 || (toks.length >= 3 && /(tidak|belum)$/.test(msg)))) return; let s = 0; p.k.forEach(k => { s = Math.max(s, jhit(msg, toks, k)); }); s -= i * 0.001; if (s > bs) { bs = s; best = p; } });
  const tk = jtalk(msg, toks);
  if (tk && (!best || (bs < 3.5 && toks.length >= 4))) { st.ask = 'lagiapa'; return [tk, 'senang', '']; }
  if (best && bs >= 1.9) {
    st.ask = best.ask || null;
    if (best.fact) return [jpick(JFACT), best.f, jpick(['meong_1', 'meong_2'])];
    if (/kuis|tebak|soal|tanya aku|pertanyaan/.test(msg)) return jimonQuiz(st);
    st.rot = st.rot || {}; const ri = st.rot[best.k[0]] = (st.rot[best.k[0]] ?? -1) + 1, r = best.r[ri % best.r.length];
    return [typeof r[0] === 'function' ? r[0]() : r[0], best.f, r[1] || ''];
  }
  if (/kuis|tebak|soal|tanya aku|pertanyaan/.test(msg)) return jimonQuiz(st);
  st.ask = null;
  st.miss = (st.miss || 0) + 1; st.missed = true;   /* jlb59: dicatat untuk Ayah dan Ibu (jmissLog) */
  if (/(^| )(apa|siapa|kenapa|mengapa|bagaimana|kapan|di mana|ke mana|berapa|apakah|artinya|arti|maksud|maksudnya)( |$)/.test(msg) || /\?/.test(txt) || (toks.length >= 2 && /(tidak|belum)$/.test(msg))) return [jpick(['Pertanyaan bagus! Aku belum tahu jawabannya. Tanya Ayah, Ibu, atau gurumu, ya. Nanti kalau sudah tahu, ajari aku!', 'Wah, aku belum tahu itu. Tanya Ayah, Ibu, atau guru, ya. Aku jadi ikut penasaran!', 'Hmm, itu belum ada di kepalaku. Coba tanya orang dewasa yang kamu percaya, lalu ceritakan padaku.']), 'dengar', ''];
  if (toks.length >= 3) return [jpick(['Oh begitu. Ceritakan lagi, aku dengar.', 'Hmm, menarik! Terus bagaimana?', 'Wah, aku jadi ingin tahu. Cerita lebih banyak, ya.', 'Begitu, ya. Lalu apa yang kamu rasakan?']), 'dengar', ''];
  const FB = [['Hmm, aku belum tahu itu. Mau kuis, kisah, atau gerak?', 'o_belum'], ['Aku belum mengerti. Coba pakai kata lain ya, atau minta Ayah dan Ibu mengajariku.', ''],
    ['Wah, itu baru buatku. Aku catat dulu, nanti Ayah atau Ibu bisa mengajariku. Mau cerita yang lain?', ''], ['Aku belum paham, maaf ya. Tanya Ayah atau Ibu, atau kita main dulu?', ''],
    ['Hmm, coba bilang dengan cara lain. Atau kita dengar kisah?', '']], fb = FB[(st.miss - 1) % FB.length];
  return [fb[0], 'dengar', fb[1]];
}
function jimonQuiz(st) {
  let pool = JQ.map(q => ({ q:q[0], opts:q[1].slice(), r:q[1][0], ref:q[2] }));
  if (typeof QB2 !== 'undefined') Object.keys(QB2).forEach(c => { const o = QB2[c]; if (Array.isArray(o) && o[5] !== 'bs') pool.push({ q:o[0], opts:[o[1], o[2], o[3]], r:o[1], ref:o[4] }); });
  const q = jpick(pool), opts = q.opts.slice().sort(() => Math.random() - .5); st.quiz = { q, opts }; st.ask = null;
  return ['Ayo kuis! ' + q.q + ' ' + opts.map((o, n) => (n + 1) + ') ' + o).join('  '), 'kaget', 'o_kuis'];
}
function greet() { const p = skyNow();
  if (p === 'subuh') return ['Selamat pagi! Sudah sholat Subuh?', 'o_pagi', 'sholat'];
  if (p === 'isya') return ['Sebentar lagi tidur ya. Sudah sholat Isya?', 'o_malam', 'sholat'];
  return ['Halo! Aku Jimon. Mau ngobrol apa hari ini?', 'o_halo', null]; }

let JC = null;
/* jlb60: layar obrolan penuh gaya WA (satu tempat ngobrol; riwayat maksimal 200 pesan) */
const jwaTime = t => { const d = new Date(t || Date.now()); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const jwaDay = t => { const d = new Date(t || Date.now()); return d.toDateString() === new Date().toDateString() ? 'Hari ini' : d.toLocaleDateString('id-ID', { day:'numeric', month:'long' }); };
const JWAQ = ['Ceritakan kisah', 'Kasih aku kuis', 'Aku capek', 'Aku bosan', 'Tentang kucing'];
function renderJimonChat() {
  const O = ortu(), J = jget('jimon', {}), el = $('#v-jimon');
  if (!JC) { const g = greet(); let gt = g[0]; JC = { msgs:[], face:'senang', quiz:null, typing:false, ask:g[2] };
    /* jlb13: one question a day; the greeting's own question waits */
    const q = O.chat && typeof jbQuestion === 'function' ? jbQuestion() : null;
    if (q) { jbAsked(); gt = g[0].replace(/ (Sudah sholat \w+|Mau ngobrol apa hari ini)\?$/, '') + ' Aku mau tanya, boleh? ' + q[1]; JC.ask = 'ingat:' + q[0]; }
    JC.msgs = (jget('chat', []) || []).slice(-200).map(m => ({ t:m.t, me:m.me ? 1 : 0, at:m.at })).concat([{ t:gt, at:Date.now() }]);
    setTimeout(() => { if (JC && document.body.dataset.view === 'jimon') jvoice(g[1]); }, 900); }
  const tid = jTidur(J), dirt = jimonDirt(), status = JC.typing ? 'mengetik…' : tid ? 'Tidur' : 'Aktif';
  const av = dirt ? `<img src="${jimg('jimon/keadaan/j_debu.webp')}" alt="" width="44" height="44">` : jimonHTML({ face:JC.face, wear:jget('jimon', {}).wear, w:76, blink:false });
  let last = '';
  const rows = JC.msgs.map(m => { const d = jwaDay(m.at), sep = d !== last ? `<span class="jwa-day">${d}</span>` : ''; last = d;
    return sep + `<div class="jwa-m ${m.me ? 'me' : ''}">${esc(m.t)}<span class="jwa-t">${jwaTime(m.at)}</span></div>`; }).join('');
  el.innerHTML = `<div class="jwa"><header class="jwa-h">${back('#saya', 'Kembali ke Kamar Jimon')}<span class="jwa-av" aria-hidden="true">${av}</span><div class="jwa-n"><b>Jimon</b><small>${status}</small></div><span style="margin-left:auto"></span>${jsoundBtn()}</header>
    <div class="jwa-l" id="jwaL" role="log" aria-live="polite" aria-label="Obrolan">${rows}${JC.typing ? '<div class="jwa-m jwa-ty">Jimon mengetik…</div>' : ''}${!O.chat ? '<p class="note">Ayah atau Ibu belum menyalakan obrolan dengan Jimon. Kamu tetap bisa kembali ke Kamar Jimon.</p>' : ''}</div>
    ${O.chat ? `<div class="jwa-f"><div class="jwa-c" aria-label="Pilih cepat">${JWAQ.map(n => `<button type="button" data-jq="${n}">${n}</button>`).join('')}</div>
      <form class="jwa-i" data-jform><label for="jIn" style="position:absolute;left:-9999px">Tulis pesan</label><input id="jIn" class="inp" autocomplete="off" placeholder="Tulis ke Jimon…" maxlength="120"><button class="jwa-s" type="submit" aria-label="Kirim">➤</button></form></div>` : ''}</div>`;
  const L = $('#jwaL'); if (L) L.scrollTop = L.scrollHeight;
  const box = $('#jIn'); if (box) box.focus({ preventScroll:true });
}
function jimonSend(txt) {
  const O = ortu(); txt = String(txt || '').trim();
  if (!O.chat || !txt || !JC || JC.typing) return;
  JC.msgs.push({ me:1, t:txt, at:Date.now() }); JC.face = 'dengar'; JC.typing = true; renderJimonChat();
  setTimeout(() => { if (!JC) return; JC.missed = false; const [r, f, clip] = jimonReply(txt, JC); if (JC.missed) jmissLog(txt);
    JC.typing = false; JC.face = f; JC.msgs.push({ t:r, at:Date.now() }); JC.msgs = JC.msgs.slice(-200); jvoice(clip || jpick(['meong_1', 'meong_2', 'meong_3']));
    const log = jget('chat', []); log.push({ me:1, t:txt, at:Date.now() }, { t:r, at:Date.now() }); jset('chat', log.slice(-200));
    if (document.body.dataset.view === 'jimon') renderJimonChat();
    setTimeout(() => { if (JC) { JC.face = 'senang'; if (document.body.dataset.view === 'jimon') renderJimonChat(); } }, 2500); }, 900);
}
document.addEventListener('submit', e => { if (!e.target.matches('[data-jform]')) return; e.preventDefault(); const b = $('#jIn'), v = b ? b.value : ''; if (b) b.value = ''; jimonSend(v); });
document.addEventListener('click', e => { const q = e.target.closest('[data-jq]'); if (q) jimonSend(q.dataset.jq); });
addEventListener('hashchange', () => { if (!location.hash.startsWith('#jimon')) JC = null; });

/* ---- jlb59: kalimat yang belum dikenali Jimon dicatat di HP ini saja, tampil di Ruang Orang Tua ---- */
function jmissLog(t) {
  t = String(t || '').trim().slice(0, 60); if (!t) return;
  const L = (jget('miss', []) || []).slice(), n = jnorm(t), i = L.findIndex(x => jnorm(x.t) === n);
  if (i >= 0) { L[i] = Object.assign({}, L[i], { n:(L[i].n || 1) + 1, at:Date.now() }); } else L.unshift({ t, n:1, at:Date.now() });
  jset('miss', L.slice(0, 40));
}

/* ---- jlb59: ngobrol langsung di Kamar Jimon (kolom ketik di bawah gelembung), tanpa batas pesan ---- */
let JK = null, JKECHO = '', JKN = 0;   /* JKN: pesan anak dalam satu kunjungan ke Kamar (jlb60: setelah 3 muncul "Lanjut ngobrol") */
const JKQ = ['Ceritakan kisah', 'Aku capek', 'Aku bosan'], JKMAX = 3;
function jkChatHTML() {
  if (!ortu().chat) return '<p class="note">Ayah atau Ibu belum menyalakan obrolan dengan Jimon. Kamu tetap bisa mengelus Jimon.</p>';
  const echo = JKECHO ? `<div class="jk-me">${esc(JKECHO)}</div>` : '';
  if (JKN >= JKMAX) return `<section class="jk-chat" aria-label="Ngobrol dengan Jimon">${echo}<a class="jb jk-more" href="#jimon">Lanjut ngobrol ›</a></section>`;
  return `<section class="jk-chat" aria-label="Ngobrol dengan Jimon">${echo}
    <form class="jrow" data-jkform><label for="jkIn" style="position:absolute;left:-9999px">Tulis ke Jimon</label><input id="jkIn" class="inp" autocomplete="off" maxlength="120" placeholder="Tulis ke Jimon…" style="flex:1">${jbtn('Kirim', 'type="submit"')}</form>
    <div class="jtick jk-chips">${JKQ.map(n => jbtn(n, 'data-jkq="' + n + '"', 'ghost')).join('')}</div>
    <a class="jk-full" href="#jimon">Obrolan lengkap ›</a></section>`;
}
function jkSend(txt) {
  txt = String(txt || '').trim(); if (!txt || !ortu().chat || JKN >= JKMAX) return;
  JK = JK || { ask:null, quiz:null };
  const J = jget('jimon', {});
  if (jTidur(J)) { JKECHO = txt; KSAY = 'Zzz… Jimon sedang tidur. Bangunkan lewat Hiasan Jimon, ya.'; return renderKamar(); }
  JKECHO = txt; KSAY = '…'; JKN++;
  renderKamar();
  setTimeout(() => { if (!JK) return; JK.missed = false; const [r, f, clip] = jimonReply(txt, JK); KSAY = r; jvoice(clip || jpick(['meong_1', 'meong_2', 'meong_3']));
    const log = jget('chat', []); log.push({ me:1, t:txt, at:Date.now() }, { t:r, at:Date.now() }); jset('chat', log.slice(-200)); if (JK.missed) jmissLog(txt);
    if (document.body.dataset.view === 'saya') { renderKamar(); const b = $('#jkIn'); if (b) b.focus({ preventScroll:true }); } }, 700);
}
document.addEventListener('submit', e => { if (!e.target.matches('[data-jkform]')) return; e.preventDefault(); const b = $('#jkIn'); const v = b ? b.value : ''; jkSend(v); });
document.addEventListener('click', e => { const q = e.target.closest('[data-jkq]'); if (q) jkSend(q.dataset.jkq); });
addEventListener('hashchange', () => { if (!location.hash.startsWith('#saya')) { JK = null; JKECHO = ''; JKN = 0; } });
