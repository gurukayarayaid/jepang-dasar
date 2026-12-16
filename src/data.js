// Semua materi pelajaran Jepang Dasar ada di file ini.
// Kamu bisa menambah kosakata atau pelajaran baru tanpa mengubah tampilan.

export const lessons = [
  // ================= BAB 1 · AKSARA DASAR =================
  {
    id: 'hiragana',
    number: '01',
    title: 'Hiragana',
    subtitle: 'Aksara dasar Jepang',
    description:
      'Kenali 46 huruf hiragana, aksara pertama yang dipakai untuk menulis kata asli Jepang. Ini fondasi sebelum masuk ke percakapan.',
    duration: 10,
    icon: 'book',
    accent: 'red',
    hanziSet: 'hiragana',
    speaking: {
      hanzi: 'こんにちは。',
      pinyin: 'Konnichiwa.',
      meaning: 'Halo (siang hari).',
      tip: 'Ucapkan “kon-ni-chi-wa”. Bunyi “wa” ditulis dengan huruf は (ha) tetapi dibaca “wa”.',
    },
    goals: [
      'Mengenali 46 huruf hiragana',
      'Membaca kata sederhana dalam hiragana',
      'Menulis hiragana goresan demi goresan',
    ],
    soundBoard: {
      intro:
        'Hiragana punya 46 huruf dasar. Huruf disusun dalam tabel: 5 vokal (a, i, u, e, o) dan 9 baris konsonan (k, s, t, n, h, m, y, r, w) ditambah n.',
      groups: [
        { title: 'Vokal', items: ['a あ', 'i い', 'u う', 'e え', 'o お'] },
        { title: 'K', items: ['ka か', 'ki き', 'ku く', 'ke け', 'ko こ'] },
        { title: 'S', items: ['sa さ', 'shi し', 'su す', 'se せ', 'so そ'] },
        { title: 'T', items: ['ta た', 'chi ち', 'tsu つ', 'te て', 'to と'] },
        { title: 'N', items: ['na な', 'ni に', 'nu ぬ', 'ne ね', 'no の'] },
        { title: 'H', items: ['ha は', 'hi ひ', 'fu ふ', 'he へ', 'ho ほ'] },
        { title: 'M', items: ['ma ま', 'mi み', 'mu む', 'me め', 'mo も'] },
        { title: 'Y', items: ['ya や', '(i)', 'yu ゆ', '(e)', 'yo よ'] },
        { title: 'R', items: ['ra ら', 'ri り', 'ru る', 're れ', 'ro ろ'] },
        { title: 'W / N', items: ['wa わ', '(i)', '(u)', '(e)', 'wo を', 'n ん'] },
      ],
      tricky: [
        ['し · ち · つ', 'Bunyi “shi”, “chi”, “tsu” tidak mengikuti pola ka-ki-ku. Hafalkan khusus.'],
        ['は dibaca “wa”', 'Huruf は dibaca “ha” biasanya, tetapi sebagai partikel topik dibaca “wa”.'],
        ['を dibaca “o”', 'Huruf を hampir hanya dipakai sebagai partikel objek dan dibaca “o”.'],
      ],
    },
    vocab: [
      ['あさ', 'asa', 'pagi', 'あさ、散歩します。', 'Asa, sanpo shimasu.', 'Pagi hari, saya jalan-jalan.'],
      ['あめ', 'ame', 'hujan', '今日はあめです。', 'Kyō wa ame desu.', 'Hari ini hujan.'],
      ['いぬ', 'inu', 'anjing', 'いぬが好きです。', 'Inu ga suki desu.', 'Saya suka anjing.'],
      ['うみ', 'umi', 'laut', 'うみはきれいです。', 'Umi wa kirei desu.', 'Lautnya indah.'],
      ['えき', 'eki', 'stasiun', '駅はどこですか？', 'Eki wa doko desu ka?', 'Di mana stasiun?'],
      ['おに', 'oni', 'setan (ogre)', 'おには外！', 'Oni wa soto!', 'Setan keluar!'],
      ['かさ', 'kasa', 'payung', 'かさをさします。', 'Kasa o sashimasu.', 'Saya membuka payung.'],
      ['ねこ', 'neko', 'kucing', 'ねこがいます。', 'Neko ga imasu.', 'Ada kucing.'],
    ],
    grammar: {
      title: 'Urutan menulis hiragana',
      pattern: 'Goresan dari atas ke bawah, dari kiri ke kanan',
      explanation:
        'Hiragana ditulis dengan goresan yang mengalir. Mulai dari goresan horizontal atas, lalu goresan vertikal, dan akhiri dengan kaitan kecil (harai) bila ada.',
      examples: [
        ['あ', 'a', 'huruf a'],
        ['か', 'ka', 'huruf ka'],
        ['さ', 'sa', 'huruf sa'],
      ],
    },
  },
  {
    id: 'katakana',
    number: '02',
    title: 'Katakana',
    subtitle: 'Aksara untuk kata serapan',
    description:
      'Kenali 46 huruf katakana, aksara yang dipakai untuk kata serapan asing, nama orang, dan penekanan.',
    duration: 9,
    icon: 'chat',
    accent: 'gold',
    hanziSet: 'katakana',
    speaking: {
      hanzi: 'コーヒーをください。',
      pinyin: 'Kōhī o kudasai.',
      meaning: 'Minta kopi, tolong.',
      tip: 'コーヒー (kōhī) memakai garis panjang “ー” untuk memanjangkan vokal. Katakana dipakai untuk kata serapan.',
    },
    goals: [
      'Mengenali 46 huruf katakana',
      'Membaca kata serapan dalam katakana',
      'Membedakan hiragana dan katakana',
    ],
    vocab: [
      ['コーヒー', 'kōhī', 'kopi', 'コーヒーを飲みます。', 'Kōhī o nomimasu.', 'Saya minum kopi.'],
      ['パン', 'pan', 'roti', 'パンを食べます。', 'Pan o tabemasu.', 'Saya makan roti.'],
      ['テレビ', 'terebi', 'televisi', 'テレビを見ます。', 'Terebi o mimasu.', 'Saya menonton televisi.'],
      ['タクシー', 'takushī', 'taksi', 'タクシーを呼びます。', 'Takushī o yobimasu.', 'Saya memanggil taksi.'],
      ['アイス', 'aisu', 'es krim', 'アイスが好きです。', 'Aisu ga suki desu.', 'Saya suka es krim.'],
      ['カメラ', 'kamera', 'kamera', 'カメラで写真を撮ります。', 'Kamera de shashin o torimasu.', 'Saya memotret dengan kamera.'],
      ['コンピューター', 'konpyūtā', 'komputer', 'コンピューターを使います。', 'Konpyūtā o tsukaimasu.', 'Saya memakai komputer.'],
      ['ノート', 'nōto', 'buku catatan', 'ノートに書きます。', 'Nōto ni kakimasu.', 'Saya menulis di buku catatan.'],
    ],
    grammar: {
      title: 'Kapan memakai katakana',
      pattern: 'Kata serapan, nama asing, penekanan, bunyi onomatope',
      explanation:
        'Katakana dipakai untuk kata yang diserap dari bahasa asing (コーヒー dari coffee), nama orang/tempat asing, serta bunyi (ワンワン untuk suara anjing).',
      examples: [
        ['コーヒー', 'kōhī', 'kopi (dari coffee)'],
        ['パン', 'pan', 'roti (dari pão)'],
        ['テレビ', 'terebi', 'televisi (dari television)'],
      ],
    },
  },

  // ================= BAB 2 · SAPAAN & PERKENALAN =================
  {
    id: 'sapaan',
    number: '03',
    title: 'Sapaan Pertama',
    subtitle: 'Kenalan dan bersikap sopan',
    description:
      'Sapa orang baru, ucapkan terima kasih, minta maaf, dan berpamitan dengan percaya diri.',
    duration: 9,
    icon: 'chat',
    accent: 'plum',
    hanziSet: 'sapaan',
    speaking: {
      hanzi: 'はじめまして。',
      pinyin: 'Hajimemashite.',
      meaning: 'Senang berkenalan (pertama kali).',
      tip: 'Ucapkan “ha-ji-me-ma-shi-te”. Dipakai saat pertama kali bertemu.',
    },
    goals: [
      'Menyapa dengan こんにちは dan こんばんは',
      'Mengucapkan terima kasih dan maaf',
      'Memperkenalkan diri dengan わたしは…です',
    ],
    vocab: [
      ['こんにちは', 'konnichiwa', 'halo (siang)', 'こんにちは、元気ですか？', 'Konnichiwa, genki desu ka?', 'Halo, apa kabar?'],
      ['こんばんは', 'konbanwa', 'selamat malam', 'こんばんは、田中さん。', 'Konbanwa, Tanaka-san.', 'Selamat malam, Pak Tanaka.'],
      ['おはよう', 'ohayō', 'selamat pagi', 'おはようございます。', 'Ohayō gozaimasu.', 'Selamat pagi (sopan).'],
      ['ありがとう', 'arigatō', 'terima kasih', 'ありがとうございます。', 'Arigatō gozaimasu.', 'Terima kasih (sopan).'],
      ['すみません', 'sumimasen', 'maaf / permisi', 'すみません、遅れました。', 'Sumimasen, okuremashita.', 'Maaf, saya terlambat.'],
      ['さようなら', 'sayōnara', 'sampai jumpa', 'さようなら、また明日。', 'Sayōnara, mata ashita.', 'Sampai jumpa, sampai besok.'],
      ['わたし', 'watashi', 'saya', 'わたしはAnaです。', 'Watashi wa Ana desu.', 'Saya (nama) Ana.'],
      ['です', 'desu', 'adalah (sopan)', 'これは本です。', 'Kore wa hon desu.', 'Ini buku.'],
    ],
    grammar: {
      title: 'Memperkenalkan diri',
      pattern: 'わたしは + nama + です',
      explanation:
        'です dipakai di akhir kalimat untuk membuat kalimat sopan. Untuk bertanya, tambahkan か di akhir. は (wa) adalah partikel topik.',
      examples: [
        ['わたしはAnaです。', 'Watashi wa Ana desu.', 'Saya Ana.'],
        ['あなたは学生ですか？', 'Anata wa gakusei desu ka?', 'Apakah kamu murid?'],
        ['はい、学生です。', 'Hai, gakusei desu.', 'Ya, saya murid.'],
      ],
    },
  },

  // ================= BAB 3 · KELUARGA & HEWAN =================
  {
    id: 'keluarga',
    number: '04',
    title: 'Keluarga & Teman',
    subtitle: 'Memperkenalkan orang terdekat',
    description:
      'Perkenalkan keluarga dan temanmu, serta bedakan dia (laki-laki) dan dia (perempuan) dalam percakapan.',
    duration: 9,
    icon: 'users',
    accent: 'jade',
    hanziSet: 'keluarga',
    speaking: {
      hanzi: 'これはわたしの母です。',
      pinyin: 'Kore wa watashi no haha desu.',
      meaning: 'Ini ibu saya.',
      tip: '母 (haha) dipakai untuk menyebut ibu sendiri. お母さん (okāsan) dipakai untuk menyebut ibu orang lain atau memanggil.',
    },
    goals: [
      'Menyebut anggota keluarga inti',
      'Menggunakan の untuk kepemilikan',
      'Memakai さん sebagai sapaan sopan',
    ],
    vocab: [
      ['かぞく', 'kazoku', 'keluarga', 'わたしの家族は四人です。', 'Watashi no kazoku wa yonin desu.', 'Keluarga saya ada empat orang.'],
      ['ちち', 'chichi', 'ayah (sendiri)', '父は会社員です。', 'Chichi wa kaishain desu.', 'Ayah saya pegawai kantor.'],
      ['はは', 'haha', 'ibu (sendiri)', '母は先生です。', 'Haha wa sensei desu.', 'Ibu saya guru.'],
      ['あに', 'ani', 'kakak laki-laki', '兄は大学生です。', 'Ani wa daigakusei desu.', 'Kakak laki-laki saya mahasiswa.'],
      ['あね', 'ane', 'kakak perempuan', '姉は看護師です。', 'Ane wa kangoshi desu.', 'Kakak perempuan saya perawat.'],
      ['ともだち', 'tomodachi', 'teman', '友達と遊びます。', 'Tomodachi to asobimasu.', 'Saya bermain dengan teman.'],
      ['せんせい', 'sensei', 'guru', '先生、おはようございます。', 'Sensei, ohayō gozaimasu.', 'Guru, selamat pagi.'],
      ['さん', 'san', 'Bapak/Ibu (sapaan)', '田中さん、こんにちは。', 'Tanaka-san, konnichiwa.', 'Pak Tanaka, halo.'],
    ],
    grammar: {
      title: 'Kepemilikan dengan の (no)',
      pattern: 'Pemilik + の + yang dimiliki',
      explanation:
        'Partikel の berarti “milik”. Untuk anggota keluarga, bahasa Jepang membedakan bentuk rendah hati (ちち, はは) untuk diri sendiri dan bentuk sopan (お父さん, お母さん) untuk orang lain.',
      examples: [
        ['わたしの母', 'watashi no haha', 'ibu saya'],
        ['田中さんの本', 'Tanaka-san no hon', 'buku Pak Tanaka'],
        ['これは私の傘です。', 'Kore wa watashi no kasa desu.', 'Ini payung saya.'],
      ],
    },
  },

  // ================= BAB 4 · ANGKA & WAKTU =================
  {
    id: 'angka',
    number: '05',
    title: 'Angka 1–10',
    subtitle: 'Hitung benda di sekitarmu',
    description:
      'Hafalkan angka satu sampai sepuluh, lalu pakai dalam kalimat sederhana dengan partikel が dan を.',
    duration: 8,
    icon: 'hash',
    accent: 'gold',
    hanziSet: 'angka',
    speaking: {
      hanzi: 'わたしの家族は三人です。',
      pinyin: 'Watashi no kazoku wa sannin desu.',
      meaning: 'Keluarga saya ada tiga orang.',
      tip: '三人 (sannin) memakai pembacaan khusus “nin” untuk orang. 三 (san) + 人 (nin).',
    },
    goals: [
      'Menyebut angka 1–10 dengan tepat',
      'Menggunakan angka dalam kalimat',
      'Membedakan ひとつ, ふたつ dan いち, に',
    ],
    vocab: [
      ['いち', 'ichi', 'satu', 'りんごを一つ買います。', 'Ringo o hitotsu kaimasu.', 'Saya membeli satu apel.'],
      ['に', 'ni', 'dua', '本が二冊あります。', 'Hon ga nisatsu arimasu.', 'Ada dua buku.'],
      ['さん', 'san', 'tiga', '三人で行きます。', 'Sannin de ikimasu.', 'Pergi bertiga.'],
      ['よん / し', 'yon / shi', 'empat', '四時です。', 'Yoji desu.', 'Jam empat.'],
      ['ご', 'go', 'lima', '五分待ってください。', 'Gofun matte kudasai.', 'Tunggu lima menit.'],
      ['ろく', 'roku', 'enam', '六月です。', 'Rokugatsu desu.', 'Bulan Juni.'],
      ['なな / しち', 'nana / shichi', 'tujuh', '七日です。', 'Nanoka desu.', 'Tanggal tujuh.'],
      ['はち', 'hachi', 'delapan', '八時です。', 'Hachiji desu.', 'Jam delapan.'],
    ],
    grammar: {
      title: 'Menghitung benda',
      pattern: 'Angka + kata hitung (counter)',
      explanation:
        'Bahasa Jepang memakai kata hitung berbeda untuk benda berbeda: 本 (hon) untuk benda panjang, 枚 (mai) untuk benda pipih, 匹 (hiki) untuk hewan. Untuk benda umum pakai 一つ, 二つ, 三つ.',
      examples: [
        ['一つ', 'hitotsu', 'satu (umum)'],
        ['二つ', 'futatsu', 'dua (umum)'],
        ['三冊', 'sansatsu', 'tiga buku'],
      ],
    },
  },

  // ================= BAB 5 · MAKANAN & MINUMAN =================
  {
    id: 'makanan',
    number: '06',
    title: 'Makan & Minum',
    subtitle: 'Pesan makanan dan minuman',
    description:
      'Sebutkan makanan dan minuman favoritmu, lalu praktikkan cara memesan dengan sopan.',
    duration: 10,
    icon: 'utensils',
    accent: 'gold',
    hanziSet: 'makanan',
    speaking: {
      hanzi: 'ラーメンをください。',
      pinyin: 'Rāmen o kudasai.',
      meaning: 'Minta ramen, tolong.',
      tip: 'を (o) adalah partikel objek. ください (kudasai) berarti “tolong berikan”.',
    },
    goals: [
      'Menyebut makanan dan minuman umum',
      'Menggunakan を untuk objek',
      'Memesan dengan pola …をください',
    ],
    vocab: [
      ['ごはん', 'gohan', 'nasi / makanan', 'ごはんを食べます。', 'Gohan o tabemasu.', 'Saya makan nasi.'],
      ['みず', 'mizu', 'air', '水を飲みます。', 'Mizu o nomimasu.', 'Saya minum air.'],
      ['おちゃ', 'ocha', 'teh', 'お茶を飲みます。', 'Ocha o nomimasu.', 'Saya minum teh.'],
      ['ラーメン', 'rāmen', 'ramen', 'ラーメンが好きです。', 'Rāmen ga suki desu.', 'Saya suka ramen.'],
      ['すし', 'sushi', 'sushi', '寿司を食べます。', 'Sushi o tabemasu.', 'Saya makan sushi.'],
      ['やきとり', 'yakitori', 'sate ayam', '焼き鳥を注文します。', 'Yakitori o chūmon shimasu.', 'Saya memesan sate ayam.'],
      ['たべます', 'tabemasu', 'makan', '朝ごはんを食べます。', 'Asagohan o tabemasu.', 'Saya makan sarapan.'],
      ['のみます', 'nomimasu', 'minum', '水を飲みます。', 'Mizu o nomimasu.', 'Saya minum air.'],
    ],
    grammar: {
      title: 'Memesan dengan ください (kudasai)',
      pattern: 'Objek + を + ください',
      explanation:
        'を menandai objek langsung dari kata kerja. Tambahkan ください setelah kata kerja bentuk -ます untuk membuat permintaan sopan. が dipakai untuk subjek/predikat kesukaan (好き).',
      examples: [
        ['水をください。', 'Mizu o kudasai.', 'Tolong beri air.'],
        ['ラーメンを食べます。', 'Rāmen o tabemasu.', 'Saya makan ramen.'],
        ['寿司が好きです。', 'Sushi ga suki desu.', 'Saya suka sushi.'],
      ],
    },
  },

  // ================= BAB 6 · WAKTU & SEHARI-HARI =================
  {
    id: 'waktu',
    number: '07',
    title: 'Waktu & Sehari-hari',
    subtitle: 'Bicara tentang hari dan jam',
    description:
      'Gunakan kata waktu seperti hari ini, besok, pagi, dan malam dalam kalimat sederhana.',
    duration: 9,
    icon: 'clock',
    accent: 'plum',
    hanziSet: 'waktu',
    speaking: {
      hanzi: '今日は天気がいいです。',
      pinyin: 'Kyō wa tenki ga ii desu.',
      meaning: 'Hari ini cuacanya baik.',
      tip: 'いい (ii) berarti “baik”. 天気 (tenki) berarti “cuaca”.',
    },
    goals: [
      'Menyebut hari ini, kemarin, dan besok',
      'Membagi hari menjadi pagi, sore, dan malam',
      'Meletakkan kata waktu di awal kalimat',
    ],
    vocab: [
      ['きょう', 'kyō', 'hari ini', '今日は忙しいです。', 'Kyō wa isogashii desu.', 'Hari ini saya sibuk.'],
      ['あした', 'ashita', 'besok', '明日、学校に行きます。', 'Ashita, gakkō ni ikimasu.', 'Besok saya pergi ke sekolah.'],
      ['きのう', 'kinō', 'kemarin', '昨日は楽しかったです。', 'Kinō wa tanoshikatta desu.', 'Kemarin menyenangkan.'],
      ['あさ', 'asa', 'pagi', '朝ごはんを食べます。', 'Asagohan o tabemasu.', 'Saya makan sarapan.'],
      ['ひる', 'hiru', 'siang', '昼ごはんを食べます。', 'Hirugohan o tabemasu.', 'Saya makan siang.'],
      ['よる', 'yoru', 'malam', '夜は涼しいです。', 'Yoru wa suzushii desu.', 'Malam hari sejuk.'],
      ['いま', 'ima', 'sekarang', '今は九時です。', 'Ima wa kuji desu.', 'Sekarang jam sembilan.'],
      ['なんじ', 'nanji', 'jam berapa', '今何時ですか？', 'Ima nanji desu ka?', 'Sekarang jam berapa?'],
    ],
    grammar: {
      title: 'Urutan waktu dalam kalimat',
      pattern: 'Waktu + は + Subjek + Kata kerja',
      explanation:
        'Keterangan waktu biasanya diletakkan di awal kalimat, sebelum partikel は. Pola ini membuat kalimatmu terdengar alami.',
      examples: [
        ['今日は忙しいです。', 'Kyō wa isogashii desu.', 'Hari ini saya sibuk.'],
        ['明日行きます。', 'Ashita ikimasu.', 'Besok saya pergi.'],
        ['今何時ですか？', 'Ima nanji desu ka?', 'Sekarang jam berapa?'],
      ],
    },
  },

  // ================= BAB 7 · HARI & TANGGAL =================
  {
    id: 'tanggal',
    number: '08',
    title: 'Hari & Tanggal',
    subtitle: 'Menyebut hari, tanggal, dan bulan',
    description:
      'Tanyakan hari apa dan tanggal berapa, lalu ceritakan rencana ulang tahunmu.',
    duration: 9,
    icon: 'calendar',
    accent: 'red',
    hanziSet: 'tanggal',
    speaking: {
      hanzi: '今日は何曜日ですか？',
      pinyin: 'Kyō wa nan yōbi desu ka?',
      meaning: 'Hari ini hari apa?',
      tip: '何曜日 (nan yōbi) dipakai untuk menanyakan hari. 曜日 (yōbi) berarti “hari dalam pekan”.',
    },
    goals: [
      'Menyebut hari dalam seminggu dengan 曜日',
      'Menyebut tanggal dengan urutan bulan lalu tanggal',
      'Menanyakan hari dan tanggal',
    ],
    vocab: [
      ['げつようび', 'getsuyōbi', 'hari Senin', '月曜日は忙しいです。', 'Getsuyōbi wa isogashii desu.', 'Hari Senin saya sibuk.'],
      ['かようび', 'kayōbi', 'hari Selasa', '火曜日は休みです。', 'Kayōbi wa yasumi desu.', 'Hari Selasa libur.'],
      ['すいようび', 'suiyōbi', 'hari Rabu', '水曜日に会います。', 'Suiyōbi ni aimasu.', 'Bertemu hari Rabu.'],
      ['もくようび', 'mokuyōbi', 'hari Kamis', '木曜日は買い物します。', 'Mokuyōbi wa kaimono shimasu.', 'Hari Kamis saya belanja.'],
      ['きんようび', 'kin’yōbi', 'hari Jumat', '金曜日は楽しいです。', 'Kin’yōbi wa tanoshii desu.', 'Hari Jumat menyenangkan.'],
      ['どようび', 'doyōbi', 'hari Sabtu', '土曜日は休みです。', 'Doyōbi wa yasumi desu.', 'Hari Sabtu libur.'],
      ['にちようび', 'nichiyōbi', 'hari Minggu', '日曜日は家族と過ごします。', 'Nichiyōbi wa kazoku to sugoshimasu.', 'Hari Minggu bersama keluarga.'],
      ['たんじょうび', 'tanjōbi', 'ulang tahun', '今日は私の誕生日です。', 'Kyō wa watashi no tanjōbi desu.', 'Hari ini ulang tahun saya.'],
    ],
    grammar: {
      title: 'Menyebut hari dan tanggal',
      pattern: '…月 (gatsu) + …日 (nichi) · 曜日 (yōbi)',
      explanation:
        'Nama hari dibentuk dari nama unsur + 曜日: 月曜日 (Senin), 火曜日 (Selasa), dan seterusnya. Tanggal dibaca bulan dulu, baru tanggal: 九月一号 = 1 September. Untuk bertanya, pakai 何.',
      examples: [
        ['今日は何月何日ですか？', 'Kyō wa nangatsu nannichi desu ka?', 'Hari ini tanggal berapa?'],
        ['今日は九月一号です。', 'Kyō wa kugatsu tsuitachi desu.', 'Hari ini tanggal 1 September.'],
        ['今日は何曜日ですか？', 'Kyō wa nan yōbi desu ka?', 'Hari ini hari apa?'],
      ],
    },
  },
];

