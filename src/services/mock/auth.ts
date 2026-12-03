import {
  MOCK_ACCOUNTS,
  MOCK_STUDENTS,
  type AccountStatus,
  type MockAccountRecord,
  type UserRole,
} from '@/data/mock/auth';

export type { AccountStatus, UserRole };

export interface AuthUser {
  id: string;
  nama: string;
  phone: string;
  role: UserRole;
  status: AccountStatus;
  linkedNis?: string;
  assignedClass?: 'Kelompok Bermain' | 'Kelompok A' | 'Kelompok B';
  mustChangePassword?: boolean;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface RegisterPayload {
  nama: string;
  phone: string;
  password: string;
  nis: string;
  tanggalLahir: Date;
}

export interface RegisterSuccessData {
  nama: string;
  studentName: string;
  studentClass: string;
  nis: string;
  status: 'pending';
}

export interface ResetPasswordPayload {
  identifier: string;
}

export type AuthErrorCode =
  | 'INVALID_CREDENTIALS'
  | 'ACCOUNT_LOCKED'
  | 'ACCOUNT_PENDING'
  | 'ACCOUNT_BLOCKED'
  | 'DATA_MISMATCH'
  | 'TOO_MANY_ATTEMPTS'
  | 'MAX_GUARDIANS_REACHED'
  | 'PHONE_ALREADY_USED'
  | 'ADMIN_RESET_REQUIRED';

export type AuthResult<T> =
  | { ok: true; data: T }
  | { ok: false; code: AuthErrorCode; message: string };

export interface AuthService {
  login(payload: LoginPayload): Promise<AuthResult<AuthUser>>;
  register(payload: RegisterPayload): Promise<AuthResult<RegisterSuccessData>>;
  logout(): Promise<void>;
  resetPassword(
    payload: ResetPasswordPayload
  ): Promise<AuthResult<{ message: string }>>;
  getSession(): Promise<AuthUser | null>;
}

const LOCK_DURATION_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 5;
const MAX_REGISTER_ATTEMPTS_PER_HOUR = 3;

let currentSession: AuthUser | null = null;
const registerAttempts: number[] = [];

function normalizePhone(raw: string): string {
  const digits = raw.replace(/[\s-]/g, '');
  if (digits.startsWith('+62')) {
    return '0' + digits.slice(3);
  }
  return digits;
}

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toAuthUser(acc: MockAccountRecord): AuthUser {
  return {
    id: acc.id,
    nama: acc.nama,
    phone: acc.phone,
    role: acc.role,
    status: acc.status,
    linkedNis: acc.linkedNis,
    assignedClass: acc.assignedClass,
    mustChangePassword: acc.mustChangePassword,
  };
}

/**
 * Simulasi layanan autentikasi berbasis data contoh.
 * CATATAN KEAMANAN: Saat integrasi backend, seluruh aturan pencocokan data,
 * status akun, pembatasan percobaan, dan penguncian WAJIB ditegakkan di server.
 */
export const mockAuthService: AuthService = {
  async login(payload) {
    const idNorm = normalizePhone(payload.identifier.trim().toLowerCase());
    const acc = MOCK_ACCOUNTS.find(
      (a) =>
        a.identifier.toLowerCase() === idNorm ||
        normalizePhone(a.phone) === idNorm
    );

    if (!acc) {
      return {
        ok: false,
        code: 'INVALID_CREDENTIALS',
        message: 'Nomor HP/email atau kata sandi salah.',
      };
    }

    if (acc.lockedUntil && acc.lockedUntil > Date.now()) {
      return {
        ok: false,
        code: 'ACCOUNT_LOCKED',
        message:
          'Akun dikunci sementara karena terlalu banyak percobaan. Coba lagi dalam 15 menit.',
      };
    }

    if (acc.password !== payload.password) {
      acc.failedAttempts += 1;
      if (acc.failedAttempts >= MAX_LOGIN_ATTEMPTS) {
        acc.lockedUntil = Date.now() + LOCK_DURATION_MS;
        return {
          ok: false,
          code: 'ACCOUNT_LOCKED',
          message:
            'Akun dikunci sementara karena terlalu banyak percobaan. Coba lagi dalam 15 menit.',
        };
      }
      return {
        ok: false,
        code: 'INVALID_CREDENTIALS',
        message: 'Nomor HP/email atau kata sandi salah.',
      };
    }

    acc.failedAttempts = 0;
    acc.lockedUntil = undefined;

    if (acc.status === 'pending') {
      return {
        ok: false,
        code: 'ACCOUNT_PENDING',
        message:
          'Akun menunggu persetujuan admin sekolah. Silakan tunggu konfirmasi dari pihak sekolah.',
      };
    }

    if (acc.status === 'blocked' || acc.status === 'rejected') {
      return {
        ok: false,
        code: 'ACCOUNT_BLOCKED',
        message: 'Akun tidak aktif. Silakan hubungi admin sekolah.',
      };
    }

    currentSession = toAuthUser(acc);
    return { ok: true, data: currentSession };
  },

  async register(payload) {
    const now = Date.now();
    const oneHourAgo = now - 60 * 60 * 1000;
    while (registerAttempts.length > 0 && registerAttempts[0] < oneHourAgo) {
      registerAttempts.shift();
    }

    if (registerAttempts.length >= MAX_REGISTER_ATTEMPTS_PER_HOUR) {
      return {
        ok: false,
        code: 'TOO_MANY_ATTEMPTS',
        message: 'Terlalu banyak percobaan, coba lagi 15 menit lagi.',
      };
    }

    registerAttempts.push(now);

    const nisTrim = payload.nis.trim();
    const dobKey = toDateKey(payload.tanggalLahir);
    const student = MOCK_STUDENTS.find(
      (s) => s.nis === nisTrim && s.tanggalLahir === dobKey
    );

    if (!student) {
      return {
        ok: false,
        code: 'DATA_MISMATCH',
        message: 'Data tidak cocok. Periksa kembali atau hubungi sekolah.',
      };
    }

    if (student.waliAktifCount >= 2) {
      return {
        ok: false,
        code: 'MAX_GUARDIANS_REACHED',
        message: 'Data tidak cocok. Periksa kembali atau hubungi sekolah.',
      };
    }

    const phoneNorm = normalizePhone(payload.phone);
    const phoneExists = MOCK_ACCOUNTS.some(
      (a) => normalizePhone(a.phone) === phoneNorm
    );
    if (phoneExists) {
      return {
        ok: false,
        code: 'PHONE_ALREADY_USED',
        message: 'Nomor HP sudah terdaftar. Silakan masuk atau hubungi sekolah.',
      };
    }

    MOCK_ACCOUNTS.push({
      id: `usr-wali-${MOCK_ACCOUNTS.length + 1}`,
      nama: payload.nama.trim(),
      identifier: phoneNorm,
      phone: phoneNorm,
      password: payload.password,
      role: 'wali',
      status: 'pending',
      linkedNis: student.nis,
      failedAttempts: 0,
    });

    return {
      ok: true,
      data: {
        nama: payload.nama.trim(),
        studentName: student.nama,
        studentClass: student.kelas,
        nis: student.nis,
        status: 'pending',
      },
    };
  },

  async logout() {
    currentSession = null;
  },

  async resetPassword() {
    return {
      ok: false,
      code: 'ADMIN_RESET_REQUIRED',
      message:
        'Pengaturan ulang kata sandi dilakukan oleh admin sekolah. Silakan hubungi sekolah.',
    };
  },

  async getSession() {
    return currentSession;
  },
};
