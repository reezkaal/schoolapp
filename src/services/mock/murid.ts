import {
  MOCK_STUDENTS_DB,
  type StudentClass,
  type StudentGender,
  type StudentRecord,
  type StudentStatus,
} from '@/data/mock/students';

export type { StudentClass, StudentGender, StudentRecord, StudentStatus };

export interface ListStudentsParams {
  page: number;
  pageSize?: number;
  query?: string;
  kelas?: 'all' | StudentClass;
  status?: 'all' | StudentStatus;
  /** Pembatasan baca saja untuk Guru (kelasnya) atau Wali (daftar NIS anak) */
  onlyClass?: StudentClass;
  onlyNisList?: readonly string[];
}

export interface PaginatedStudents {
  items: StudentRecord[];
  total: number;
  totalAll: number;
  page: number;
  hasMore: boolean;
}

export interface StudentFormPayload {
  nis: string;
  nama: string;
  kelas: StudentClass;
  jenisKelamin: StudentGender;
  tanggalLahir: string;
  alamat: string;
  namaWali: string;
  noHpWali: string;
  catatanKesehatan: string;
  fotoUri?: string;
}

export type MuridResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

export interface MuridService {
  listStudents(
    params: ListStudentsParams
  ): Promise<MuridResult<PaginatedStudents>>;
  getStudentById(id: string): Promise<MuridResult<StudentRecord>>;
  createStudent(
    payload: StudentFormPayload
  ): Promise<MuridResult<StudentRecord>>;
  updateStudent(
    id: string,
    payload: StudentFormPayload
  ): Promise<MuridResult<StudentRecord>>;
  deleteStudent(
    id: string
  ): Promise<
    MuridResult<{ action: 'deactivated' | 'deleted'; message: string }>
  >;
}

const DEFAULT_PAGE_SIZE = 20;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const mockMuridService: MuridService = {
  async listStudents(params) {
    await delay(140);
    const pageSize = Math.min(params.pageSize ?? DEFAULT_PAGE_SIZE, 20);
    const page = Math.max(1, params.page);

    let scoped = [...MOCK_STUDENTS_DB];
    if (params.onlyClass) {
      scoped = scoped.filter((s) => s.kelas === params.onlyClass);
    }
    if (params.onlyNisList && params.onlyNisList.length > 0) {
      const set = new Set(params.onlyNisList);
      scoped = scoped.filter((s) => set.has(s.nis));
    }

    const totalAll = scoped.length;
    const q = params.query?.trim().toLowerCase() ?? '';

    const filtered = scoped.filter((s) => {
      if (params.kelas && params.kelas !== 'all' && s.kelas !== params.kelas) {
        return false;
      }
      if (
        params.status &&
        params.status !== 'all' &&
        s.status !== params.status
      ) {
        return false;
      }
      if (q) {
        return (
          s.nama.toLowerCase().includes(q) || s.nis.toLowerCase().includes(q)
        );
      }
      return true;
    });

    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return {
      ok: true,
      data: {
        items,
        total: filtered.length,
        totalAll,
        page,
        hasMore: start + items.length < filtered.length,
      },
    };
  },

  async getStudentById(id) {
    await delay(100);
    const found = MOCK_STUDENTS_DB.find((s) => s.id === id);
    if (!found) {
      return { ok: false, message: 'Data murid tidak ditemukan.' };
    }
    return { ok: true, data: { ...found } };
  },

  async createStudent(payload) {
    await delay(180);
    const nisClean = payload.nis.trim();
    const duplicate = MOCK_STUDENTS_DB.some((s) => s.nis === nisClean);
    if (duplicate) {
      return {
        ok: false,
        message: 'NIS sudah terdaftar pada murid lain.',
      };
    }

    const newRecord: StudentRecord = {
      id: `mrd-${Date.now()}`,
      nis: nisClean,
      nama: payload.nama.trim(),
      kelas: payload.kelas,
      jenisKelamin: payload.jenisKelamin,
      tanggalLahir: payload.tanggalLahir,
      alamat: payload.alamat.trim(),
      namaWali: payload.namaWali.trim(),
      hubunganWali: 'Wali Murid',
      noHpWali: payload.noHpWali.trim(),
      catatanKesehatan:
        payload.catatanKesehatan.trim() || 'Tidak ada catatan khusus',
      status: 'aktif',
      fotoUri: payload.fotoUri,
      saldoTabungan: 0,
      hasSppHistory: false,
      sppStatusBulanIni: 'belumBayar',
      hadirBulanIni: 0,
      totalHariBulanIni: 0,
      perkembanganSingkat: 'Murid baru terdaftar.',
      waliAktifCount: 0,
    };

    MOCK_STUDENTS_DB.unshift(newRecord);
    return { ok: true, data: { ...newRecord } };
  },

  async updateStudent(id, payload) {
    await delay(180);
    const idx = MOCK_STUDENTS_DB.findIndex((s) => s.id === id);
    if (idx === -1) {
      return { ok: false, message: 'Data murid tidak ditemukan.' };
    }

    const nisClean = payload.nis.trim();
    const duplicate = MOCK_STUDENTS_DB.some(
      (s) => s.id !== id && s.nis === nisClean
    );
    if (duplicate) {
      return {
        ok: false,
        message: 'NIS sudah dipakai oleh murid lain.',
      };
    }

    const updated: StudentRecord = {
      ...MOCK_STUDENTS_DB[idx],
      nis: nisClean,
      nama: payload.nama.trim(),
      kelas: payload.kelas,
      jenisKelamin: payload.jenisKelamin,
      tanggalLahir: payload.tanggalLahir,
      alamat: payload.alamat.trim(),
      namaWali: payload.namaWali.trim(),
      noHpWali: payload.noHpWali.trim(),
      catatanKesehatan:
        payload.catatanKesehatan.trim() || 'Tidak ada catatan khusus',
      fotoUri: payload.fotoUri,
    };

    MOCK_STUDENTS_DB[idx] = updated;
    return { ok: true, data: { ...updated } };
  },

  async deleteStudent(id) {
    await delay(160);
    const idx = MOCK_STUDENTS_DB.findIndex((s) => s.id === id);
    if (idx === -1) {
      return { ok: false, message: 'Data murid tidak ditemukan.' };
    }

    const target = MOCK_STUDENTS_DB[idx];
    if (target.saldoTabungan > 0 || target.hasSppHistory) {
      MOCK_STUDENTS_DB[idx] = { ...target, status: 'nonaktif' };
      return {
        ok: true,
        data: {
          action: 'deactivated',
          message:
            'Murid memiliki riwayat tabungan atau SPP sehingga statusnya dinonaktifkan.',
        },
      };
    }

    MOCK_STUDENTS_DB.splice(idx, 1);
    return {
      ok: true,
      data: {
        action: 'deleted',
        message: 'Data murid berhasil dihapus.',
      },
    };
  },
};