// Ubah baris kosakata menjadi objek yang mudah dipakai di tampilan.
for (const lesson of lessons) {
  lesson.vocab = lesson.vocab.map((row, index) => ({
    id: `${lesson.id}-${index + 1}`,
    hanzi: row[0],
    pinyin: row[1],
    meaning: row[2],
    example: row[3],
    examplePinyin: row[4],
    exampleMeaning: row[5],
  }));
  lesson.grammar.examples = lesson.grammar.examples.map((row) => ({
    hanzi: row[0],
    pinyin: row[1],
    meaning: row[2],
  }));
}

export const hanziSets = [
  { id: 'hiragana', label: 'Hiragana', lessonId: 'hiragana' },
  { id: 'katakana', label: 'Katakana', lessonId: 'katakana' },
  { id: 'sapaan', label: 'Sapaan', lessonId: 'sapaan' },
  { id: 'keluarga', label: 'Keluarga', lessonId: 'keluarga' },
  { id: 'angka', label: 'Angka', lessonId: 'angka' },
  { id: 'makanan', label: 'Makanan', lessonId: 'makanan' },
  { id: 'waktu', label: 'Waktu', lessonId: 'waktu' },
  { id: 'tanggal', label: 'Tanggal', lessonId: 'tanggal' },
];

// Daftar karakter untuk latihan menulis.
const hiraganaChars = [
  ['あ','a','huruf a','hiragana'],['い','i','huruf i','hiragana'],['う','u','huruf u','hiragana'],['え','e','huruf e','hiragana'],['お','o','huruf o','hiragana'],
  ['か','ka','huruf ka','hiragana'],['き','ki','huruf ki','hiragana'],['く','ku','huruf ku','hiragana'],['け','ke','huruf ke','hiragana'],['こ','ko','huruf ko','hiragana'],
  ['さ','sa','huruf sa','hiragana'],['し','shi','huruf shi','hiragana'],['す','su','huruf su','hiragana'],['せ','se','huruf se','hiragana'],['そ','so','huruf so','hiragana'],
  ['た','ta','huruf ta','hiragana'],['ち','chi','huruf chi','hiragana'],['つ','tsu','huruf tsu','hiragana'],['て','te','huruf te','hiragana'],['と','to','huruf to','hiragana'],
  ['な','na','huruf na','hiragana'],['に','ni','huruf ni','hiragana'],['ぬ','nu','huruf nu','hiragana'],['ね','ne','huruf ne','hiragana'],['の','no','huruf no','hiragana'],
  ['は','ha','huruf ha','hiragana'],['ひ','hi','huruf hi','hiragana'],['ふ','fu','huruf fu','hiragana'],['へ','he','huruf he','hiragana'],['ほ','ho','huruf ho','hiragana'],
  ['ま','ma','huruf ma','hiragana'],['み','mi','huruf mi','hiragana'],['む','mu','huruf mu','hiragana'],['め','me','huruf me','hiragana'],['も','mo','huruf mo','hiragana'],
  ['や','ya','huruf ya','hiragana'],['ゆ','yu','huruf yu','hiragana'],['よ','yo','huruf yo','hiragana'],
  ['ら','ra','huruf ra','hiragana'],['り','ri','huruf ri','hiragana'],['る','ru','huruf ru','hiragana'],['れ','re','huruf re','hiragana'],['ろ','ro','huruf ro','hiragana'],
  ['わ','wa','huruf wa','hiragana'],['を','wo','huruf wo','hiragana'],['ん','n','huruf n','hiragana'],
];
const katakanaChars = [
  ['ア','a','huruf a','katakana'],['イ','i','huruf i','katakana'],['ウ','u','huruf u','katakana'],['エ','e','huruf e','katakana'],['オ','o','huruf o','katakana'],
  ['カ','ka','huruf ka','katakana'],['キ','ki','huruf ki','katakana'],['ク','ku','huruf ku','katakana'],['ケ','ke','huruf ke','katakana'],['コ','ko','huruf ko','katakana'],
  ['サ','sa','huruf sa','katakana'],['シ','shi','huruf shi','katakana'],['ス','su','huruf su','katakana'],['セ','se','huruf se','katakana'],['ソ','so','huruf so','katakana'],
  ['タ','ta','huruf ta','katakana'],['チ','chi','huruf chi','katakana'],['ツ','tsu','huruf tsu','katakana'],['テ','te','huruf te','katakana'],['ト','to','huruf to','katakana'],
  ['ナ','na','huruf na','katakana'],['ニ','ni','huruf ni','katakana'],['ヌ','nu','huruf nu','katakana'],['ネ','ne','huruf ne','katakana'],['ノ','no','huruf no','katakana'],
  ['ハ','ha','huruf ha','katakana'],['ヒ','hi','huruf hi','katakana'],['フ','fu','huruf fu','katakana'],['ヘ','he','huruf he','katakana'],['ホ','ho','huruf ho','katakana'],
  ['マ','ma','huruf ma','katakana'],['ミ','mi','huruf mi','katakana'],['ム','mu','huruf mu','katakana'],['メ','me','huruf me','katakana'],['モ','mo','huruf mo','katakana'],
  ['ヤ','ya','huruf ya','katakana'],['ユ','yu','huruf yu','katakana'],['ヨ','yo','huruf yo','katakana'],
  ['ラ','ra','huruf ra','katakana'],['リ','ri','huruf ri','katakana'],['ル','ru','huruf ru','katakana'],['レ','re','huruf re','katakana'],['ロ','ro','huruf ro','katakana'],
  ['ワ','wa','huruf wa','katakana'],['ヲ','wo','huruf wo','katakana'],['ン','n','huruf n','katakana'],
];
const kanjiChars = [
  ['日','nichi','matahari; hari','tanggal'],
  ['月','tsuki','bulan; bulan (kalender)','tanggal'],
  ['火','hi','api; Selasa','tanggal'],
  ['水','mizu','air; Rabu','tanggal'],
  ['木','ki','pohon; Kamis','tanggal'],
  ['金','kin','emas; Jumat','tanggal'],
  ['土','tsuchi','tanah; Sabtu','tanggal'],
  ['人','hito','orang','keluarga'],
  ['大','dai','besar','keluarga'],
  ['小','shō','kecil','keluarga'],
  ['山','yama','gunung','waktu'],
  ['川','kawa','sungai','waktu'],
  ['本','hon','buku','sapaan'],
  ['一','ichi','satu','angka'],
  ['二','ni','dua','angka'],
];

