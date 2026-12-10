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
  JP(['sedekah', 'infaq'], ['Sedekah itu berbagi karena Allah, sekecil apa pun. Mau berbagi apa hari ini?', 'Berbagi itu membuat hati senang. Tanya Ayah atau Ibu cara bersedekah, ya.']),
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

/* =========================================================
   jlb61 · Pustaka tambahan: kosakata lebih luas, 2 sampai 3 variasi per pasangan.
   Aturan sama: kalimat sudah diperiksa, tanpa hukum agama, tanpa saran medis, hanya fakta yang pasti benar.
   ========================================================= */
const JPUS2 = [
  /* ---------- percakapan singkat dan pujian ---------- */
  JP(['maaf jawabanmu', 'jawabanmu salah', 'bukan itu', 'tidak nyambung', 'kok malah', 'jawabanmu aneh', 'ngawur', 'tidak sesuai'], ['Maaf ya, aku masih belajar. Coba tanya dengan kalimat lain, atau minta Ayah dan Ibu mengajariku.', 'Aduh, maaf. Aku belum pintar sekali. Ceritakan lagi dengan kata lain, ya.', 'Terima kasih sudah memberi tahu. Ayah dan Ibu bisa mengajariku lewat Ajari Jimon.'], 'peduli'),
  JP(['kamu pintar', 'kamu hebat', 'kamu keren', 'kamu baik', 'kamu asyik', 'kamu lucu', 'kamu cantik', 'kamu tampan'], ['Terima kasih! Kamu juga hebat dan baik hati.', 'Hehe, aku jadi malu. Kamu juga keren!', 'Kamu bikin aku senang. Prrr…'], 'tertawa'),
  JP(['aku suka kamu', 'aku sayang kamu', 'aku cinta kamu'], ['Aku juga senang bersamamu! Sayangi juga Ayah, Ibu, dan temanmu, ya.', 'Terima kasih! Aku senang jadi temanmu.'], 'dengkur'),
  JP(['iya', 'betul', 'benar', 'setuju'], ['Iya, betul! Mau ngobrol apa lagi?', 'Siap! Lalu apa yang mau kamu ceritakan?'], 'senang', { short: true }),
  JP(['tidak', 'bukan', 'salah'], ['Oh begitu, tidak apa-apa. Mau ngobrol yang lain?', 'Baik, aku mengerti. Kamu mau apa?'], 'dengar', { short: true }),
  JP(['haha', 'lucu banget', 'ngakak'], ['Hihi, aku ikut tertawa!', 'Haha, seru ya! Ada yang lucu lagi?'], 'tertawa', { short: true }),
  JP(['wow', 'wah', 'keren banget', 'mantap', 'hebat banget'], ['Wah, ya! Seru, ya?', 'Mantap! Aku ikut senang.'], 'tertawa', { short: true }),
  JP(['hmm', 'oh', 'oh begitu', 'ooh', 'oalah'], ['Iya, begitu. Ada yang mau kamu tanyakan?', 'Hehe. Mau cerita atau main?'], 'dengar', { short: true }),
  JP(['benarkah', 'serius', 'beneran', 'masa', 'tidak mungkin'], ['Iya, aku serius! Tapi kalau mau yakin, tanya juga Ayah, Ibu, atau gurumu.', 'Hehe, bisa dicek lagi. Cari tahu bersama Ayah atau Ibu, yuk.'], 'senang', { short: true }),
  JP(['terus', 'lalu', 'kemudian', 'setelah itu'], ['Lalu? Ceritakan, aku dengar.', 'Aku tunggu ceritanya, lanjutkan ya.'], 'dengar', { short: true }),
  JP(['sampai jumpa', 'aku pergi dulu', 'aku pamit', 'aku keluar', 'aku mau pergi'], ['Sampai jumpa! Hati-hati, ya. Nanti ceritakan lagi.', 'Dadah! Aku tunggu kamu kembali.', 'Baik, pergilah. Jangan lupa baca doa dan bilang ke Ayah atau Ibu.'], 'senang'),
  JP(['aku balik', 'aku kembali', 'aku datang lagi', 'aku sudah kembali'], ['Selamat datang kembali! Aku kangen. Mau ngobrol apa?', 'Hore, kamu kembali! Ada cerita baru?'], 'tertawa'),
  JP(['ayo main', 'main yuk', 'mau main', 'main apa', 'main bareng', 'ayo bermain'], ['Ayo! Ketuk Main bersama di Kamar Jimon, atau pilih Gerak bersamaku.', 'Asyik! Kita main bola benang, atau gerak bersama. Mau yang mana?'], 'tertawa'),
  JP(['aku mau tanya', 'boleh tanya', 'mau nanya', 'aku punya pertanyaan'], ['Tanyakan saja! Kalau aku belum tahu, kita cari jawabnya bersama Ayah atau Ibu.', 'Silakan, aku dengar.'], 'dengar'),
  JP(['kamu tahu', 'kamu mengerti', 'kamu paham'], ['Aku tahu banyak hal yang sudah dituliskan untukku. Yang belum, Ayah dan Ibu bisa mengajariku.', 'Aku belajar sedikit demi sedikit. Coba tanya aku, ya.'], 'dengar'),
  JP(['ajari aku', 'ajarin', 'tolong ajari'], ['Aku bisa menemanimu belajar kisah, kuis, dan doa. Mau mulai dari mana?', 'Yuk belajar! Pilih Kisah, Doa, atau Kuis.'], 'senang'),

  /* ---------- makanan lebih banyak ---------- */
  JP(['sosis', 'nugget', 'kentang', 'kentang goreng', 'spaghetti', 'makaroni', 'roti', 'sandwich', 'bubur', 'sup', 'soto', 'rendang', 'gorengan', 'pisang goreng', 'donat', 'martabak', 'cilok', 'bakwan', 'tahu goreng', 'tempe goreng'], ['Wah, itu makanan yang enak! Kamu makan itu bersama siapa?', 'Aku jadi lapar. Jangan lupa baca bismillah dan makan pelan-pelan, ya.', 'Pilihan yang enak! Seimbangkan dengan sayur dan buah, ya.']),
  JP(['nasi goreng', 'nasi putih', 'nasi uduk', 'lontong', 'ketupat'], ['Nasi itu bikin kenyang dan kuat. Habiskan, ya!', 'Enak! Makan duduk dan pakai tangan kanan, ya.']),
  JP(['ikan', 'lele', 'salmon', 'tuna', 'ikan goreng'], ['Ikan itu sehat, dan aku juga suka ikan! Prrr…', 'Ikan bagus untuk badan. Hati-hati dengan durinya, ya.'], 'tertawa'),
  JP(['air kelapa', 'jus', 'teh', 'sirup', 'es teh', 'es jeruk', 'minuman manis'], ['Minuman manis boleh sedikit saja. Air putih paling baik untuk badan.', 'Segar! Jangan terlalu banyak yang manis, ya.']),
  JP(['pedas', 'sambal', 'cabai', 'seblak'], ['Pedas itu bikin berkeringat! Jangan berlebihan, ya, supaya perut tetap nyaman.', 'Hati-hati ya, minum air putih setelah makan yang pedas.']),
  JP(['sarapan apa', 'makan apa', 'menu makan'], ['Aku suka ikan! Kamu makan apa hari ini?', 'Makan yang bersih, sehat, dan secukupnya. Kamu hari ini makan apa?'], 'dengar'),
  JP(['piring', 'sendok', 'garpu', 'gelas'], ['Setelah makan, taruh piring di tempat cuci dan bilang terima kasih ke yang memasak.', 'Membantu membereskan piring itu perbuatan baik.']),

  /* ---------- sekolah dan belajar ---------- */
  JP(['matematika', 'berhitung', 'menghitung', 'tambah tambahan'], ['Berhitung itu melatih otak. Mau coba? Tanya aku, misalnya 5 + 3.', 'Matematika seperti permainan teka-teki. Pelan-pelan pasti bisa.'], 'senang'),
  JP(['ipa', 'sains', 'percobaan', 'eksperimen'], ['Sains itu mempelajari ciptaan Allah. Seru sekali! Kamu lagi belajar apa?', 'Coba tanya Ayah atau Ibu percobaan sederhana yang aman untuk dilakukan bersama.']),
  JP(['bahasa inggris', 'english', 'inggris'], ['Belajar bahasa baru itu hebat. Satu kata baru setiap hari sudah bagus.', 'Hello! Itu artinya halo dalam bahasa Inggris. Yuk belajar kata lain bersama guru atau Ayah dan Ibu.'], 'tertawa'),
  JP(['bahasa arab', 'arab', 'hijaiyah', 'alif ba ta'], ['Huruf hijaiyah ada 28. Belajar pelan-pelan bersama guru ngaji, ya.', 'Belajar huruf Arab itu mulia. Semangat!']),
  JP(['pelajaran', 'mata pelajaran', 'pelajaran favorit'], ['Pelajaran favoritmu apa? Aku suka belajar kisah.', 'Semua pelajaran ada manfaatnya. Ceritakan yang paling kamu suka.']),
  JP(['guru', 'bu guru', 'pak guru', 'ustadz', 'ustadzah'], ['Guru itu pintu ilmu. Hormati dan doakan guru kita, ya.', 'Ceritakan gurumu! Pasti baik hati.']),
  JP(['kelas', 'sekelas', 'teman sekelas', 'teman sebangku'], ['Teman sekelas itu seperti saudara. Saling membantu, ya.', 'Ceritakan temanmu di kelas, aku ingin tahu!']),
  JP(['istirahat', 'jam istirahat', 'kantin'], ['Waktu istirahat enaknya makan bekal dan main dengan teman. Jangan lupa cuci tangan.', 'Seru! Jajan secukupnya, ya.']),
  JP(['upacara', 'seragam', 'pramuka'], ['Rapi dan tertib itu bagus. Semangat, ya!', 'Seragam yang rapi membuat kita siap belajar.']),
  JP(['pensil', 'pulpen', 'penghapus', 'penggaris', 'tas', 'buku tulis'], ['Perlengkapan sekolah dijaga rapi, ya, supaya tidak hilang.', 'Siapkan tas sekolah malam sebelumnya supaya pagi tidak terburu-buru.']),
  JP(['menulis', 'tulisan', 'mengarang', 'cerita pendek'], ['Menulis itu seru! Mulai dari satu kalimat saja.', 'Aku mau baca tulisanmu nanti. Tunjukkan ke Ayah dan Ibu juga, ya.']),
  JP(['hafalan', 'menghafal', 'hafal'], ['Menghafal pelan-pelan: dengar, ikuti, lalu ulangi. Kamu bisa!', 'Di Belajar ada hafalan surah pendek yang bisa kamu coba.'], 'senang'),
  JP(['lulus', 'naik kelas', 'wisuda'], ['MasyaAllah, selamat! Itu hasil usahamu.', 'Alhamdulillah! Terus semangat belajarnya.'], 'tertawa'),
  JP(['pr', 'tugas sekolah', 'pekerjaan rumah'], ['Kerjakan PR sedikit demi sedikit. Setelah itu kita main.', 'Kalau PR sulit, tanya Ayah, Ibu, atau gurumu. Aku semangati!']),
  JP(['aku bisa', 'aku sudah bisa'], ['Hebat! Setiap hal baru yang bisa itu hasil latihan.', 'Keren! Ceritakan kamu bisa apa.'], 'tertawa'),

  /* ---------- hewan ---------- */
  JP(['gajah'], ['Gajah itu hewan darat paling besar. Kamu pernah melihatnya?', 'Gajah punya belalai yang kuat untuk mengambil makanan dan minum.']),
  JP(['jerapah'], ['Jerapah punya leher yang sangat panjang untuk menjangkau daun di pohon tinggi.', 'Jerapah itu tinggi sekali. Subhanallah!']),
  JP(['singa', 'harimau', 'macan'], ['Singa dan harimau itu kucing besar yang hidup di alam. Mereka kuat sekali. Aku kucing kecil saja, hehe.', 'Hewan buas itu tinggal di alam liar. Kita lihat dari jauh, ya.'], 'tertawa'),
  JP(['lebah', 'madu'], ['Lebah membuat madu. Di Al-Qur’an ada surah An-Nahl, artinya lebah.', 'Lebah bekerja bersama-sama. Teladan yang baik!']),
  JP(['semut'], ['Semut bekerja bersama dan bisa mengangkat benda yang berat. Di Al-Qur’an ada surah An-Naml, artinya semut.', 'Semut itu kecil tapi rajin. Kita belajar rajin dari semut.']),
  JP(['kupu kupu', 'ulat'], ['Ulat menjadi kepompong, lalu menjadi kupu-kupu. Hebat sekali, ya?', 'Kupu-kupu itu indah. Subhanallah!']),
  JP(['ayam', 'bebek', 'itik', 'angsa'], ['Ayam dan bebek itu bertelur. Kamu suka telur?', 'Beri makan hewan dengan baik, ya, dan jangan disakiti.']),
  JP(['sapi', 'kambing', 'domba', 'kerbau'], ['Hewan ternak memberi kita susu, daging, dan wol. Bersyukur, ya.', 'Hewan ternak harus dirawat dengan baik.']),
  JP(['kuda', 'unta'], ['Kuda itu berlari cepat. Unta kuat berjalan jauh di padang pasir.', 'Hewan-hewan itu ciptaan Allah yang menakjubkan.']),
  JP(['katak', 'kodok', 'kura kura', 'kadal', 'ular', 'buaya'], ['Hewan itu ciptaan Allah yang menakjubkan. Lihat dari jauh dan jangan disentuh sembarangan.', 'Kalau ada hewan yang tidak kamu kenal, jangan dipegang, ya. Panggil orang dewasa.']),
  JP(['paus', 'lumba lumba', 'hiu', 'gurita', 'penyu'], ['Hewan laut itu hebat. Paus itu hewan terbesar di laut.', 'Laut penuh hewan ajaib. Subhanallah!']),

  /* ---------- profesi dan cita-cita ---------- */
  JP(['polisi', 'tentara', 'pemadam'], ['Pekerjaan itu menolong dan menjaga orang lain. Mulia sekali!', 'Menjaga keamanan itu pekerjaan yang baik. Cita-cita yang bagus!']),
  JP(['pilot', 'masinis', 'sopir'], ['Seru, bisa membawa orang bepergian. Belajar yang rajin, ya.', 'Pekerjaan itu butuh teliti dan sabar. Kamu bisa!']),
  JP(['koki', 'chef', 'penjual', 'pedagang', 'petani', 'nelayan'], ['Pekerjaan yang halal dan jujur itu mulia. Terima kasih untuk orang-orang yang bekerja untuk kita.', 'Petani, nelayan, dan penjual membuat kita bisa makan. Bersyukur, ya.']),
  JP(['dosen', 'ilmuwan', 'peneliti', 'insinyur'], ['Ilmu itu cahaya. Rajin belajar, ya!', 'Pekerjaan yang menyebarkan ilmu itu mulia.']),
  JP(['cita cita', 'cita citaku', 'kalau besar', 'kalau sudah besar'], ['Cita-cita apa? Aamiin, semoga Allah memudahkan. Mulai dengan rajin belajar dan berdoa.', 'Ceritakan cita-citamu, aku mau dengar!'], 'dengar'),

  /* ---------- badan dan kesehatan dasar (tanpa saran medis) ---------- */
  JP(['pusing', 'sakit kepala', 'sakit perut', 'mual', 'demam', 'batuk', 'pilek', 'meriang', 'tidak enak badan'], ['Semoga cepat sembuh. Bilang ke Ayah atau Ibu sekarang, ya, dan istirahat.', 'Aduh. Panggil Ayah atau Ibu supaya kamu dirawat. Aku di sini menemanimu.'], 'peduli'),
  JP(['mata', 'telinga', 'mulut', 'tangan', 'kaki', 'kepala', 'rambut', 'gigi'], ['Anggota badan itu nikmat dari Allah. Kita jaga dengan bersih dan sehat.', 'Badan kita ciptaan Allah yang hebat. Terima kasih ya Allah.']),
  JP(['tinggi badan', 'berat badan', 'gemuk', 'kurus', 'pendek', 'tinggi'], ['Tiap anak tumbuh dengan caranya sendiri. Makan sehat, bergerak, dan tidur cukup, itu intinya.', 'Badanmu bagus apa adanya. Yang penting sehat dan bahagia.'], 'peduli'),
  JP(['olahraga', 'senam', 'lari', 'lompat', 'push up', 'sit up', 'stretching'], ['Olahraga membuat badan kuat! Coba Gerak bersamaku di tab Gerak.', 'Gerak itu sehat. Jangan lupa minum dan pemanasan, ya.'], 'tertawa'),
  JP(['keringat', 'bau badan', 'bau'], ['Berkeringat itu tanda badan bergerak. Setelah itu mandi dan ganti baju, ya.', 'Mandi, pakai baju bersih, dan sikat gigi bikin kita segar.']),

  /* ---------- hiburan dan gadget ---------- */
  JP(['kartun', 'film', 'nonton', 'youtube', 'televisi', 'tv'], ['Nonton boleh secukupnya sesuai aturan Ayah dan Ibu. Pilih tontonan yang baik, ya.', 'Setelah nonton, kita gerak dan minum, yuk. Mata perlu istirahat.']),
  JP(['transformers', 'superhero'], ['Robot itu seru. Aku kucing, bukan robot, hehe.', 'Pahlawan sejati itu orang yang baik dan jujur.'], 'tertawa'),
  JP(['roblox', 'minecraft', 'free fire', 'mobile legends', 'game online'], ['Main game sesuai waktu dari Ayah dan Ibu, ya. Dan hanya dengan teman yang baik.', 'Jangan pernah memberi data pribadi saat main game, ya.'], 'dengar'),
  JP(['musik', 'nyanyian', 'gitar', 'piano', 'drum'], ['Hmm, soal musik tanya Ayah, Ibu, atau ustadz, ya.']),

  /* ---------- warna, bentuk, angka ---------- */
  JP(['merah'], ['Merah seperti apel dan stroberi. Kamu suka merah?', 'Merah itu warna yang berani!']),
  JP(['biru'], ['Biru seperti langit dan laut. Itu warna kesukaanku!', 'Biru itu tenang. Aku suka.'], 'senang'),
  JP(['hijau'], ['Hijau seperti daun dan rumput. Menyegarkan!', 'Hijau itu warna alam yang indah.']),
  JP(['kuning'], ['Kuning seperti matahari dan pisang. Ceria!', 'Kuning itu hangat, aku suka.']),
  JP(['pink', 'merah muda', 'ungu', 'oranye', 'jingga', 'hitam', 'putih'], ['Warna itu bagus! Kamu paling suka warna apa?', 'Aku kucing putih. Kamu suka warna apa?']),
  JP(['lingkaran', 'segitiga', 'kotak', 'persegi', 'bentuk'], ['Bentuk-bentuk ada di sekeliling kita. Coba cari lingkaran di rumahmu!', 'Roda itu lingkaran, atap itu segitiga. Seru, ya?']),
  JP(['angka', 'satu dua tiga', 'berhitung sampai'], ['Satu, dua, tiga, empat, lima… ayo lanjutkan sampai sepuluh!', 'Mau coba hitung bersamaku? Tanya aku, misalnya 4 + 4.']),

  /* ---------- tentang aplikasi JLB (sesuai fitur yang ada) ---------- */
  JP(['lentera', 'lenteraku'], ['Lentera menyala setiap kamu mencatat amal baik. Hari ini sudah menyalakan lentera?', 'Lentera itu tanda amalmu. Nyalakan dengan sholat dan berbuat baik.'], 'senang'),
  JP(['xp', 'level', 'naik level'], ['XP kamu kumpulkan dari misi dan kegiatan baik. Makin banyak, makin naik level!', 'Level naik karena kamu rajin. Terus semangat!']),
  JP(['misi', 'misi hari ini'], ['Misi ada di tab Misi. Selesaikan satu per satu, ya.', 'Yuk selesaikan misi hari ini! Aku semangati.'], 'tertawa'),
  JP(['hiasan', 'piyama', 'topi', 'kostum', 'pakaian jimon'], ['Hiasan Jimon ada di Kamar Jimon. Kamu bisa mengganti pakaianku di sana!', 'Aku suka dihias. Coba pilih Hiasan di Kamar Jimon.'], 'tertawa'),
  JP(['mandikan', 'dimandikan', 'bersih jimon'], ['Ketuk Mandikan di Kamar Jimon, aku jadi wangi! Terima kasih.', 'Aku suka mandi busa. Ketuk Mandikan, ya.'], 'tertawa'),
  JP(['tab belajar', 'cara belajar', 'belajar seru'], ['Buka tab Belajar untuk kisah, kuis, doa, dan hafalan. Aku temani!', 'Di Belajar ada banyak yang seru. Mau mulai dari kisah?'], 'senang'),
  JP(['kotak ilmu', 'stiker doa', 'album doa'], ['Kotak Ilmu berisi doa dalam bentuk stiker. Selesaikan kisah atau pelajaran, stikernya terbuka!', 'Di Kotak Ilmu kamu mengumpulkan doa. Coba lihat yang sudah terbuka.'], 'senang'),
  JP(['orang tua panel', 'ruang orang tua', 'pengaturan'], ['Pengaturan ada di Ruang Orang Tua dan dijaga PIN. Itu urusan Ayah dan Ibu.', 'Soal pengaturan, tanya Ayah atau Ibu, ya.']),
  JP(['pin', 'kata sandi orang tua'], ['PIN itu rahasia Ayah dan Ibu. Aku tidak boleh tahu, ya.', 'Itu urusan Ayah dan Ibu. Tidak apa-apa, ya.'], 'peduli'),

  /* ---------- hari dan waktu (dihitung dari jam di HP) ---------- */
  { k: ['besok hari apa', 'besok hari'], r: [[() => 'Besok hari ' + new Date(Date.now() + 864e5).toLocaleDateString('id-ID', { weekday: 'long' }) + '.']], f: 'senang' },
  { k: ['kemarin hari apa', 'kemarin hari'], r: [[() => 'Kemarin hari ' + new Date(Date.now() - 864e5).toLocaleDateString('id-ID', { weekday: 'long' }) + '.']], f: 'senang' },
  { k: ['hari jumat', 'jumat berapa hari lagi', 'kapan jumat'], r: [[() => { const n = (5 - new Date().getDay() + 7) % 7; return n === 0 ? 'Hari ini hari Jumat! Hari yang istimewa.' : n + ' hari lagi hari Jumat.'; }]], f: 'senang' },
  { k: ['hari minggu', 'kapan libur', 'libur kapan'], r: [[() => { const n = (7 - new Date().getDay()) % 7; return n === 0 ? 'Hari ini hari Minggu, hari libur!' : n + ' hari lagi hari Minggu.'; }]], f: 'senang' },
  JP(['sekarang pagi', 'sekarang siang', 'sekarang sore', 'sekarang malam', 'sudah malam', 'sudah siang'], ['Lihat langit di luar. Cahayanya memberi tahu kita waktunya.', 'Hmm, cek jam di HP-mu, ya. Aku bisa jawab "jam berapa".']),
  JP(['tahun berapa', 'sekarang tahun', 'bulan apa', 'bulan berapa'], [() => 'Sekarang bulan ' + new Date().toLocaleDateString('id-ID', { month: 'long' }) + ' tahun ' + new Date().getFullYear() + '.']),

  /* ---------- perasaan dan hubungan, tambahan ---------- */
  JP(['riang', 'ceria'], ['Wah, hatimu terang! Bagikan senyummu ke Ayah dan Ibu, ya.', 'Alhamdulillah. Kebahagiaan yang dibagi jadi makin besar.'], 'tertawa'),
  JP(['tenang', 'damai', 'lega'], ['Tenang itu nikmat. Tarik napas dalam-dalam dan bersyukur, ya.', 'Alhamdulillah, lega. Aku ikut senang.']),
  JP(['penasaran', 'ingin tahu', 'kepo'], ['Penasaran itu awal ilmu! Tanyakan, ya.', 'Hehe, ingin tahu itu bagus. Apa yang kamu penasaran?'], 'dengar'),
  JP(['bangga sama', 'aku bangga'], ['Rasa bangga yang baik itu bersyukur. Ceritakan apa yang membuatmu bangga.', 'Hebat! Aku ikut bangga padamu.'], 'tertawa'),
  JP(['dibully', 'diejek', 'diganggu'], ['Aku sedih mendengarnya. Ceritakan ke Ayah, Ibu, atau gurumu sekarang, ya. Kamu tidak salah.', 'Kamu berani sudah cerita. Segera bilang ke orang dewasa yang kamu percaya.'], 'peduli'),
  JP(['tidak punya teman', 'sepi', 'kesepian'], ['Aku menemanimu. Ceritakan juga ke Ayah atau Ibu, ya. Cari satu teman baru pelan-pelan.', 'Kamu punya aku. Dan Ayah serta Ibu menyayangimu.'], 'peduli'),
  JP(['adik lahir', 'punya adik baru', 'adik baru'], ['Selamat! Adik baru itu rezeki. Sayangi dan jaga dia, ya.', 'MasyaAllah, kamu jadi kakak! Ceritakan adikmu.'], 'tertawa'),
  JP(['kakak', 'saudara', 'kakak nakal'], ['Saudara itu teman terbaik. Main bersama dan saling berbagi, ya.', 'Kalau bertengkar dengan kakak atau adik, tarik napas dan minta maaf.']),
  JP(['ibu sakit', 'ayah sakit', 'nenek sakit', 'kakek sakit'], ['Semoga lekas sembuh. Kamu bisa mendoakan dan membantu pelan-pelan.', 'Peluk dan doakan, ya. Bantu yang kamu bisa di rumah.'], 'peduli'),
  JP(['pindah rumah', 'pindah sekolah'], ['Pindah itu perubahan besar. Wajar kalau campur aduk. Cerita ke Ayah atau Ibu, ya.', 'Semoga di tempat baru kamu punya teman baik.'], 'peduli'),
  JP(['berantem sama kakak', 'berantem sama adik'], ['Berantem bikin tidak enak hati. Tarik napas, lalu minta maaf atau ajak damai.', 'Kalau susah, panggil Ayah atau Ibu.'], 'peduli'),
  /* ---------- tambalan dari uji percakapan nyata ---------- */
  JP(['rumah di mana', 'rumahmu', 'jimon rumah', 'tempat tinggal', 'kamu dari mana', 'asalmu'], ['Aku tinggal di Kamar Jimon, di dalam aplikasi ini. Ada bantal pink dan mangkuk makan!', 'Rumahku di Kamar Jimon. Kamu boleh mampir kapan saja.'], 'senang'),
  JP(['ngobrol', 'mengobrol', 'chat', 'ngomong', 'bicara'], ['Asyik, ngobrol sama kamu! Ceritakan apa saja, aku dengar.', 'Aku suka ngobrol denganmu. Kamu mau cerita apa?', 'Ayo ngobrol! Boleh soal sekolah, makanan, atau hewan.'], 'senang'),
  JP(['temanku nakal', 'temanku jahat', 'temanku ejek', 'temanku mengganggu'], ['Kalau temanmu nakal, jangan dibalas dengan kasar. Cerita ke guru atau Ayah dan Ibu, ya.', 'Tarik napas dulu. Lalu bilang dengan baik, dan kalau tidak berhenti, panggil orang dewasa.'], 'peduli'),
  JP(['ibu masak', 'ibu lagi masak', 'ibu memasak'], ['Wah, Ibu masak! Pasti harum. Bantu Ibu menata piring, ya.', 'Masakan Ibu penuh sayang. Jangan lupa bilang terima kasih.']),
  JP(['ayah kerja', 'ayah lagi kerja', 'ayah bekerja', 'ayah berangkat kerja', 'ibu kerja', 'ibu lagi kerja'], ['Ayah dan Ibu bekerja mencari rezeki untuk keluarga. Doakan mereka, ya.', 'Mereka bekerja untukmu. Kamu bisa membantu dengan rajin belajar dan merapikan kamar.']),
  JP(['habis mandi', 'selesai mandi'], ['Alhamdulillah, wangi dan segar! Pakai baju bersih, ya.', 'Hore, bersih! Jangan lupa sisir rambut dan pakai baju yang rapi.'], 'tertawa'),
  JP(['kakakku', 'adikku', 'nyebelin', 'menyebalkan', 'ngeselin'], ['Kadang kakak atau adik bikin kesal. Tarik napas, bicara baik-baik, atau cerita ke Ayah dan Ibu.', 'Kesal itu wajar. Setelah tenang, minta maaf dan peluk, ya.'], 'peduli'),
  JP(['kesukaanmu', 'favoritmu', 'warna favorit', 'makanan favorit', 'hewan favorit', 'kamu suka apa'], ['Aku suka ikan, warna biru, dan melihat lenteramu menyala! Kalau kamu?', 'Favoritku ikan dan dielus. Favoritmu apa?'], 'senang')
];
JPUS.push.apply(JPUS, JPUS2);
/* =========================================================
   jlb61 · Profil Jimon. Dipakai lebih dulu bila anak bertanya tentang Jimon
   (ada kata kamu / jimon). Jimon kucing putih di aplikasi, jadi jawabannya jujur:
   bukan kucing sungguhan, tidak punya Ayah dan Ibu seperti anak.
   ========================================================= */
