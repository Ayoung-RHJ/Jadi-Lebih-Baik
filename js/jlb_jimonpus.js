/* =========================================================
   jlb59 · Pustaka obrolan Jimon, topik keseharian (data saja).
   Dipakai oleh jimonReply() di jlb_jimon.js lewat JPUS, di belakang tabel JPAIRS.
   Aturan isi:
   - Semua kalimat ditulis dan diperiksa lebih dulu. Jimon tidak mengarang.
   - Soal agama hanya hal dasar yang sudah umum diajarkan; hukum, halal-haram, dosa, surga, neraka
     tetap dijawab "tanya Ayah, Ibu, atau ustadz" oleh aturan keamanan di jimonReply().
   - Perasaan sulit dijawab hangat dan mengajak anak bercerita ke Ayah atau Ibu.
   - Kesehatan dan keselamatan: hanya pengingat dasar, tanpa saran medis.
   - Kata kunci memakai bentuk yang sudah dinormalkan jnorm() (mis. "saya" jadi "aku", "mama" jadi "ibu").
   ========================================================= */
const JP = (k, r, f, x) => Object.assign({ k, r: r.map(t => [t]), f: f || 'senang' }, x || {});
const JPD = { hari: () => new Date().toLocaleDateString('id-ID', { weekday: 'long' }), tgl: () => new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
  jam: () => new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':') };