export const hanzi = [
  ...hiraganaChars.map(([char, pinyin, meaning, set]) => ({ char, pinyin, meaning, set })),
  ...katakanaChars.map(([char, pinyin, meaning, set]) => ({ char, pinyin, meaning, set })),
  ...kanjiChars.map(([char, pinyin, meaning, set]) => ({ char, pinyin, meaning, set })),
];

export const dailyPhrases = [
  { hanzi: 'こんにちは。', pinyin: 'Konnichiwa.', meaning: 'Halo (siang hari).', tip: 'Sapaan paling umum di siang hari.' },
  { hanzi: 'ありがとう。', pinyin: 'Arigatō.', meaning: 'Terima kasih.', tip: 'Tambahkan “ございます” agar lebih sopan.' },
  { hanzi: 'すみません。', pinyin: 'Sumimasen.', meaning: 'Maaf / permisi.', tip: 'Dipakai untuk meminta maaf atau memanggil perhatian.' },
  { hanzi: 'いただきます。', pinyin: 'Itadakimasu.', meaning: 'Selamat makan (sebelum makan).', tip: 'Diucapkan sebelum mulai makan.' },
  { hanzi: 'ごちそうさまでした。', pinyin: 'Gochisōsama deshita.', meaning: 'Terima kasih atas makanannya.', tip: 'Diucapkan setelah selesai makan.' },
];

