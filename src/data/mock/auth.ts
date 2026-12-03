export type UserRole = 'admin' | 'guru' | 'wali';

export type AccountStatus = 'active' | 'pending' | 'rejected' | 'blocked';

export interface MockStudentRecord {
  nis: string;
  nama: string;
  kelas: string;
  /** Format YYYY-MM-DD */
  tanggalLahir: string;
  waliAktifCount: number;
}

export interface MockAccountRecord {
  id: string;
  nama: string;
  identifier: string;
  phone: string;
  password: string;
  role: UserRole;
  status: AccountStatus;
  linkedNis?: string;
  failedAttempts: number;
  lockedUntil?: number;
  mustChangePassword?: boolean;
}

export const MOCK_STUDENTS: MockStudentRecord[] = [
  {
    nis: '20260104',
    nama: 'Aisyah Putri Rahma',
    kelas: 'Kelompok B',
    tanggalLahir: '2021-05-14',
    waliAktifCount: 1,
  },
  {
    nis: '20260089',
    nama: 'Muhammad Rizky',
    kelas: 'Kelompok A',
    tanggalLahir: '2022-02-10',
    waliAktifCount: 0,
  },
  {
    nis: '20260112',
    nama: 'Siti Zahra',
    kelas: 'Kelompok B',
    tanggalLahir: '2021-08-23',
    waliAktifCount: 2,
  },
];

export const MOCK_ACCOUNTS: MockAccountRecord[] = [
  {
    id: 'usr-admin-1',
    nama: 'Ibu Kepala Sekolah',
    identifier: 'admin@sekolah.id',
    phone: '081100000001',
    password: 'admin1234',
    role: 'admin',
    status: 'active',
    failedAttempts: 0,
  },
  {
    id: 'usr-guru-1',
    nama: 'Ibu Siti Aminah',
    identifier: 'guru@sekolah.id',
    phone: '081200000002',
    password: 'guru12345',
    role: 'guru',
    status: 'active',
    failedAttempts: 0,
  },
  {
    id: 'usr-wali-1',
    nama: 'Ibu Ratna Sari',
    identifier: 'ratna.sari@email.com',
    phone: '081234567890',
    password: 'wali12345',
    role: 'wali',
    status: 'active',
    linkedNis: '20260104',
    failedAttempts: 0,
  },
  {
    id: 'usr-wali-pending',
    nama: 'Bapak Ahmad Fauzi',
    identifier: '081398765432',
    phone: '081398765432',
    password: 'wali12345',
    role: 'wali',
    status: 'pending',
    linkedNis: '20260089',
    failedAttempts: 0,
  },
  {
    id: 'usr-wali-locked',
    nama: 'Ibu Dewi Lestari',
    identifier: '081500000005',
    phone: '081500000005',
    password: 'wali12345',
    role: 'wali',
    status: 'active',
    linkedNis: '20260104',
    failedAttempts: 5,
    lockedUntil: Date.now() + 15 * 60 * 1000,
  },
];