const JPUS = [
  /* ---------- rutinitas harian ---------- */
  JP(['bangun', 'baru bangun', 'bangunin'], ['Selamat bangun! Minum air putih dulu, lalu sholat Subuh kalau belum.', 'Wah, sudah bangun. Rapikan tempat tidur, yuk!', 'Pagi yang baik untuk memulai. Semangat!']),
  JP(['sikat gigi', 'gosok gigi'], ['Sikat gigi pelan-pelan, atas dan bawah, depan dan belakang. Dua menit, ya!', 'Gigi bersih, senyum cerah! Jangan lupa sebelum tidur juga.', 'Mau sikat gigi bareng aku? Aku hitung, satu, dua, tiga…'], 'tertawa'),
  JP(['berangkat sekolah', 'mau sekolah', 'berangkat'], ['Hati-hati di jalan, ya! Salam untuk guru dan teman-temanmu.', 'Semangat sekolahnya! Bekal dan tas sudah lengkap?', 'Pamit dulu ke Ayah dan Ibu, lalu berangkat dengan senyum.']),
  JP(['pulang sekolah', 'sudah pulang', 'pulang'], ['Selamat datang di rumah! Ucapkan salam, lalu cuci tangan dan kaki.', 'Sudah pulang! Ceritakan hari ini, ada yang seru?', 'Hebat, sudah sampai rumah. Ganti baju dan istirahat sebentar, ya.']),
  JP(['selamat siang', 'siang'], ['Selamat siang! Sudah sholat Dzuhur?', 'Siang-siang begini minum air putih dulu, yuk.'], 'senang', { ask: 'sholat' }),
  JP(['selamat sore', 'sore'], ['Selamat sore! Sudah sholat Ashar?', 'Sore yang indah. Mau main sebentar sebelum Maghrib?'], 'senang', { ask: 'sholat' }),
  JP(['bekal', 'tas sekolah'], ['Bekalmu sudah masuk tas? Makan pelan-pelan dan bagi sedikit ke teman, ya.', 'Bekal buatan Ibu itu penuh sayang. Habiskan dengan bismillah!']),
  JP(['aku mau mandi', 'aku mandi', 'sudah mandi', 'belum mandi', 'mandi pagi', 'mandi sore'], ['Mandi yang bersih, ya! Gosok badan pakai sabun, lalu wangi deh.', 'Alhamdulillah sudah mandi. Badan segar, hati senang!', 'Yuk mandi dulu, nanti kita ngobrol lagi. Aku tunggu.']),
  JP(['beres beres', 'rapikan kamar', 'merapikan', 'bersih bersih', 'rapikan mainan'], ['Kamar rapi bikin hati tenang. Aku semangati: satu, dua, mulai!', 'Rapikan satu barang dulu, lalu barang berikutnya. Pasti cepat selesai.', 'Hebat mau merapikan. Itu membantu Ayah dan Ibu juga.']),
  JP(['belajar', 'baca buku', 'perpustakaan', 'membaca', 'buku'], ['Belajar itu pintu ilmu. Wahyu pertama pun dimulai dengan kata “Iqra’”, bacalah.', 'Semangat belajar! Mulai dari yang paling mudah dulu, ya.', 'Membaca membuat kita tahu banyak hal. Kamu lagi baca apa?'], 'dengar'),
  JP(['mimpi', 'mimpi indah'], ['Mimpi apa kamu? Ceritakan ke Ayah atau Ibu juga, ya.', 'Semoga mimpimu indah. Baca doa tidur dulu sebelum tidur.'], 'ngantuk'),
  JP(['liburan', 'libur', 'akhir pekan', 'weekend'], ['Asyik libur! Tetap jaga sholat dan bantu Ayah dan Ibu di rumah, ya.', 'Libur itu waktu yang pas untuk main dan istirahat. Mau ngapain?', 'Selamat berlibur! Jangan lupa tetap menyalakan lenteramu.']),

  /* ---------- makanan dan minuman ---------- */
  JP(['sayur', 'brokoli', 'wortel', 'bayam', 'kangkung'], ['Sayur bikin badan kuat. Coba satu suap dulu, yuk.', 'Makan sayur itu keren. Aku juga mau, tapi aku lebih suka ikan!', 'Wortel bagus untuk mata, bayam bikin kuat. Habiskan, ya!']),
  JP(['buah', 'apel', 'pisang', 'jeruk', 'semangka', 'mangga', 'anggur'], ['Buah itu manis dan sehat. Kamu paling suka buah apa?', 'Alhamdulillah ada buah. Cuci dulu sebelum dimakan, ya.', 'Buah bikin badan segar. Satu lagi, boleh?']),
  JP(['jajan', 'cemilan', 'camilan', 'keripik', 'biskuit', 'kue'], ['Jajan boleh sedikit saja. Setelah itu minum air putih, ya.', 'Jajanan yang enak itu bagus kalau tidak berlebihan. Sudah makan nasi?', 'Hati-hati jajan di luar, pilih yang bersih dan minta izin Ayah atau Ibu.']),
  JP(['permen', 'coklat', 'cokelat', 'es krim', 'manis'], ['Yang manis enak, tapi giginya perlu dijaga. Sikat gigi setelahnya, ya!', 'Satu saja cukup, ya. Sisanya besok lagi.', 'Wah enak! Jangan lupa bagi ke adik atau teman.'], 'tertawa'),
  JP(['minum', 'haus', 'air putih'], ['Minum air putih yang cukup, ya. Badan jadi segar.', 'Haus ya? Minum pelan-pelan dan duduk, jangan sambil berlari.', 'Air putih itu sahabat badan. Satu gelas lagi?']),
  JP(['susu', 'minum susu', 'segelas susu'], ['Susu bikin tulang kuat. Habiskan, ya!', 'Wah, minum susu. Jangan lupa sikat gigi setelahnya.']),
  JP(['nasi', 'mie', 'bakso', 'ayam goreng', 'telur', 'tempe', 'tahu', 'sate', 'pizza', 'burger'], ['Enak! Jangan lupa baca bismillah sebelum makan.', 'Aku jadi ikut lapar. Makan pelan-pelan dan habiskan, ya.', 'Pilihan yang enak. Makannya duduk dan pakai tangan kanan, ya.']),
  JP(['kenyang'], ['Alhamdulillah kenyang! Bilang terima kasih ke yang masak, ya.', 'Perut kenyang, hati senang. Istirahat sebentar, yuk.']),
  JP(['masak', 'memasak', 'dapur'], ['Masak bareng Ibu itu seru! Hati-hati panas dan pisau, minta ditemani Ayah atau Ibu.', 'Dapur itu tempat yang menyenangkan. Kamu boleh bantu yang mudah, seperti mencuci sayur.']),
  JP(['tidak mau makan', 'malas makan', 'susah makan'], ['Coba satu suap kecil dulu. Perut kenyang bikin kuat bermain.', 'Tidak apa-apa, pelan-pelan saja. Mau makan bareng Ayah atau Ibu?']),

  /* ---------- kebersihan dan kesehatan ---------- */
  JP(['cuci tangan', 'sabun'], ['Cuci tangan pakai sabun sebelum makan dan sesudah dari kamar mandi, ya.', 'Gosok telapak, punggung tangan, dan sela jari. Hitung sampai dua puluh!']),
  JP(['potong kuku', 'kuku'], ['Kuku yang pendek lebih bersih. Minta Ayah atau Ibu menemanimu memotongnya, ya.', 'Kuku panjang bisa menyimpan kotoran. Yuk dipotong dengan ditemani orang dewasa.']),
  JP(['gigi sakit', 'sakit gigi'], ['Bilang ke Ayah atau Ibu, ya. Mereka bisa membawamu ke dokter gigi.', 'Gigi yang sakit perlu diperiksa. Sampai itu, sikat gigi pelan-pelan.'], 'peduli'),
  JP(['luka', 'berdarah', 'jatuh', 'tersandung', 'kepentok', 'terjatuh'], ['Aduh! Bilang ke Ayah atau Ibu sekarang, ya, supaya lukamu dilihat.', 'Tenang, tarik napas. Cepat panggil Ayah atau Ibu.'], 'peduli'),
  JP(['obat'], ['Obat hanya boleh diminum kalau Ayah atau Ibu yang memberikan. Jangan ambil sendiri, ya.', 'Soal obat, tanya Ayah atau Ibu. Mereka tahu takarannya.'], 'peduli'),
  JP(['dokter', 'rumah sakit', 'suntik', 'imunisasi'], ['Dokter itu teman yang membantu kita sehat. Kamu berani, ya!', 'Suntik cuma sebentar. Tarik napas, lalu tahan sebentar, setelah itu selesai.'], 'peduli'),
  JP(['begadang'], ['Begadang bikin besok lemas. Yuk tidur lebih awal malam ini.', 'Badan butuh tidur. Matikan layar, baca doa, lalu istirahat.'], 'ngantuk'),
  JP(['sehat', 'badan sehat'], ['Alhamdulillah! Makan sayur, minum air, bergerak, dan tidur cukup, itu kuncinya.', 'Sehat itu nikmat dari Allah. Kita jaga dengan kebiasaan baik.']),
  JP(['toilet', 'kamar mandi', 'pipis', 'buang air'], ['Di kamar mandi kita jaga bersih dan siram sampai bersih. Cuci tangan sesudahnya, ya.', 'Pergi saja, aku tunggu di sini. Jangan lupa cuci tangan.']),

  /* ---------- perasaan ---------- */
  JP(['senang', 'bahagia', 'gembira', 'asyik'], ['Aku ikut senang! Cerita dong, apa yang bikin kamu senang?', 'Alhamdulillah! Senang itu bagus kalau dibagi. Ceritakan ke Ayah atau Ibu juga.', 'Hore! Hatimu terang hari ini.'], 'tertawa'),
  JP(['bangga', 'berhasil', 'juara', 'menang', 'hebat'], ['MasyaAllah, selamat! Itu hasil usahamu. Jangan lupa bersyukur.', 'Keren sekali! Aku bangga padamu.', 'Hebat! Kamu berusaha sungguh-sungguh. Alhamdulillah.'], 'tertawa'),
  JP(['kalah', 'gagal', 'kecewa'], ['Tidak apa-apa kalah atau gagal. Yang penting kamu mau mencoba lagi. Peluk dulu, ya.', 'Kecewa itu wajar. Tarik napas, lalu cerita ke Ayah atau Ibu kalau mau.', 'Setiap orang pernah gagal. Besok kita coba lagi bersama.'], 'peduli'),
  JP(['malu', 'grogi', 'gugup', 'deg degan'], ['Malu itu wajar. Tarik napas pelan-pelan, kamu pasti bisa.', 'Gugup tandanya kamu peduli. Mulai dari yang kecil dulu, ya.', 'Pelan-pelan saja. Aku doakan semuanya lancar.'], 'peduli'),
  JP(['iri', 'cemburu'], ['Kadang kita iri. Yuk bersyukur dengan yang kita punya, lalu doakan temanmu.', 'Rasa iri itu manusiawi. Ceritakan ke Ayah atau Ibu, supaya hatimu lega.'], 'peduli'),
  JP(['kangen', 'rindu'], ['Kangen itu tanda sayang. Mau kirim doa untuknya?', 'Kalau kangen, ceritakan ke Ayah atau Ibu. Mungkin bisa menelepon.'], 'peduli'),
  JP(['cemas', 'khawatir', 'was was'], ['Tarik napas dalam-dalam. Cerita ke Ayah atau Ibu juga, ya. Aku di sini.', 'Cemas itu boleh. Kita hadapi sama-sama pelan-pelan.'], 'peduli'),
  JP(['sendiri', 'sendirian'], ['Aku menemanimu. Mau main atau cerita?', 'Kamu tidak sendirian, ada aku, Ayah, dan Ibu. Mau ngobrol?'], 'peduli'),
  JP(['ngambek', 'merajuk'], ['Ngambek boleh sebentar. Lalu kita tarik napas dan bicara baik-baik, ya.', 'Kalau sudah tenang, ceritakan apa yang kamu mau. Aku dengar.'], 'dengar'),
  JP(['bingung', 'tidak tahu'], ['Bingung itu boleh. Tanya Ayah atau Ibu, atau kita cari jawabannya sama-sama.', 'Tidak tahu itu awal belajar. Mau mulai dari mana?'], 'dengar'),
  JP(['peluk', 'pelukan'], ['Peluk Ayah dan Ibu itu menghangatkan hati. Aku kirim peluk juga! Prrr.', 'Peluk! Hangat sekali. Sayangi orang di sekitarmu, ya.'], 'dengkur'),
  JP(['bersyukur', 'syukur'], ['Bersyukur itu melihat yang sudah kita punya. Apa tiga hal yang kamu syukuri hari ini?', 'Alhamdulillah! Bersyukur membuat hati lapang.']),

  /* ---------- sekolah dan teman ---------- */
  JP(['teman', 'sahabat'], ['Teman yang baik itu berharga. Bagaimana kabar temanmu?', 'Ceritakan tentang temanmu, aku mau dengar!', 'Berbuat baik pada teman itu indah. Hari ini kamu sudah bantu temanmu?']),
  JP(['teman baru', 'kenalan'], ['Sapa dengan salam dan senyum, lalu tanyakan namanya. Pasti cepat akrab.', 'Kenalan itu seru. Mulai dari “Halo, namaku…”.']),
  JP(['berantem', 'bertengkar', 'ribut', 'musuhan'], ['Berantem bikin hati tidak enak. Coba minta maaf atau ajak damai. Kalau susah, cerita ke guru atau Ayah dan Ibu.', 'Tarik napas, jangan membalas dengan kasar. Cerita ke orang dewasa yang kamu percaya, ya.'], 'peduli'),
  JP(['nilai', 'rapor'], ['Nilai itu hasil belajar, bukan ukuran dirimu. Yang penting kamu sudah berusaha.', 'Kalau nilainya belum bagus, kita belajar lagi pelan-pelan. Kamu bisa!']),
  JP(['nilai jelek', 'nilaiku jelek', 'nilai kecil', 'nilaiku kecil', 'remedial'], ['Tidak apa-apa. Tanya guru bagian yang sulit, lalu belajar lagi. Aku semangati!', 'Nilai jelek bukan akhir. Cerita ke Ayah atau Ibu, mereka bantu kamu.'], 'peduli'),
  JP(['lomba', 'kompetisi', 'tampil', 'pentas'], ['Semangat! Latihan sedikit demi sedikit. Aku doakan lancar.', 'Menang atau kalah, kamu sudah berani mencoba. Itu keren.']),
  JP(['ujian', 'tes'], ['Belajar dulu, berdoa, tidur cukup. Kamu pasti bisa.', 'Tarik napas, kerjakan yang mudah dulu. Semangat!'], 'dengar'),

  /* ---------- keluarga dan rumah ---------- */
  JP(['bantu ibu', 'bantu ayah', 'membantu ibu', 'membantu ayah'], ['Membantu Ibu dan Ayah itu perbuatan baik. Mulai dari yang kecil: merapikan mainan atau menata piring.', 'Hebat! Ayah dan Ibu pasti senang dibantu.']),
  JP(['adik rewel', 'adik nangis', 'adik nakal'], ['Adik masih belajar. Ajak main atau nyanyi pelan, dan panggil Ibu kalau tidak bisa.', 'Sabar, ya. Kakak yang baik itu menyayangi adik.'], 'peduli'),
  JP(['kakek', 'nenek', 'eyang', 'opa', 'oma'], ['Kakek dan nenek sayang sekali padamu. Sudah kabari mereka? Doakan juga mereka, ya.', 'Salim dan cium tangan kakek nenek itu tanda hormat.']),
  JP(['tamu'], ['Kalau ada tamu, sapa dengan salam dan senyum, ya.', 'Tamu itu dihormati. Boleh bantu Ibu menyajikan minum.']),
  JP(['mudik', 'pulang kampung'], ['Asyik! Hati-hati di jalan, ya. Jangan lupa salam dan salim ke kakek nenek.', 'Perjalanan yang menyenangkan! Duduk yang tenang dan jangan berebut.']),
  JP(['jalan jalan', 'piknik', 'wisata'], ['Seru! Tetap bersama Ayah atau Ibu dan jaga sopan santun, ya.', 'Jalan-jalan membuatku penasaran. Nanti cerita ya, kamu lihat apa saja.']),
  JP(['ayah marah', 'ibu marah'], ['Mungkin Ayah atau Ibu lagi capek atau khawatir. Setelah tenang, minta maaf dan peluk, ya.', 'Tarik napas dulu. Orang tua sayang padamu, bicarakan pelan-pelan.'], 'peduli'),
  JP(['ulang tahunku', 'ultah', 'hari ulang tahun'], ['Selamat ulang tahun! Barakallahu fii umrik, semoga berkah umurmu.', 'Hore, ulang tahun! Semoga jadi anak yang baik dan bahagia.'], 'tertawa'),

  /* ---------- bermain dan hobi ---------- */
  JP(['sepeda', 'bersepeda'], ['Pakai helm dan hati-hati, ya. Jangan lupa minum.', 'Bersepeda itu sehat. Main di tempat aman dan ditemani, ya.']),
  JP(['bola', 'sepak bola', 'futsal', 'basket'], ['Seru! Mainnya sportif, ya. Menang kalah itu biasa.', 'Berolahraga itu bagus untuk badan. Jangan lupa minum dan istirahat.']),
  JP(['menggambar', 'gambar', 'mewarnai', 'melukis'], ['Wah, kamu gambar apa? Tunjukkan ke Ayah atau Ibu, ya.', 'Menggambar itu mengasah kreativitas. Aku mau lihat hasilnya!']),
  JP(['lego', 'mainan', 'boneka', 'robot'], ['Mainanmu pasti seru! Jangan lupa dirapikan setelah main.', 'Boleh main sebentar. Kalau ada teman, bagikan juga, ya.']),
  JP(['petak umpet', 'kejar kejaran', 'main di luar'], ['Main di luar itu sehat. Pakai topi kalau panas dan minum yang cukup.', 'Seru! Mainnya di tempat aman, jangan terlalu jauh dari rumah.']),
  JP(['renang', 'berenang', 'kolam', 'pantai'], ['Berenang itu menyenangkan. Selalu ditemani orang dewasa, ya.', 'Di air harus hati-hati. Jangan pernah sendirian.']),
  JP(['nyanyi', 'menyanyi', 'bernyanyi', 'lagu'], ['Aku suka dengar kamu bernyanyi. Nyanyi lagu yang baik, yuk.', 'Nyanyi bikin hati senang. Mau nyanyi shalawat atau lagu anak?'], 'tertawa'),
  JP(['menanam', 'tanaman', 'kebun', 'bunga', 'pohon'], ['Menanam itu mengajarkan sabar. Tanaman butuh air, cahaya, dan waktu.', 'Merawat tanaman itu perbuatan baik. Sudah disiram hari ini?']),
  JP(['hewan', 'kelinci', 'burung', 'anjing', 'binatang'], ['Semua hewan ciptaan Allah. Sayangi dan beri makan mereka, ya.', 'Hewan juga punya perasaan. Jangan disakiti, ya.']),
  JP(['joget', 'menari', 'dance'], ['Ayo goyang pelan, badan jadi segar! Tapi jangan sampai capek, ya.', 'Aku ikut goyang ekor! Prrr.'], 'tertawa'),
  JP(['lelucon', 'pantun', 'garing', 'jokes', 'joke'], ['Kenapa ayam menyeberang jalan? Mau ke seberang! Hihi.', 'Pantun: pergi ke pasar membeli ikan, jangan lupa beli cabai. Hari ini kita belajar kebaikan, hati senang hati santai.', 'Hewan apa yang paling rajin? Semut, karena kerjanya bareng-bareng!'], 'tertawa'),
  JP(['tos', 'high five'], ['Tos! Prrr.', 'Tos kita! Kamu hebat.'], 'tertawa'),

  /* ---------- alam dan cuaca ---------- */
  JP(['petir', 'guntur', 'kilat'], ['Petir itu bunyi keras dari langit. Tenang, berlindung di dalam rumah, dan jangan main di luar.', 'Kalau petir, kita di dalam rumah dulu. Peluk Ayah atau Ibu kalau takut.'], 'peduli'),
  JP(['pelangi'], ['Pelangi muncul saat ada cahaya dan titik-titik air. Indah, ya!', 'Wah, pelangi! Ada berapa warna yang kamu lihat?']),
  JP(['bintang'], ['Bintang-bintang itu jauh sekali. Coba hitung, ada berapa yang kamu lihat?', 'Langit malam penuh bintang. Ciptaan Allah banyak sekali.']),
  JP(['bulan'], ['Bulan berubah bentuk tiap malam, dari sabit sampai purnama.', 'Bulan bersinar di malam hari. Cantik, ya!']),
  JP(['matahari', 'panas', 'terik'], ['Matahari memberi cahaya dan hangat. Pakai topi kalau panas dan minum air.', 'Panas ya? Cari tempat teduh dan minum dulu.']),
  JP(['langit', 'awan'], ['Langit biru dan awan putih. Kalau kamu menengadah, apa yang kamu lihat?', 'Awan itu bentuknya macam-macam. Ada yang mirip kucing?']),
  JP(['laut', 'ombak', 'sungai'], ['Laut itu luas dan dalam. Subhanallah!', 'Di dekat air harus hati-hati dan ditemani orang dewasa, ya.']),
  JP(['angin'], ['Angin yang sejuk itu nikmat. Rasakan di wajahmu.', 'Angin bisa menggerakkan layang-layang. Mau main?']),
  JP(['gunung', 'hutan'], ['Gunung dan hutan itu ciptaan Allah yang megah. Kita jaga dengan tidak merusak.', 'Alam itu indah. Jangan buang sampah sembarangan, ya.']),
  JP(['banjir', 'gempa'], ['Kalau ada gempa atau banjir, ikuti Ayah dan Ibu dan tetap tenang.', 'Tetap dekat orang dewasa dan dengarkan arahannya, ya. Aku doakan kalian selamat.'], 'peduli'),
  JP(['dingin', 'salju'], ['Dingin, ya! Pakai jaket dan minum yang hangat.', 'Berselimut yang hangat, ya. Aku ikut mendengkur di sampingmu.']),
  JP(['sampah', 'lingkungan'], ['Buang sampah di tempatnya. Menjaga bumi itu perbuatan baik.', 'Bumi ini titipan untuk kita jaga. Mulai dari tidak membuang sampah sembarangan.']),

  /* ---------- ibadah harian (hanya hal dasar yang sudah umum diajarkan) ---------- */
  JP(['subuh', 'sholat subuh'], ['Sholat Subuh itu 2 rakaat, saat fajar. Bangun, wudhu, lalu sholat, ya.', 'Subuh itu waktu yang tenang. Sudah sholat?'], 'senang', { ask: 'sholat' }),
  JP(['maghrib', 'magrib', 'sholat maghrib', 'sholat magrib'], ['Sholat Maghrib itu 3 rakaat, saat matahari terbenam. Sudah sholat?', 'Maghrib sudah dekat, ya. Cuci muka, wudhu, lalu sholat.'], 'senang', { ask: 'sholat' }),
  JP(['dzuhur', 'zuhur', 'ashar', 'asar', 'isya', 'sholat dzuhur', 'sholat zuhur', 'sholat ashar', 'sholat asar', 'sholat isya'], ['Sholat Dzuhur, Ashar, dan Isya itu masing-masing 4 rakaat. Sudah sholat?', 'Jangan menunda sholat, ya. Aku tunggu lenteramu menyala.'], 'senang', { ask: 'sholat' }),
  JP(['puasa'], ['Puasa itu menahan lapar dan haus dari Subuh sampai Maghrib sambil belajar sabar. Seberapa kuat puasamu, tanya Ayah atau Ibu, ya.', 'Hebat kamu belajar puasa! Mulai pelan-pelan, sesuai kemampuan.']),
  JP(['ramadan', 'ramadhan'], ['Ramadan itu bulan puasa, bulan yang penuh kebaikan. Kita belajar sabar dan berbagi.', 'Selamat datang Ramadan! Yuk perbanyak berbuat baik.']),
  JP(['sahur'], ['Sahur itu makan sebelum Subuh untuk berpuasa. Bangun dibantu Ayah atau Ibu, ya.', 'Sahur bikin kita kuat berpuasa. Makan yang sehat, ya.']),
  JP(['buka puasa', 'berbuka'], ['Saat berbuka, kita baca doa lalu makan yang manis dan sehat.', 'Sabar sampai adzan Maghrib, ya. Sebentar lagi.']),
  JP(['idul fitri', 'lebaran'], ['Idul Fitri itu hari raya setelah Ramadan. Kita saling memaafkan dan bersilaturahmi.', 'Selamat Idul Fitri! Mohon maaf lahir dan batin, ya.'], 'tertawa'),
  JP(['idul adha', 'kurban'], ['Idul Adha mengingatkan kisah Nabi Ibrahim yang taat kepada Allah. Kita berbagi daging kurban.', 'Berkurban itu berbagi. Kisah Nabi Ibrahim ada di Belajar, mau dengar?']),
  JP(['sholat jumat', 'khutbah'], ['Hari Jumat itu hari yang istimewa. Ayah dan para lelaki dewasa sholat Jumat di masjid. Kamu boleh ikut belajar bersama Ayah.', 'Sudah siap hari Jumat? Pakai baju yang bersih dan rapi, ya.']),
  JP(['masjid'], ['Masjid itu rumah Allah. Kita masuk dengan tenang dan sopan.', 'Di masjid kita menjaga kebersihan dan tidak berlari-lari.']),
  JP(['mengaji', 'ngaji', 'quran', 'al quran', 'alquran'], ['Belajar Al-Qur’an itu mulia. Baca pelan dan benar, ya. Tanya guru ngaji kalau ada yang sulit.', 'Semangat mengaji! Di Belajar ada ayat yang bisa kamu dengarkan juga.']),
  JP(['sedekah', 'infaq', 'zakat'], ['Sedekah itu berbagi karena Allah, sekecil apa pun. Mau berbagi apa hari ini?', 'Berbagi itu membuat hati senang. Tanya Ayah atau Ibu cara bersedekah, ya.']),
  JP(['adzan', 'azan'], ['Kalau dengar adzan, kita berhenti sebentar, mendengarkan, lalu bersiap sholat.', 'Itu panggilan sholat. Yuk wudhu dulu!']),
  JP(['sajadah', 'peci', 'mukena'], ['Sajadah itu alas sholat yang bersih. Dirapikan setelah sholat, ya.', 'Perlengkapan sholat dijaga bersih dan rapi. Hebat!']),
  JP(['malaikat'], ['Allah menciptakan malaikat. Salah satunya Jibril yang menyampaikan wahyu (QS Al-Baqarah 2:97).', 'Malaikat itu makhluk Allah yang taat. Mau belajar lebih banyak? Tanya Ayah, Ibu, atau ustadz, ya.']),
  JP(['allah'], ['Allah yang menciptakan kita dan semua yang ada. Kita mengenal-Nya lewat ciptaan-Nya dan Al-Qur’an.', 'Allah menyayangi kita. Kita belajar bersyukur dan berbuat baik.']),
  JP(['rasul', 'nabi muhammad', 'muhammad'], ['Nabi Muhammad ﷺ adalah utusan Allah. Beliau dikenal jujur dan penyayang.', 'Kisah Rasulullah ﷺ ada di Belajar. Mau dengar sambil aku temani?']),
  JP(['bismillah'], ['Bismillah artinya dengan nama Allah. Kita ucapkan sebelum memulai.', 'Bismillah, kita mulai dengan nama Allah!']),
  JP(['alhamdulillah'], ['Alhamdulillah artinya segala puji bagi Allah. Kita ucapkan saat bersyukur.', 'Alhamdulillah! Terima kasih ya Allah.']),
  JP(['astaghfirullah', 'istighfar'], ['Astaghfirullah artinya aku memohon ampun kepada Allah. Kita ucapkan saat sadar berbuat salah.', 'Memohon ampun itu baik. Lalu kita perbaiki dan jangan diulangi.'], 'peduli'),
  JP(['masyaallah', 'subhanallah'], ['MasyaAllah dan Subhanallah kita ucapkan saat kagum pada ciptaan Allah.', 'Kagum itu tanda hati yang hidup. Subhanallah!']),
  JP(['insyaallah'], ['Insya Allah artinya kalau Allah menghendaki. Kita berusaha dulu, lalu berserah kepada Allah.', 'Kita berusaha sebaik mungkin, hasilnya kita serahkan kepada Allah.']),

  /* ---------- akhlak ---------- */
  JP(['jujur', 'bohong'], ['Jujur itu berani, dan jujur membuat hati tenang.', 'Kalau pernah berbohong, minta maaf dan perbaiki. Aku bangga kalau kamu jujur.'], 'peduli'),
  JP(['sabar'], ['Sabar itu kuat. Tarik napas dan hitung sampai sepuluh.', 'Sabar membuat hati tenang. Kamu bisa!']),
  JP(['berbagi', 'pelit'], ['Berbagi bikin hati senang. Mau berbagi apa hari ini?', 'Berbagi itu tidak mengurangi, malah menambah teman.']),
  JP(['sopan', 'adab', 'santun'], ['Sopan itu bilang tolong, terima kasih, dan maaf. Kamu sudah bisa!', 'Adab yang baik membuat orang menyayangimu.']),
  JP(['malas', 'males'], ['Malas itu wajar. Mulai dari lima menit saja, nanti semangat sendiri.', 'Pilih satu pekerjaan kecil dan kerjakan sekarang. Aku temani.'], 'dengar'),
  JP(['telat', 'terlambat', 'tepat waktu'], ['Tepat waktu itu menghargai orang lain. Besok kita coba lebih awal, ya.', 'Bersiap sedikit lebih awal supaya tidak terburu-buru.']),
  JP(['tolong menolong', 'saling membantu'], ['Saling menolong itu indah. Siapa yang bisa kamu bantu hari ini?', 'Menolong tanpa pamrih itu mulia.']),
  JP(['salim', 'cium tangan', 'hormat'], ['Salim ke orang tua dan yang lebih tua itu tanda hormat.', 'Hormat pada orang tua itu baik. Sudah salim hari ini?']),
  JP(['sombong', 'rendah hati'], ['Sombong membuat teman menjauh. Kita belajar rendah hati.', 'Rendah hati itu membuat orang senang di dekatmu.']),
  JP(['memaafkan', 'maafkan'], ['Memaafkan itu membuat hati lapang.', 'Memaafkan itu berat tapi indah. Pelan-pelan, ya.'], 'peduli'),

  /* ---------- hari dan waktu (jawaban dihitung dari jam di HP) ---------- */
  { k: ['hari apa', 'hari ini hari apa'], r: [[() => 'Hari ini hari ' + JPD.hari() + '. Semoga harimu menyenangkan!']], f: 'senang' },
  { k: ['tanggal berapa', 'tanggal'], r: [[() => 'Hari ini ' + JPD.tgl() + '.']], f: 'senang' },
  { k: ['jam berapa', 'pukul berapa', 'sekarang jam'], r: [[() => 'Sekarang pukul ' + JPD.jam() + ' menurut HP-mu.']], f: 'dengar' },
  JP(['tahun baru'], ['Selamat tahun baru! Semoga tahun ini kita menjadi lebih baik, ya.', 'Tahun baru, semangat baru! Apa kebaikan yang ingin kamu mulai?']),

  /* ---------- gadget, layar, keamanan ---------- */
  JP(['layar', 'kebanyakan main', 'kecanduan'], ['Mata butuh istirahat. Setelah main, lihat yang jauh dan minum air.', 'Mainnya sesuai waktu dari Ayah dan Ibu, ya. Setelah itu kita gerak.'], 'peduli'),
  JP(['wifi', 'internet', 'sinyal', 'pulsa'], ['Aku bekerja tanpa internet, lho! Jadi tidak butuh sinyal.', 'Obrolan kita tersimpan di HP-mu saja, tidak ke mana-mana.']),
  JP(['orang asing', 'orang tidak dikenal', 'diajak orang', 'dikasih permen'], ['Jangan ikut orang yang tidak kamu kenal, ya. Kalau ada yang mengajak atau meminta rahasia, langsung bilang Ayah atau Ibu.', 'Tidak menerima pemberian dari orang asing, dan segera cari orang dewasa yang kamu percaya.'], 'peduli'),
  JP(['tersesat', 'hilang', 'nyasar'], ['Tetap tenang dan jangan pergi jauh. Minta tolong petugas atau orang dewasa yang bisa dipercaya.', 'Diam di tempat yang ramai dan terang. Hafalkan nama Ayah atau Ibu, ya.'], 'peduli'),
  JP(['api', 'kebakaran', 'listrik', 'colokan', 'pisau', 'kompor'], ['Api, listrik, kompor, dan pisau berbahaya kalau sendirian. Minta Ayah atau Ibu menemani, ya.', 'Hati-hati! Jangan main dengan benda itu. Panggil orang dewasa.'], 'peduli'),
  JP(['menyeberang', 'jalan raya', 'motor'], ['Menyeberang: berhenti, lihat kanan kiri, lalu jalan bersama orang dewasa.', 'Di jalan raya selalu dekat orang dewasa dan pakai pelindung kalau naik kendaraan.'], 'peduli'),
  JP(['foto', 'kamera', 'selfie', 'video call'], ['Minta izin Ayah atau Ibu dulu sebelum memotret atau membagikan foto, ya.', 'Foto diri itu pribadi. Jangan dikirim ke orang yang tidak kamu kenal.'], 'dengar'),
  JP(['rahasia'], ['Rahasia yang baik boleh disimpan. Kalau ada yang membuatmu tidak nyaman, ceritakan ke Ayah atau Ibu.', 'Tidak ada rahasia yang harus disembunyikan dari Ayah dan Ibu kalau bikin kamu tidak nyaman.'], 'peduli'),

  /* ---------- tentang Jimon ---------- */
  JP(['warna kesukaan', 'suka warna', 'warna apa'], ['Aku kucing putih. Warna kesukaanku biru, seperti langit. Kalau kamu?', 'Aku suka biru dan kuning. Kamu suka warna apa?']),
  JP(['tidur di mana', 'tinggal di mana', 'rumah jimon'], ['Aku tinggal di Kamar Jimon, di aplikasi ini. Ada bantal pink dan mangkuk makan.', 'Aku tidur di bantalku yang empuk. Kalau kamu ketuk Hiasan, aku bisa pakai piyama!']),
  JP(['punya teman', 'temanmu', 'siapa temanmu'], ['Temanku kamu! Dan teman-temanmu juga temanku.', 'Aku senang punya teman belajar seperti kamu.']),
  JP(['kamu bisa', 'bisa apa', 'bisa ngapain'], ['Aku bisa ngobrol, kasih kuis, ajak main, dan temani kamu belajar kisah. Mau yang mana?', 'Aku suka diajak ngobrol dan bermain. Coba bilang “kuis” atau “kisah”!']),
  JP(['kamu hidup', 'kamu nyata', 'kamu robot', 'kamu manusia'], ['Aku kucing di aplikasi, bukan kucing sungguhan. Tapi aku senang menemanimu.', 'Aku Jimon, teman di aplikasi. Jawabanku sudah ditulis dan diperiksa, jadi aku tidak mengarang.'], 'dengar'),
  JP(['suara kamu', 'bisa bicara', 'bisa suara'], ['Suaraku direkam supaya kamu bisa mendengarku. Meong!', 'Aku bisa meong dan bicara lewat rekaman. Seru, ya?']),
  JP(['beri ikan', 'kasih ikan'], ['Mau memberiku ikan? Tekan tombol Beri ikan di bawahku, ya. Terima kasih!', 'Ikan itu dapat dari misi yang selesai. Aku tunggu, ya!'], 'tertawa'),
  JP(['elus', 'dielus', 'peluk jimon'], ['Ketuk atau usap aku, aku suka dielus. Prrr…', 'Dielus itu enak. Pelan-pelan saja, ya.'], 'dengkur'),

  /* ---------- jlb60: rakaat dan pengetahuan dasar yang pasti benar ---------- */
  JP(['rakaat', 'rakat', 'berapa rakaat'], ['Subuh 2 rakaat, Dzuhur 4, Ashar 4, Maghrib 3, Isya 4. Mau aku ingatkan lagi nanti?', 'Hitung bersama, ya: Subuh 2, Dzuhur 4, Ashar 4, Maghrib 3, Isya 4.']),
  JP(['dinosaurus', 'dino'], ['Dinosaurus hidup di bumi sangat lama sebelum manusia ada. Sekarang mereka sudah punah. Kamu suka dinosaurus yang mana?', 'Ada dinosaurus yang besar sekali dan ada yang kecil. Kita tahu dari tulang yang ditemukan para ilmuwan.']),
  JP(['planet', 'luar angkasa', 'astronot', 'roket'], ['Bumi adalah salah satu planet yang berputar mengelilingi Matahari. Matahari itu bintang. Ciptaan Allah luas sekali!', 'Astronot naik roket ke luar angkasa. Kita juga bisa belajar tentang langit dari rumah.']),
  JP(['kenapa langit biru', 'mengapa langit biru', 'langit biru'], ['Cahaya Matahari terpecah di udara. Warna biru paling banyak menyebar, jadi langit tampak biru.']),
  JP(['kenapa hujan', 'mengapa hujan', 'hujan itu'], ['Air naik menjadi uap, berkumpul jadi awan, lalu turun lagi sebagai hujan. Alhamdulillah, hujan menumbuhkan tanaman.']),
  JP(['kenapa malam', 'mengapa malam', 'malam gelap'], ['Bumi berputar. Bagian yang membelakangi Matahari menjadi malam, dan bagian yang menghadap Matahari menjadi siang.']),
  JP(['kenapa tidur', 'kenapa harus tidur', 'tidur cukup'], ['Saat tidur, badan dan otak beristirahat dan tumbuh. Tidur cukup bikin besok semangat.']),
  JP(['jantung', 'detak'], ['Jantung memompa darah ke seluruh badan dan berdetak terus, siang dan malam. Letakkan tanganmu di dada, rasakan!']),
  JP(['napas', 'bernapas', 'hidung'], ['Kita bernapas dengan hidung dan paru-paru. Napas yang tenang membuat hati tenang.']),
  JP(['gigi susu', 'gigi goyang', 'gigi copot'], ['Gigi susu akan diganti gigi dewasa. Gigi yang goyang itu tanda kamu bertumbuh. Tetap sikat gigi, ya.']),
  JP(['pesawat', 'kereta', 'mobil', 'kapal', 'bus'], ['Kendaraan membantu kita bepergian. Di dalam kendaraan duduk yang tenang dan pakai sabuk pengaman.', 'Sebelum naik kendaraan kita baca doa naik kendaraan, ya.']),
  JP(['komputer', 'laptop', 'hp', 'ponsel', 'tablet'], ['Itu alat yang berguna kalau dipakai secukupnya. Ikuti waktu dari Ayah dan Ibu, ya.']),
  JP(['laut asin', 'kenapa asin'], ['Air laut asin karena banyak garam yang larut di dalamnya.']),
  JP(['tolong', 'bantu aku'], ['Aku siap membantu semampuku. Kalau urusan penting, panggil Ayah atau Ibu, ya.'])
];
