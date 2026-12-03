import { mockMuridService, type MuridService } from '@/services/mock/murid';

export type {
  ListStudentsParams,
  MuridResult,
  MuridService,
  PaginatedStudents,
  StudentClass,
  StudentFormPayload,
  StudentGender,
  StudentRecord,
  StudentStatus,
} from '@/services/mock/murid';

/**
 * Titik masuk layanan data murid.
 * Ganti implementasi di sini saat backend sungguhan siap.
 */
export const muridService: MuridService = mockMuridService;
