# Jepang Dasar

Aplikasi web statis untuk belajar bahasa Jepang dari nol. Materi berbahasa Indonesia, latihan menulis Kana (Hiragana & Katakana) dan Kanji di layar sentuh dengan panduan tebalkan, dan kuis kosakata.

Tidak ada server atau basis data. Semua progres belajar disimpan di `localStorage` perangkat pengguna.

## Fitur

- **Menu bawah bergaya aplikasi ponsel**: Belajar, Ulangi, Cerita, dan Profil.
- **Alur belajar bertahap**: kursus aksara (Hiragana & Katakana) dulu, lalu bab berisi pelajaran pendek, dan tiap bab ditutup dengan **Pit stop** (satu bab cerita, satu latihan bicara, dan ulangan kosakata lama).
- **8 pelajaran**: Hiragana, Katakana, Sapaan Pertama, Keluarga & Teman, Angka 1–10, Makan & Minum, Waktu & Sehari-hari, Hari & Tanggal.
- **Kosakata** dengan romaji, arti, contoh kalimat, terjemahan, dan tombol pelafalan.
- **Peta bunyi**: tabel hiragana dan katakana untuk pelajaran aksara.
- **Latihan bicara**: setiap pelajaran dan setiap Pit stop menampilkan satu frasa untuk diucapkan, lengkap dengan contoh suara dan tombol tanda selesai manual.
- **Tulis Kana & Kanji**: 109 karakter (92 kana + 17 kanji) dengan data goresan yang disimpan lokal.
  - Mode **Tebalkan**: garis bayangan karakter tetap terlihat sebagai panduan.
  - Mode **Uji ingatan**: garis bantuan disembunyikan.
- **Kuis kilat**: 10 soal acak tentang arti, romaji, dan bentuk karakter.
- **Progres belajar**: pelajaran selesai, karakter dikuasai, XP, skor terbaik kuis, dan runtunan hari belajar.
- **Tampilan responsif** untuk ponsel, tablet, dan desktop.
- **Siap GitHub Pages** dengan alamat relatif (`base: './'`).

## Menjalankan di komputer

Prasyarat: Node.js `20.19+` atau `22.12+` (disarankan versi 24) dan npm.

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://127.0.0.1:5173`.

Untuk mencoba hasil produksi:

```bash
npm run build
npm run preview
```

## Publikasi ke GitHub Pages

Branch `main` berisi kode sumber. Branch `gh-pages` berisi hasil build.

### Memperbarui situs

```bash
npm run build
TMP=$(mktemp -d)
cp -r dist/. "$TMP/"
cd "$TMP"
git init -b gh-pages
git add -A
git commit -m "Bangun situs"
git push -f https://github.com/gurukayarayaid/jepang-dasar.git gh-pages
```

## Mengubah materi

- **Pelajaran, bab (`units` berisi `lessonIds` dan `pitStop`), cerita (`stories`), kosakata, frasa latihan bicara (`speaking`), peta bunyi (`soundBoard`), dan daftar karakter** ada di `src/data.js`.
- **Data goresan karakter** ada di `public/hanzi-data/{karakter}.json`.
- **Tampilan** ada di `src/styles.css` dan file-file di `src/views/`.
- **Progres dan XP** diatur di `src/store.js`.

## Catatan

- Navigasi memakai hash (`#/belajar`, `#/ulangi`, `#/cerita`, `#/profil`, `#/materi`, `#/materi/{id}`, `#/cerita/{id}`, `#/tulis`, `#/kuis`).
- **Latihan bicara** dan **Pit stop** tidak merekam atau memeriksa suara. Pengguna mendengar contoh, mengucapkan frasa, lalu menekan tombol tanda selesai sendiri.
- **Pelafalan** memakai Web Speech API bawaan browser (`speechSynthesis`, bahasa `ja-JP`). Kualitas dan ketersediaan suara Jepang bergantung pada browser dan suara yang terpasang di perangkat.

## Kredit dan lisensi pihak ketiga

- [Hanzi Writer](https://hanziwriter.org/) oleh David Chanin — lisensi MIT.
- Data goresan karakter berasal dari [hanzi-writer-data-youyin](https://github.com/MadLadSquad/hanzi-writer-data-youyin) (gabungan data AnimCJK dan Make Me a Hanzi) — lisensi Arphic Public License / LGPL-3.0.
PY