export const allVocab = lessons.flatMap((lesson) =>
  lesson.vocab.map((word) => ({ ...word, lessonId: lesson.id })),
);

export function getLesson(id) {
  return lessons.find((lesson) => lesson.id === id);
}

export function getLessonByHanziSet(setId) {
  return lessons.find((lesson) => lesson.hanziSet === setId);
}

export function getHanziSetLabel(setId) {
  return hanziSets.find((set) => set.id === setId)?.label ?? setId;
}

/* ---------- Jalur belajar ---------- */
export const units = [
  {
    id: 'aksara-dasar',
    number: '1',
    title: 'Aksara Dasar',
    subtitle: 'Hiragana dan katakana',
    accent: 'red',
    lessonIds: ['hiragana', 'katakana'],
    pitStop: {
      storyId: 'kenalan',
      speaking: {
        hanzi: 'はじめまして、Anaです。',
        pinyin: 'Hajimemashite, Ana desu.',
        meaning: 'Senang berkenalan, saya Ana.',
        tip: 'はじめまして dipakai saat pertama kali bertemu.',
      },
      review: [
        ['こんにちは', 'konnichiwa', 'halo (siang)'],
        ['ありがとう', 'arigatō', 'terima kasih'],
        ['です', 'desu', 'adalah (sopan)'],
        ['さようなら', 'sayōnara', 'sampai jumpa'],
      ],
    },
  },
  {
    id: 'sapaan-keluarga',
    number: '2',
    title: 'Sapaan & Keluarga',
    subtitle: 'Perkenalan dan orang terdekat',
    accent: 'jade',
    lessonIds: ['sapaan', 'keluarga'],
    pitStop: {
      storyId: 'keluarga',
      speaking: {
        hanzi: 'これはわたしの母です。',
        pinyin: 'Kore wa watashi no haha desu.',
        meaning: 'Ini ibu saya.',
        tip: '母 (haha) untuk menyebut ibu sendiri.',
      },
      review: [
        ['わたし', 'watashi', 'saya'],
        ['ともだち', 'tomodachi', 'teman'],
        ['かぞく', 'kazoku', 'keluarga'],
        ['です', 'desu', 'adalah (sopan)'],
      ],
    },
  },
  {
    id: 'angka-makanan',
    number: '3',
    title: 'Angka & Makanan',
    subtitle: 'Hitung dan pesan makanan',
    accent: 'gold',
    lessonIds: ['angka', 'makanan'],
    pitStop: {
      storyId: 'makan-siang',
      speaking: {
        hanzi: 'ラーメンを一つください。',
        pinyin: 'Rāmen o hitotsu kudasai.',
        meaning: 'Minta satu ramen, tolong.',
        tip: 'を menandai objek. ください membuat permintaan sopan.',
      },
      review: [
        ['いち', 'ichi', 'satu'],
        ['みず', 'mizu', 'air'],
        ['たべます', 'tabemasu', 'makan'],
        ['のみます', 'nomimasu', 'minum'],
      ],
    },
  },
  {
    id: 'waktu-tanggal',
    number: '4',
    title: 'Waktu & Tanggal',
    subtitle: 'Bicara soal hari, jam, dan tanggal',
    accent: 'plum',
    lessonIds: ['waktu', 'tanggal'],
    pitStop: {
      storyId: 'ulang-tahun',
      speaking: {
        hanzi: '今日は何曜日ですか？',
        pinyin: 'Kyō wa nan yōbi desu ka?',
        meaning: 'Hari ini hari apa?',
        tip: '何 (nan) dipakai untuk menanyakan hari.',
      },
      review: [
        ['きょう', 'kyō', 'hari ini'],
        ['あした', 'ashita', 'besok'],
        ['なんじ', 'nanji', 'jam berapa'],
        ['たんじょうび', 'tanjōbi', 'ulang tahun'],
      ],
    },
  },
];