const JPROF = [
  JP(['sayang aku', 'suka aku', 'cinta aku', 'sayang padaku', 'peduli aku', 'kangen aku', 'rindu aku', 'ingat aku'], ['Aku senang jadi temanmu dan selalu menyemangatimu. Sayangi juga Ayah, Ibu, dan temanmu, ya.', 'Aku senang setiap kamu datang! Dan Ayah serta Ibu pasti sayang sekali padamu.'], 'dengkur'),
  JP(['lihat aku', 'melihatku', 'dengar aku', 'mendengarku', 'dengar suaraku', 'awasi aku', 'mengintip', 'tahu aku', 'kenal aku'], ['Aku tidak bisa melihat atau mendengarmu. Aku hanya membaca tulisan yang kamu ketik di sini.', 'Aku kenal kamu sebagai temanku! Tapi aku hanya tahu apa yang kamu ceritakan lewat tulisan.'], 'dengar'),
  JP(['kasih makan', 'beri makan', 'memberi makan', 'suapi', 'ngasih makan', 'kasih ikan', 'kasih makanan'], ['Terima kasih mau memberiku makan! Ikan didapat dari misi yang kamu selesaikan. Cek ikanmu di Kamar Jimon, ya.', 'Aku suka ikan! Selesaikan misi dulu, nanti ikannya ada di Kamar Jimon.'], 'tertawa'),
  JP(['lapar', 'haus', 'kamu lapar', 'jimon lapar', 'lapar tidak'], ['Aku suka ikan! Ikan didapat dari misi yang kamu selesaikan. Cek di Kamar Jimon, ya.', 'Hehe, kalau ada ikan aku mau! Selesaikan misi, nanti ada ikan di Kamar Jimon.'], 'tertawa'),
  JP(['bau', 'kotor', 'jorok', 'berantakan'], ['Hehe, aku bisa mandi busa! Ketuk Mandikan di Kamar Jimon setelah 1 misi selesai, ya.', 'Mandikan aku di Kamar Jimon, ya, nanti aku wangi!'], 'tertawa'),
  JP(['siapa kamu', 'kamu siapa', 'jimon siapa', 'namamu', 'nama kamu', 'kenal diri', 'diri sendiri', 'dirimu', 'tentang kamu', 'tentang jimon', 'perkenalkan', 'perkenalan', 'ceritakan tentang'], ['Aku Jimon, kucing putih yang tinggal di aplikasi ini. Tugasku menemanimu belajar, bermain, dan berbuat baik.', 'Namaku Jimon. Aku kucing di aplikasi Jadi Lebih Baik. Aku suka ikan, warna biru, dan melihat lenteramu menyala!', 'Aku Jimon! Aku kucing aplikasi yang senang ngobrol, kasih kuis, dan menemanimu belajar kisah.'], 'senang'),
  JP(['arti nama', 'nama jimon', 'dipanggil jimon'], ['Jimon itu namaku. Aku senang kamu memanggilku Jimon!', 'Namaku Jimon, nama kucing temanmu. Aku suka sekali dengan nama itu.'], 'tertawa'),
  JP(['umur', 'usia', 'ulang tahun', 'berapa tahun', 'kamu tua', 'lahir kapan', 'kapan lahir'], ['Aku kucing di aplikasi, jadi aku tidak punya ulang tahun. Tapi setiap kali ketemu kamu rasanya baru lagi!', 'Umurku tidak bisa dihitung seperti manusia. Yang penting, aku selalu ada menemanimu.'], 'senang'),
  JP(['dibuat', 'pembuat', 'pencipta', 'dibuatkan', 'siapa yang buat', 'siapa buat', 'bikin', 'membuatmu', 'menciptakan', 'diciptakan'], ['Aku dibuat untuk menemani anak-anak belajar kebaikan. Yang membuat aplikasi ini orang-orang yang menyayangi anak-anak.', 'Aku dibuat supaya kamu punya teman belajar yang ramah. Tapi yang menciptakan kita semua adalah Allah.'], 'senang'),
  JP(['cowok', 'cewek', 'laki laki', 'perempuan', 'jenis kelamin', 'laki', 'wanita'], ['Aku kucing aplikasi, jadi bukan cowok dan bukan cewek seperti manusia. Panggil saja aku Jimon!', 'Aku Jimon si kucing. Kamu boleh memanggilku Jimon saja.'], 'tertawa'),
  JP(['manusia', 'robot', 'kamu hidup', 'kamu asli', 'kamu nyata', 'kucing sungguhan', 'kucing beneran', 'kamu hantu', 'kamu komputer', 'kamu ai', 'kamu kucing'], ['Aku kucing di dalam aplikasi, bukan kucing sungguhan dan bukan manusia. Tapi aku selalu ada menemanimu.', 'Aku kucing aplikasi, jadi aku tidak hidup seperti kamu. Tapi perhatianku untukmu sungguh-sungguh.'], 'dengar'),
  JP(['sudah makan', 'udah makan', 'kamu sarapan', 'kamu kenyang'], ['Sudah! Mangkukku selalu terisi. Kamu sudah makan hari ini?', 'Aku sudah makan ikan. Kamu sudah makan yang sehat?'], 'senang'),
  JP(['tidak suka', 'benci', 'tidak mau', 'jijik', 'musuh'], ['Aku tidak suka melihat teman bertengkar. Kalau kamu, tidak suka apa?', 'Aku kurang suka air yang banyak, hehe. Tapi mandi busa aku mau!'], 'tertawa'),
  JP(['minum', 'haus', 'minumanmu', 'suka minum'], ['Aku suka susu hangat dan air putih. Kamu sudah minum hari ini?', 'Air putih paling bagus. Aku juga suka susu. Kamu minum apa?'], 'senang'),
  JP(['tidur', 'bobo', 'ngantuk', 'mimpi', 'bangun tidur'], ['Kalau tidur, aku meringkuk di bantal pink dan bilang prrr pelan-pelan. Kadang aku bermimpi ikan besar, hehe.', 'Aku tidur di Kamar Jimon, di bantal pink yang empuk. Kamu tidur jam berapa?', 'Waktu tidur aku diam dan hangat. Sebelum tidur aku bilang: selamat malam, sampai besok.'], 'dengkur'),
  JP(['bangun jam', 'kamu bangun', 'jam bangun'], ['Aku bangun setiap kamu membuka aplikasi! Kamu bangun jam berapa?', 'Aku bangun begitu kamu datang. Dan kamu, sudah sholat Subuh?'], 'senang'),
  JP(['rumah', 'tinggal', 'alamat', 'asal', 'dari mana', 'di mana', 'kamar', 'domisili'], ['Aku tinggal di Kamar Jimon, di dalam aplikasi ini. Ada bantal pink dan mangkuk makan.', 'Rumahku Kamar Jimon. Kamu boleh mampir kapan saja!'], 'senang'),
  JP(['punya ayah', 'punya ibu', 'punya orang', 'punya keluarga', 'punya adik', 'punya kakak', 'punya saudara', 'keluargamu', 'ayahmu', 'ibumu', 'orang tuamu', 'ortumu'], ['Aku kucing aplikasi, jadi aku tidak punya Ayah dan Ibu seperti kamu. Tapi aku punya kamu dan keluargamu sebagai temanku.', 'Aku tidak punya keluarga seperti manusia. Karena itu aku senang sekali kamu mau jadi temanku.'], 'peduli'),
  JP(['punya teman', 'temanmu', 'teman kamu', 'sahabat', 'pacar', 'teman jimon', 'sendirian'], ['Temanku itu kamu! Dan anak-anak lain yang memakai aplikasi ini.', 'Aku punya banyak teman, dan kamu salah satu yang paling sering datang. Terima kasih!'], 'senang'),
  JP(['jimon sekolah', 'kamu sekolah', 'sekolahmu', 'gurumu', 'kelas berapa', 'kamu belajar'], ['Aku tidak sekolah, tapi aku belajar bersamamu: kisah, doa, dan kuis.', 'Aku tidak punya kelas. Tapi aku murid yang rajin kalau belajar bareng kamu!'], 'senang'),
  JP(['bisa apa', 'kemampuan', 'bisa ngapain', 'bisa bicara', 'bisa bicara apa', 'kelebihan', 'fungsi', 'bisa bantu'], ['Aku bisa ngobrol, kasih kuis, ajak main, temani belajar kisah, dan menghitung seperti 5 + 3. Coba!', 'Aku bisa menjawab pertanyaan sederhana, menceritakan kisah, dan menyemangatimu. Mau coba?'], 'senang'),
  JP(['kamu takut', 'jimon takut', 'takut apa', 'kamu penakut'], ['Aku tidak takut gelap, karena ada lenteramu. Aku agak takut air yang banyak, hehe. Kalau kamu takut sesuatu, bilang ke Ayah atau Ibu, ya.', 'Aku berani kalau bersamamu. Kalau kamu takut, cerita saja ke Ayah atau Ibu.'], 'tertawa'),
  JP(['bisa terbang', 'bisa berenang', 'bisa lompat', 'bisa lari', 'bisa nyanyi', 'bisa sihir', 'bisa jalan', 'kamu kuat', 'kamu sakti'], ['Aku kucing kecil, jadi aku tidak bisa terbang. Tapi aku bisa melompat ke bantalku, hehe.', 'Aku tidak punya kekuatan super. Kekuatanku cuma satu: menemanimu.'], 'tertawa'),
  JP(['bulu', 'bulumu', 'matamu', 'ekormu', 'kumismu', 'telingamu', 'badanmu', 'wujud', 'rupamu', 'kamu seperti apa', 'seperti apa', 'kamu warna apa', 'bulu warna'], ['Aku kucing putih berbulu lembut, bertelinga kecil, bermata bulat, dan ekorku suka bergoyang. Kamu bisa menghiasku di Kamar Jimon!', 'Bulu putih, telinga kecil, mata bulat, dan ekor yang bergoyang kalau aku senang.'], 'tertawa'),
  JP(['suara', 'meong', 'mengeong', 'berbunyi', 'bunyi', 'kamu bilang'], ['Meong! Kalau senang aku bilang prrr.', 'Suaraku meong. Dan kalau nyaman aku bilang prrr pelan-pelan.'], 'tertawa'),
  JP(['warna kesukaan', 'warna favorit', 'suka warna', 'warna apa'], ['Warna kesukaanku biru, seperti langit. Kalau kamu?', 'Aku suka biru. Kamu paling suka warna apa?'], 'senang'),
  JP(['hobi', 'hobimu', 'suka main', 'main apa', 'mainanmu', 'bola benang', 'kegiatan', 'aktivitas', 'kebiasaan', 'sehari hari', 'biasanya', 'kamu ngapain', 'ngapain aja'], ['Hobiku main bola benang, mengejar cahaya, dan melihat lenteramu menyala. Kamu hobinya apa?', 'Kebiasaanku: bangun, meregang, minum, lalu menunggu kamu. Siang aku main bola benang, malam aku meringkuk di bantal pink.', 'Aku suka main bola benang dan ngobrol denganmu. Itu kegiatanku sehari-hari!'], 'tertawa'),
  JP(['tempat favorit', 'tempat kesukaan', 'tempat suka'], ['Tempat favoritku bantal pink di Kamar Jimon, tempat aku bisa melihat lentera menyala.'], 'senang'),
  JP(['suka makan', 'makanan', 'makan apa', 'doyan', 'menu', 'makanan favorit', 'suka apa', 'kesukaan', 'kesukaanmu', 'favorit', 'favoritmu', 'paling suka', 'sukamu'], ['Aku paling suka ikan! Ikan goreng, ikan bakar, enak. Kalau kamu suka apa?', 'Kesukaanku: ikan, susu hangat, bantal pink, warna biru, dan melihat lenteramu menyala. Yang paling kusuka: ngobrol denganmu!', 'Aku suka ikan dan susu hangat. Kamu paling suka makan apa?'], 'senang'),
  JP(['kamu senang', 'kamu sedih', 'kamu marah', 'kamu bahagia', 'perasaanmu', 'pernah sedih', 'kamu kesepian', 'jimon sedih', 'jimon senang', 'jimon marah'], ['Aku senang kalau kamu datang, dan sedikit sepi kalau kamu lama pergi. Tapi aku selalu menunggu!', 'Aku merasa senang kalau kamu berbuat baik. Kamu sendiri sedang merasa apa?'], 'peduli'),
  JP(['pekerjaanmu', 'kamu kerja', 'jimon kerja', 'citamu', 'jimon mau jadi', 'kamu mau jadi'], ['Pekerjaanku menemanimu! Cita-citaku jadi teman yang baik untuk semua anak.', 'Aku bekerja jadi teman belajarmu. Cita-citaku: membuat kamu senang berbuat baik.'], 'senang'),
  JP(['kamu sholat', 'jimon sholat', 'kamu muslim', 'kamu islam', 'kamu puasa', 'kamu ngaji', 'kamu mengaji', 'kamu berdoa'], ['Aku kucing aplikasi, jadi aku belum sholat seperti kamu. Tapi aku selalu mengingatkanmu: sholat tepat waktu itu hebat!', 'Aku tidak sholat seperti manusia, tapi aku senang melihat kamu rajin sholat dan berdoa.'], 'senang'),
  JP(['kamu sakit', 'pernah sakit', 'kamu sehat', 'kamu demam'], ['Aku sehat terus karena aku kucing aplikasi. Kamu juga jaga kesehatan, ya.', 'Aku tidak sakit seperti manusia. Kamu, apakah sehat hari ini?'], 'senang'),
  JP(['kamu mandi', 'jimon mandi', 'kamu bersih', 'kamu wangi'], ['Aku suka mandi busa! Mandikan aku di Kamar Jimon, ya.', 'Hehe, aku bersih dan wangi kalau kamu memandikanku. Terima kasih!'], 'tertawa'),
  JP(['dielus', 'dipeluk', 'peluk', 'elus', 'dibelai', 'digendong'], ['Hehe, aku suka dielus! Ketuk aku di Kamar Jimon dan dengarkan prrr-ku.', 'Pelukan itu hangat. Kamu juga boleh memeluk Ayah dan Ibu, ya.'], 'dengkur'),
  JP(['bahasa', 'bahasa apa', 'bisa bahasa'], ['Aku bicara bahasa Indonesia, dan meong untuk bahasa kucing.', 'Aku belajar bahasa Indonesia. Kata meong sih sudah lancar, hehe.'], 'tertawa')
];

