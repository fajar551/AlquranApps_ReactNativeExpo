# Robiah Quran by Fajar Habib Zaelani

Aplikasi Al-Quran digital yang dibangun dengan React Native dan Expo. Aplikasi ini menyediakan akses lengkap ke Al-Quran dengan fitur-fitur modern seperti pencarian, bookmark, dan audio.

## Fitur Utama

- 📖 **Daftar Lengkap Surah**: Semua 114 surah Al-Quran dengan informasi lengkap
- 🔍 **Pencarian Ayat**: Cari ayat berdasarkan kata kunci dalam bahasa Indonesia
- 🔖 **Bookmark**: Simpan ayat favorit untuk dibaca nanti
- 🔊 **Audio**: Putar audio ayat dengan qari terkenal
- 📱 **Responsive Design**: Tampilan yang optimal di berbagai ukuran layar
- 🌙 **Dark/Light Mode**: Dukungan tema gelap dan terang
- 🔄 **Offline Support**: Data tersimpan lokal untuk akses offline

## Teknologi yang Digunakan

- **React Native**: Framework utama untuk pengembangan aplikasi mobile
- **Expo**: Platform untuk pengembangan React Native yang cepat
- **TypeScript**: Untuk type safety dan pengembangan yang lebih baik
- **Expo Router**: Untuk navigasi antar halaman
- **AsyncStorage**: Untuk penyimpanan data lokal
- **Expo AV**: Untuk pemutaran audio
- **Axios**: Untuk HTTP requests ke API

## API yang Digunakan

Aplikasi menggunakan API Al-Quran dari [Quran API](https://api.quran.gading.dev) untuk mendapatkan data surah dan ayat.

## Instalasi

1. Clone repository ini:

```bash
git clone <repository-url>
cd alquran-digital
```

2. Install dependencies:

```bash
npm install
```

3. Jalankan aplikasi:

```bash
npm start
```

4. Scan QR code dengan Expo Go app atau tekan:
   - `a` untuk Android
   - `i` untuk iOS
   - `w` untuk web

## Struktur Proyek

```
alquran-digital/
├── app/                    # Halaman aplikasi (Expo Router)
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Halaman utama (Daftar Surah)
│   │   ├── explore.tsx    # Halaman Bookmark
│   │   └── _layout.tsx    # Layout tab
│   ├── surah/             # Halaman detail surah
│   │   └── [id].tsx       # Halaman surah dengan parameter dinamis
│   ├── search.tsx         # Halaman pencarian
│   └── _layout.tsx        # Layout utama
├── components/            # Komponen reusable
│   ├── SurahCard.tsx      # Card untuk menampilkan surah
│   ├── AyahCard.tsx       # Card untuk menampilkan ayat
│   └── SearchBar.tsx      # Komponen search bar
├── services/              # Service layer
│   ├── quranService.ts    # Service untuk API Al-Quran
│   ├── bookmarkService.ts # Service untuk bookmark
│   └── audioService.ts    # Service untuk audio
├── types/                 # Type definitions
│   └── quran.ts          # Interface untuk data Al-Quran
└── assets/               # Assets aplikasi
```

## Fitur Detail

### 1. Daftar Surah

- Menampilkan semua 114 surah Al-Quran
- Informasi lengkap: nama Arab, Latin, terjemahan, jumlah ayat
- Pencarian surah berdasarkan nama atau terjemahan
- Pull-to-refresh untuk memperbarui data

### 2. Detail Surah

- Menampilkan semua ayat dalam surah
- Teks Arab dengan terjemahan Indonesia
- Transliterasi untuk membantu membaca
- Tombol bookmark untuk menyimpan ayat
- Tombol audio untuk memutar ayat

### 3. Bookmark

- Daftar ayat yang telah disimpan
- Informasi surah dan nomor ayat
- Timestamp kapan ayat disimpan
- Kemampuan menghapus bookmark
- Navigasi langsung ke ayat yang di-bookmark

### 4. Pencarian

- Pencarian berdasarkan kata kunci
- Hasil pencarian dalam bahasa Indonesia
- Tampilan hasil yang rapi dengan informasi surah
- Loading state dan empty state

### 5. Audio

- Pemutaran audio ayat dengan qari Mishary Rashid Alafasy
- Kontrol play/pause
- Auto-stop saat ayat selesai
- Volume control

## Pengembangan

### Menambahkan Fitur Baru

1. **Fitur Juz**: Tambahkan halaman untuk menampilkan Al-Quran berdasarkan juz
2. **Tafsir**: Tambahkan tafsir ayat dari berbagai sumber
3. **Notifikasi**: Notifikasi untuk mengingatkan membaca Al-Quran
4. **Widget**: Widget untuk menampilkan ayat hari ini
5. **Sharing**: Fitur berbagi ayat ke media sosial

### Optimasi

1. **Caching**: Implementasi caching untuk data yang sering diakses
2. **Lazy Loading**: Load data secara bertahap untuk performa lebih baik
3. **Image Optimization**: Optimasi gambar dan icon
4. **Bundle Size**: Optimasi ukuran bundle aplikasi

## Kontribusi

Kontribusi sangat diterima! Silakan buat pull request atau laporkan issue jika menemukan bug atau ingin menambahkan fitur baru.

## Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file LICENSE untuk detail lebih lanjut.

## Kontak

Jika ada pertanyaan atau saran, silakan hubungi:

- Email: [email@example.com]
- GitHub: [username]

---

**Note**: Aplikasi ini dibuat untuk tujuan edukasi dan ibadah. Semua data Al-Quran diambil dari sumber yang terpercaya dan API yang resmi.