export function getUnitForLesson(lessonId) {
  return units.find((unit) => unit.lessonIds.includes(lessonId)) ?? null;
}

/* ---------- Cerita pendek ---------- */
export const stories = [
  {
    id: 'kenalan',
    title: 'Kenalan di Kafe',
    subtitle: 'Bab 1 · Dua orang baru bertemu dan berkenalan.',
    level: 'Bab 1',
    char: '友',
    accent: 'red',
    lines: [
      ['Ana', 'こんにちは！わたしはAnaです。', 'Konnichiwa! Watashi wa Ana desu.', 'Halo! Nama saya Ana.'],
      ['小明', 'はじめまして。わたしは小明です。', 'Hajimemashite. Watashi wa Shōmei desu.', 'Senang berkenalan. Nama saya Xiaoming.'],
      ['Ana', '日本語を勉強しています。', 'Nihongo o benkyō shite imasu.', 'Saya sedang belajar bahasa Jepang.'],
      ['小明', 'すごいですね！', 'Sugoi desu ne!', 'Hebat sekali!'],
      ['Ana', 'ありがとうございます。', 'Arigatō gozaimasu.', 'Terima kasih.'],
      ['小明', 'また会いましょう。', 'Mata aimashō.', 'Sampai jumpa lagi.'],
    ],
  },
  {
    id: 'keluarga',
    title: 'Keluarga dan Kucing',
    subtitle: 'Bab 2 · Ana menunjukkan foto keluarganya.',
    level: 'Bab 2',
    char: '家',
    accent: 'jade',
    lines: [
      ['小明', 'これはあなたの家族ですか？', 'Kore wa anata no kazoku desu ka?', 'Apakah ini keluargamu?'],
      ['Ana', 'はい、わたしの母です。', 'Hai, watashi no haha desu.', 'Ya, ini ibu saya.'],
      ['小明', '猫もいますか？', 'Neko mo imasu ka?', 'Apakah ada kucing juga?'],
      ['Ana', 'はい、一匹います。', 'Hai, ippiki imasu.', 'Ya, ada seekor.'],
      ['小明', 'わたしの家にも犬がいます。', 'Watashi no ie ni mo inu ga imasu.', 'Di rumah saya juga ada anjing.'],
      ['Ana', '犬が好きです！', 'Inu ga suki desu!', 'Saya suka anjing!'],
    ],
  },
  {
    id: 'makan-siang',
    title: 'Makan Siang',
    subtitle: 'Bab 3 · Memesan makanan dan minuman sederhana.',
    level: 'Bab 3',
    char: '食',
    accent: 'gold',
    lines: [
      ['小明', '何を食べますか？', 'Nani o tabemasu ka?', 'Kamu makan apa?'],
      ['Ana', 'ラーメンを食べます。', 'Rāmen o tabemasu.', 'Saya makan ramen.'],
      ['小明', '飲み物は？', 'Nomimono wa?', 'Minumannya?'],
      ['Ana', '水をください。', 'Mizu o kudasai.', 'Tolong beri air.'],
      ['小明', 'わたしは寿司とお茶です。', 'Watashi wa sushi to ocha desu.', 'Saya sushi dan teh.'],
      ['Ana', 'いただきます！', 'Itadakimasu!', 'Selamat makan!'],
    ],
  },
  {
    id: 'ulang-tahun',
    title: 'Hari Ulang Tahun',
    subtitle: 'Bab 4 · Ana bertanya hari dan tanggal.',
    level: 'Bab 4',
    char: '日',
    accent: 'plum',
    lines: [
      ['小明', '今日は何月何日ですか？', 'Kyō wa nangatsu nannichi desu ka?', 'Hari ini tanggal berapa?'],
      ['Ana', '今日は九月一号です。', 'Kyō wa kugatsu tsuitachi desu.', 'Hari ini tanggal 1 September.'],
      ['小明', '何曜日ですか？', 'Nan yōbi desu ka?', 'Hari apa?'],
      ['Ana', '月曜日です。今日は誕生日です！', 'Getsuyōbi desu. Kyō wa tanjōbi desu!', 'Hari Senin. Hari ini ulang tahun saya!'],
      ['小明', 'おめでとう！夜は食事しましょう。', 'Omedetō! Yoru wa shokuji shimashō.', 'Selamat! Nanti malam kita makan bersama.'],
      ['Ana', 'ありがとうございます！', 'Arigatō gozaimasu!', 'Terima kasih!'],
    ],
  },
];

for (const story of stories) {
  story.lines = story.lines.map((row) => ({
    speaker: row[0],
    hanzi: row[1],
    pinyin: row[2],
    meaning: row[3],
  }));
}

export function getStory(id) {
  return stories.find((story) => story.id === id) ?? null;
}
PY