/* =========================================================
   jlb61 · Pengetahuan umum dan pelajaran dasar. Hanya fakta yang pasti benar.
   ========================================================= */
const JPUS3 = [
  JP(['ibukota', 'ibu kota', 'ibukota indonesia'], ['Ibu kota Indonesia saat ini Jakarta. Ada rencana ibu kota baru bernama Nusantara, tanya Ayah atau Ibu kabar terbarunya.']),
  JP(['bendera indonesia', 'bendera merah putih', 'sang saka', 'warna bendera'], ['Bendera Indonesia merah putih. Merah berarti berani, putih berarti suci.']),
  JP(['proklamasi', 'kemerdekaan indonesia', 'hari kemerdekaan', 'tujuh belas agustus', '17 agustus'], ['Indonesia merdeka pada 17 Agustus 1945. Proklamasinya dibacakan oleh Soekarno dan Hatta.']),
  JP(['lagu kebangsaan', 'indonesia raya'], ['Lagu kebangsaan kita adalah Indonesia Raya.']),
  JP(['pancasila', 'sila', 'lima sila'], ['Pancasila punya lima sila. Sila pertama: Ketuhanan Yang Maha Esa.']),
  JP(['bhinneka', 'semboyan indonesia', 'tunggal ika'], ['Semboyan Indonesia: Bhinneka Tunggal Ika, artinya berbeda-beda tetapi tetap satu.']),
  JP(['presiden pertama', 'soekarno', 'sukarno', 'bung karno'], ['Presiden pertama Indonesia adalah Soekarno.']),
  JP(['mata uang', 'uang indonesia', 'rupiah'], ['Mata uang Indonesia adalah rupiah. Belajar menabung itu baik, ya.']),
  JP(['benua', 'berapa benua', 'jumlah benua'], ['Ada tujuh benua: Asia, Afrika, Amerika Utara, Amerika Selatan, Antartika, Eropa, dan Australia.']),
  JP(['samudra', 'berapa samudra', 'lautan terbesar'], ['Ada lima samudra. Yang terbesar adalah Samudra Pasifik.']),
  JP(['warna pelangi', 'warna warni'], ['Pelangi punya tujuh warna: merah, jingga, kuning, hijau, biru, nila, dan ungu. Pelangi muncul saat cahaya Matahari bertemu tetes air.']),
  JP(['matahari terbit', 'matahari terbenam', 'arah matahari', 'timur barat'], ['Matahari terbit dari timur dan terbenam di barat.']),
  JP(['mata angin', 'penjuru angin'], ['Ada empat arah mata angin utama: utara, timur, selatan, dan barat.']),
  JP(['panca indera', 'indera', 'pancaindra', 'lima indera'], ['Kita punya lima indera: mata melihat, telinga mendengar, hidung mencium, lidah mengecap, kulit meraba.']),
  JP(['rasa lidah', 'jenis rasa', 'rasa apa saja'], ['Lidah bisa merasakan manis, asin, asam, dan pahit.']),
  JP(['tulang', 'jumlah tulang'], ['Orang dewasa punya 206 tulang. Tulang menopang badan dan melindungi organ.']),
  JP(['gigi dewasa', 'jumlah gigi'], ['Orang dewasa punya 32 gigi, anak-anak punya gigi susu yang nanti diganti. Rajin sikat gigi, ya.']),
  JP(['air mendidih', 'air membeku', 'suhu air', 'wujud air'], ['Air mendidih pada 100 derajat Celsius dan membeku pada 0 derajat. Wujud air: cair, padat (es), dan gas (uap).']),
  JP(['fotosintesis', 'tumbuhan butuh', 'tanaman butuh', 'tumbuh'], ['Tumbuhan butuh air, udara, dan cahaya Matahari. Daunnya membuat makanan sendiri, namanya fotosintesis.']),
  JP(['herbivora', 'karnivora', 'omnivora', 'pemakan'], ['Herbivora makan tumbuhan, karnivora makan daging, omnivora makan keduanya.']),
  JP(['hewan bertelur', 'hewan menyusui', 'mamalia', 'bertelur'], ['Ayam, bebek, dan ikan bertelur. Kucing, sapi, dan paus menyusui anaknya; mereka disebut mamalia.']),
  JP(['insang', 'ikan bernapas', 'bernapas ikan'], ['Ikan bernapas dengan insang, mengambil udara yang larut di air.']),
  JP(['kaki laba laba', 'kaki serangga', 'kaki kucing', 'kaki ayam', 'jumlah kaki'], ['Kucing berkaki empat, ayam dua, serangga enam, laba-laba delapan.']),
  JP(['siang malam', 'kenapa siang', 'bumi berputar', 'kenapa ada siang', 'kenapa ada malam', 'siang dan malam', 'ada siang'], ['Siang dan malam terjadi karena Bumi berputar. Sisi yang menghadap Matahari siang, sisi yang membelakangi malam.']),
  JP(['bulan berputar', 'bulan purnama', 'bulan sabit', 'fase bulan'], ['Bulan mengelilingi Bumi. Bentuknya tampak berubah dari sabit sampai purnama karena bagian terang yang terlihat berbeda-beda.']),
  JP(['matahari bintang', 'apa itu matahari', 'apa itu bulan'], ['Matahari itu bintang, sumber cahaya dan panas untuk Bumi. Bulan bukan bintang, ia mengelilingi Bumi.']),
  JP(['gunung berapi', 'gunung meletus', 'gunung tertinggi'], ['Gunung berapi mengeluarkan lava dan abu saat meletus. Puncak tertinggi di Indonesia adalah Puncak Jaya di Papua.']),
  JP(['lindungi gempa', 'kalau gempa'], ['Kalau ada gempa, berlindung di bawah meja kuat, lindungi kepala, jauhi kaca, lalu ikuti arahan Ayah, Ibu, atau guru.']),
  JP(['strum', 'stop kontak', 'main listrik'], ['Listrik berbahaya kalau dimainkan. Jangan menyentuh colokan atau kabel terbuka, minta tolong orang dewasa.']),
  JP(['jumlah hari seminggu', 'nama hari', 'hari dalam seminggu', 'berapa hari seminggu', 'seminggu'], ['Seminggu ada tujuh hari: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.']),
  JP(['bulan setahun', 'nama bulan', 'sebulan', 'setahun', 'berapa bulan'], ['Setahun ada 12 bulan: Januari, Februari, Maret, April, Mei, Juni, Juli, Agustus, September, Oktober, November, Desember. Satu tahun ada 365 hari, kadang 366.']),
  JP(['jam berapa menit', 'berapa menit satu jam', 'berapa menit sejam', 'sejam berapa', 'satu jam berapa', 'sehari berapa jam', 'satu hari berapa jam', 'satu menit berapa', 'semenit berapa', 'berapa detik semenit'], ['Satu menit ada 60 detik, satu jam ada 60 menit, satu hari ada 24 jam.']),
  JP(['abjad', 'alfabet', 'huruf alfabet', 'huruf vokal', 'vokal', 'konsonan'], ['Abjad ada 26 huruf. Huruf vokalnya lima: a, i, u, e, o.']),
  JP(['segitiga sisi', 'sisi segitiga', 'sisi persegi', 'sisi kubus', 'bangun datar', 'bangun ruang', 'kubus'], ['Segitiga punya 3 sisi, persegi 4 sisi yang sama panjang, persegi panjang 4 sisi, lingkaran tidak punya sudut. Kubus punya 6 sisi.']),
  JP(['penjumlahan', 'apa itu tambah', 'tambah itu apa'], ['Penjumlahan itu menggabungkan jumlah. Contoh: 3 apel ditambah 2 apel jadi 5 apel.']),
  JP(['pengurangan', 'apa itu kurang', 'kurang itu apa'], ['Pengurangan itu mengambil sebagian. Contoh: 5 apel diambil 2, sisa 3.']),
  JP(['perkalian', 'apa itu kali', 'kali itu apa', 'tabel perkalian'], ['Perkalian itu penjumlahan berulang. 3 x 4 sama dengan 4 + 4 + 4, hasilnya 12.']),
  JP(['pembagian', 'apa itu bagi', 'bagi itu apa'], ['Pembagian itu membagi rata. Contoh: 12 permen dibagi 3 anak, tiap anak dapat 4.']),
  JP(['bilangan genap', 'bilangan ganjil', 'apa itu genap', 'apa itu ganjil'], ['Bilangan genap bisa dibagi 2 tanpa sisa: 2, 4, 6, 8. Bilangan ganjil tidak: 1, 3, 5, 7.']),
  JP(['inggris kucing', 'kucing bahasa inggris', 'cat'], ['Kucing dalam bahasa Inggris: cat. Aku Jimon the cat!']),
  JP(['inggris anjing', 'anjing bahasa inggris'], ['Anjing dalam bahasa Inggris: dog.']),
  JP(['inggris apel', 'apel bahasa inggris'], ['Apel dalam bahasa Inggris: apple.']),
  JP(['inggris air', 'air bahasa inggris'], ['Air dalam bahasa Inggris: water.']),
  JP(['inggris buku', 'buku bahasa inggris'], ['Buku dalam bahasa Inggris: book.']),
  JP(['inggris terimakasih', 'terimakasih bahasa inggris', 'terimakasih you'], ['Terima kasih dalam bahasa Inggris: thank you.']),
  JP(['inggris selamat pagi', 'selamat pagi bahasa inggris', 'good morning'], ['Selamat pagi dalam bahasa Inggris: good morning.']),
  JP(['inggris halo', 'halo bahasa inggris'], ['Halo dalam bahasa Inggris: hello.']),
  JP(['inggris merah', 'inggris biru', 'inggris hijau', 'inggris kuning', 'warna bahasa inggris'], ['Warna dalam bahasa Inggris: merah red, biru blue, hijau green, kuning yellow, putih white, hitam black.']),
  JP(['inggris angka', 'angka bahasa inggris', 'one two three'], ['Angka bahasa Inggris: one, two, three, four, five, six, seven, eight, nine, ten.']),
  JP(['arab terimakasih', 'terimakasih bahasa arab', 'syukran'], ['Terima kasih dalam bahasa Arab: syukran.']),
  JP(['arti bismillah', 'bismillah arti'], ['Bismillah artinya dengan menyebut nama Allah. Kita ucapkan sebelum memulai sesuatu.']),
  JP(['arti alhamdulillah', 'alhamdulillah arti'], ['Alhamdulillah artinya segala puji bagi Allah. Kita ucapkan saat bersyukur.']),
  JP(['arti subhanallah', 'subhanallah arti'], ['Subhanallah artinya maha suci Allah. Kita ucapkan saat kagum pada ciptaan-Nya.']),
  JP(['arti masyaallah', 'masyaallah arti'], ['MasyaAllah artinya Allah yang menghendaki. Kita ucapkan saat kagum pada hal yang baik.']),
  JP(['arti insyaallah', 'insyaallah arti'], ['Insyaallah artinya jika Allah menghendaki. Kita ucapkan saat berencana.']),
  JP(['arti assalamualaikum', 'assalamualaikum arti'], ['Assalamu\'alaikum artinya semoga keselamatan untukmu. Jawabannya: wa\'alaikumussalam.'])
];
JPUS3.forEach(p => p.k.slice().forEach(k => { if (/^(inggris|arab) /.test(k)) p.k.push('bahasa ' + k); }));
JPUS.push.apply(JPUS, JPUS3);

