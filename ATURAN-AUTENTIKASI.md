# Aturan autentikasi dan akun

## Role
Admin, Guru, Wali Murid.

## Pendaftaran wali murid
- Tidak memakai OTP.
- Admin menginput data murid terlebih dahulu. Wali murid hanya bisa mendaftar kalau NIS dan tanggal lahir anak cocok dengan data murid di database.
- Kalau tidak cocok, tampilkan pesan umum ("Data tidak cocok. Periksa kembali atau hubungi sekolah") tanpa menyebut bagian mana yang salah.
- Satu murid maksimal punya 2 akun wali. NIS yang sudah punya akun aktif tidak bisa didaftarkan lagi tanpa persetujuan admin.
- Akun yang lolos berstatus pending sampai admin menyetujui. Pendaftar yang tidak diproses dalam 7 hari kedaluwarsa otomatis.
- Admin bisa Setujui, Tolak, atau Tolak & blokir.

## Pembatasan
- Batasi percobaan pendaftaran per perangkat/IP (contoh: 3 per jam) dengan jeda yang bertambah setelah gagal berulang.
- Login gagal 5 kali: akun dikunci 15 menit.
- Password minimal 8 karakter.

## Lupa password
Reset dilakukan oleh admin sekolah (membuat password sementara). Pengguna diminta mengganti password saat login pertama setelah reset.

## Keamanan (wajib di sisi server)
Semua aturan di atas (pencocokan data, pembatasan percobaan, status akun, akses per role) harus ditegakkan di sisi server (aturan database dan fungsi server), bukan hanya di aplikasi. Jangan mengandalkan pengecekan di sisi aplikasi saja.

## Catatan
CAPTCHA tidak dipakai dulu. Ditambahkan nanti hanya kalau terbukti masih ada spam.
