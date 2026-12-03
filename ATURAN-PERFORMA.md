# Aturan performa (target: HP Android kelas menengah ke bawah, RAM 2-4 GB)

## Prinsip
- Ringan dan cepat lebih penting daripada efek visual. Tampilan tetap hangat dan ramah, tapi dicapai dengan warna, bentuk, dan spacing, bukan dengan aset berat.
- Jangan menambah library baru tanpa alasan jelas. Sebelum memasang paket, tulis alasannya dan cek apakah bisa dikerjakan dengan yang sudah ada. Hindari library besar (moment, lodash penuh, UI kit raksasa).

## Daftar dan data
- Semua daftar panjang (murid, transaksi, SPP, notifikasi) memakai FlatList atau FlashList, jangan ScrollView + map.
- Beri keyExtractor stabil, pakai React.memo pada item daftar, dan useCallback/useMemo hanya di tempat yang terbukti perlu.
- Ambil data dengan paginasi (maksimal 20 item per halaman) dan infinite scroll. Jangan ambil semua data sekaligus.
- Simpan hasil data di cache (misalnya TanStack Query) agar tidak mengambil ulang tiap pindah layar.
- Debounce kolom pencarian (300 ms).

## Gambar dan aset
- Pakai expo-image dengan caching. Semua gambar punya ukuran tetap dan resolusi sesuai kebutuhan, jangan memuat gambar besar untuk tampilan kecil.
- Ilustrasi dan ikon memakai vektor (SVG) atau bentuk dari komponen, bukan PNG besar. Satu set ikon saja.
- Galeri: tampilkan thumbnail kecil di daftar, gambar penuh hanya saat dibuka.
- Total aset di folder assets harus ringan. Kompres gambar (WebP bila bisa).

## Font
- Maksimal 2 keluarga font, dan hanya bobot yang dipakai (misalnya Regular dan Bold). Jangan memuat semua bobot.

## Animasi dan render
- Animasi sederhana dan singkat, jalankan di thread native (react-native-reanimated atau Animated dengan useNativeDriver). Jangan animasi yang memengaruhi layout pada daftar.
- Hindari shadow berlebihan di banyak item sekaligus pada daftar (mahal di Android). Pakai elevation ringan atau border tipis.
- Hindari fungsi anonim dan objek style inline yang dibuat ulang di setiap render pada komponen daftar.
- Pakai StyleSheet.create, bukan style inline berantai.

## Struktur dan memori
- Pakai lazy loading untuk layar berat (galeri, laporan, grafik).
- Bersihkan listener, timer, dan subscription saat komponen dilepas.
- Grafik: pakai library ringan atau gambar dengan SVG sederhana. Jangan memuat library grafik besar untuk satu chart kecil.

## Jaringan
- Tampilkan skeleton loading, bukan layar kosong.
- Tangani koneksi lambat/putus: timeout jelas, pesan error ramah, tombol coba lagi.
- Kompres gambar sebelum diunggah (bukti pembayaran, foto profil) ke maksimal sekitar 1 MB.

## Aksesibilitas dan kenyamanan
- Target sentuh minimal 44x44, ukuran teks mengikuti pengaturan sistem, kontras warna cukup.
- Mendukung layar kecil (360 px lebar) tanpa teks terpotong.

## Pemeriksaan di setiap tahap
Setelah selesai tiap tahap, laporkan: library baru yang ditambahkan (dan alasannya), potensi masalah performa yang kamu lihat, dan ukuran perubahan pada aset.