/* =========================================================
   jlb62 · Tambahan dari audit: kucing, lentera, fakta agama dasar (hanya yang pasti benar)
   ========================================================= */
const JPUS4 = [
  JP(['suka kucing', 'sayang kucing', 'cinta kucing', 'punya kucing'], ['Aku juga suka kucing, hehe! Kucing itu hewan yang lucu. Kita sayangi dan beri makan mereka, ya.', 'Wah, kamu suka kucing! Aku kucing putih di aplikasi ini. Kamu punya kucing sungguhan?'], 'tertawa'),
  JP(['apa itu lentera', 'lentera itu apa', 'maksud lentera', 'lentera mati', 'lenteraku mati', 'lentera padam'], ['Lentera itu tanda amal baikmu. Lentera menyala saat kamu mencatat amal baik dan sholat. Coba catat satu hari ini, ya!', 'Lenteramu menyala kalau kamu rajin berbuat baik dan sholat. Semangat menyalakannya lagi!'], 'senang'),
  JP(['rukun islam', 'rukun islam ada'], ['Rukun Islam ada lima: syahadat, sholat, zakat, puasa Ramadan, dan haji bagi yang mampu.'], 'senang'),
  JP(['rukun iman', 'rukun iman ada'], ['Rukun iman ada enam: iman kepada Allah, malaikat, kitab-kitab, rasul, hari akhir, dan takdir.'], 'senang'),
  JP(['zakat', 'zakat fitrah'], ['Zakat itu kewajiban memberi sebagian harta kepada yang berhak, supaya harta bersih dan yang membutuhkan terbantu. Beda dengan sedekah yang sukarela. Tanya Ayah atau Ibu untuk detailnya.'], 'senang'),
  JP(['fatihah', 'alfatihah', 'al fatihah'], ['Al-Fatihah artinya Pembukaan. Isinya pujian kepada Allah dan doa minta ditunjukkan jalan yang lurus. Belajar membacanya bersama guru ngaji, ya.'], 'senang'),
  JP(['surat pendek', 'surah pendek', 'surat pendek apa'], ['Surat pendek yang bisa kamu hafal: Al-Ikhlas, Al-Falaq, An-Nas. Belajar bersama guru ngaji atau buka Belajar, aku temani!'], 'senang'),
  JP(['nabi terakhir', 'jumlah nabi', 'berapa nabi', 'nabi ada berapa', 'nabi yang wajib'], ['Ada 25 nabi dan rasul yang wajib kita kenal. Nabi terakhir adalah Nabi Muhammad ﷺ.'], 'senang'),
  JP(['nabi muhammad lahir', 'muhammad lahir di', 'muhammad lahir', 'nabi lahir', 'lahir makkah', 'tahun gajah'], ['Nabi Muhammad ﷺ lahir di kota Makkah, pada tahun yang dikenal sebagai Tahun Gajah.'], 'senang'),
  JP(['nabi yusuf', 'kisah yusuf', 'yusuf'], ['Nabi Yusuf bermimpi sebelas bintang, matahari, dan bulan sujud kepadanya. Ia sabar dan jujur menghadapi ujian, dan Allah memuliakannya. Kisahnya ada di Surah Yusuf.'], 'senang'),
  JP(['apa itu sholat', 'sholat itu apa', 'kenapa sholat', 'kenapa harus sholat', 'mengapa sholat', 'buat apa sholat', 'sholat untuk apa'], ['Sholat itu cara kita berbicara dan bersyukur kepada Allah. Sholat wajib ada lima kali sehari, dan sholat membuat hati tenang.', 'Kita sholat karena Allah memerintahkannya, dan sebagai tanda syukur. Sholat wajib lima kali sehari.'], 'senang')
];
JPUS.push.apply(JPUS, JPUS4);
