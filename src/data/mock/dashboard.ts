export interface SppChartPoint {
  bulan: string;
  nominal: number;
  highlight?: boolean;
}

export interface UnpaidSppItem {
  id: string;
  namaMurid: string;
  kelas: string;
  nominal: number;
  status: 'belumBayar' | 'terlambat';
  keterangan: string;
}

export interface AdminDashboardData {
  namaSapaan: string;
  jumlahMurid: number;
  jumlahGuru: number;
  jumlahWali: number;
  bulanLabel: string;
  pemasukanBulanIni: number;
  grafikSpp: SppChartPoint[];
  totalTabungan: number;
  penarikanBulanIni: number;
  periodeSpp: string;
  daftarSppBelumBayar: UnpaidSppItem[];
}

export interface GuruScheduleItem {
  id: string;
  waktu: string;
  kegiatan: string;
  tone: 'amber' | 'blue';
}

export interface GuruAttentionItem {
  id: string;
  namaMurid: string;
  keterangan: string;
  status: 'sakit' | 'izin' | 'alpa';
}

export interface GuruDashboardData {
  namaSapaan: string;
  namaKelas: string;
  totalMurid: number;
  hadir: number;
  izin: number;
  sakit: number;
  alpa: number;
  tanggalHariIni: string;
  jadwalHariIni: GuruScheduleItem[];
  perluPerhatian: GuruAttentionItem[];
  pengumumanTerbaru: {
    judul: string;
    detail: string;
  } | null;
}

export interface WaliChildSummary {
  id: string;
  inisial: string;
  nama: string;
  kelas: string;
  saldoTabungan: number;
  periodeSpp: string;
  statusSpp: 'lunas' | 'belumBayar' | 'terlambat';
  hadirMingguIni: number;
  totalHariAktif: number;
  kehadiranHarian: {
    hari: string;
    status: 'hadir' | 'belum';
  }[];
  perkembanganTerbaru: {
    catatan: string;
    oleh: string;
    waktu: string;
  };
}

export interface WaliDashboardData {
  namaSapaan: string;
  anakTerhubung: WaliChildSummary[];
  pengumuman: {
    judul: string;
    ringkasan: string;
  } | null;
  galeriTerbaru: {
    judul: string;
    jumlahFoto: number;
  } | null;
}

export const MOCK_ADMIN_DASHBOARD: AdminDashboardData = {
  namaSapaan: 'Ibu Kepala Sekolah',
  jumlahMurid: 48,
  jumlahGuru: 6,
  jumlahWali: 44,
  bulanLabel: 'Des',
  pemasukanBulanIni: 14400000,
  grafikSpp: [
    { bulan: 'Jul', nominal: 9200000 },
    { bulan: 'Agu', nominal: 11800000 },
    { bulan: 'Sep', nominal: 10500000 },
    { bulan: 'Okt', nominal: 12400000 },
    { bulan: 'Nov', nominal: 11200000 },
    { bulan: 'Des', nominal: 14400000, highlight: true },
  ],
  totalTabungan: 18450000,
  penarikanBulanIni: 2100000,
  periodeSpp: 'Des 2026',
  daftarSppBelumBayar: [
    {
      id: 'spp-1',
      namaMurid: 'Budi Santoso',
      kelas: 'Kel. A',
      nominal: 350000,
      status: 'belumBayar',
      keterangan: 'Jatuh tempo 10 Des',
    },
    {
      id: 'spp-2',
      namaMurid: 'Siti Zahra',
      kelas: 'Kel. B',
      nominal: 350000,
      status: 'terlambat',
      keterangan: 'Terlambat 2 hari',
    },
  ],
};

export const MOCK_GURU_DASHBOARD: GuruDashboardData = {
  namaSapaan: 'Ibu Siti Aminah',
  namaKelas: 'Kelompok B (5-6 Thn)',
  totalMurid: 16,
  hadir: 13,
  izin: 1,
  sakit: 1,
  alpa: 1,
  tanggalHariIni: '2026-12-02',
  jadwalHariIni: [
    {
      id: 'jdw-1',
      waktu: '08.00',
      kegiatan: 'Senam Pagi & Doa Bersama',
      tone: 'amber',
    },
    {
      id: 'jdw-2',
      waktu: '09.15',
      kegiatan: 'Sentra Balok & Mengenal Warna',
      tone: 'blue',
    },
  ],
  perluPerhatian: [
    {
      id: 'att-1',
      namaMurid: 'Rafi Pratama',
      keterangan: 'Sakit demam • Surat izin wali diterima',
      status: 'sakit',
    },
  ],
  pengumumanTerbaru: {
    judul: 'Rapat Evaluasi Semester Ganjil',
    detail: 'Kamis, 3 Des 2026 • 13.00 WIB di Ruang Guru',
  },
};

export const MOCK_WALI_DASHBOARD: WaliDashboardData = {
  namaSapaan: 'Ibu Ratna Sari',
  anakTerhubung: [
    {
      id: 'anak-1',
      inisial: 'AP',
      nama: 'Aisyah Putri Rahma',
      kelas: 'Kelompok B',
      saldoTabungan: 425000,
      periodeSpp: 'Des 2026',
      statusSpp: 'lunas',
      hadirMingguIni: 3,
      totalHariAktif: 3,
      kehadiranHarian: [
        { hari: 'Sen', status: 'hadir' },
        { hari: 'Sel', status: 'hadir' },
        { hari: 'Rab', status: 'hadir' },
        { hari: 'Kam', status: 'belum' },
        { hari: 'Jum', status: 'belum' },
      ],
      perkembanganTerbaru: {
        catatan:
          'Ananda antusias menyusun balok warna dan hafal doa pagi dengan lancar',
        oleh: 'Bu Siti',
        waktu: 'Hari ini',
      },
    },
    {
      id: 'anak-2',
      inisial: 'MR',
      nama: 'Muhammad Rizky',
      kelas: 'Kelompok A',
      saldoTabungan: 280000,
      periodeSpp: 'Des 2026',
      statusSpp: 'belumBayar',
      hadirMingguIni: 2,
      totalHariAktif: 3,
      kehadiranHarian: [
        { hari: 'Sen', status: 'hadir' },
        { hari: 'Sel', status: 'hadir' },
        { hari: 'Rab', status: 'belum' },
        { hari: 'Kam', status: 'belum' },
        { hari: 'Jum', status: 'belum' },
      ],
      perkembanganTerbaru: {
        catatan:
          'Ananda mulai percaya diri bercerita di depan teman-teman kelompok',
        oleh: 'Bu Rina',
        waktu: 'Kemarin',
      },
    },
  ],
  pengumuman: {
    judul: 'Pentas Seni Jumat',
    ringkasan: 'Bawa krayon & seragam olahraga',
  },
  galeriTerbaru: {
    judul: 'Mewarnai Ceria',
    jumlahFoto: 4,
  },
};
