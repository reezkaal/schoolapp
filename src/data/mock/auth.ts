import { MOCK_STUDENTS_DB } from '@/data/mock/students';

export type UserRole = 'admin' | 'guru' | 'wali';

export type AccountStatus = 'active' | 'pending' | 'rejected' | 'blocked';

export interface MockAccountRecord {
  id: string;
  nama: string;
  identifier: string;
  phone: string;
  password: string;
  role: UserRole;
  status: AccountStatus;
  linkedNis?: string;
  assignedClass?: 'Kelompok Bermain' | 'Kelompok A' | 'Kelompok B';
  failedAttempts: number;
  lockedUntil?: number;
  mustChangePassword?: boolean;
}

/**
 * Sumber data murid tetap satu dengan modul Data Murid (`MOCK_STUDENTS_DB`),
 * sehingga murid yang baru ditambah Admin langsung bisa dipakai mendaftar oleh Wali.
 */
export const MOCK_STUDENTS = MOCK_STUDENTS_DB;

export const MOCK_ACCOUNTS: MockAccountRecord[] = [
  {
    id: 'usr-admin-1',
    nama: 'Ibu Kepala Sekolah',
    identifier: 'admin@sekolah.id',
    phone: '081100000001',
    password: '12345678',
    role: 'admin',
    status: 'active',
    failedAttempts: 0,
  },
  {
    id: 'usr-guru-1',
    nama: 'Ibu Siti Aminah',
    identifier: 'guru@sekolah.id',
    phone: '081200000002',
    password: '12345678',
    role: 'guru',
    status: 'active',
    assignedClass: 'Kelompok B',
    failedAttempts: 0,
  },
  {
    id: 'usr-wali-1',
    nama: 'Ibu Ratna Sari',
    identifier: 'wali@sekolah.id',
    phone: '081234567890',
    password: '12345678',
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
