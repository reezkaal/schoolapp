import { mockAuthService, type AuthService } from '@/services/mock/auth';

export type {
  AccountStatus,
  AuthErrorCode,
  AuthResult,
  AuthService,
  AuthUser,
  LoginPayload,
  RegisterPayload,
  RegisterSuccessData,
  ResetPasswordPayload,
  UserRole,
} from '@/services/mock/auth';

/**
 * Titik masuk layanan autentikasi untuk seluruh layar.
 * Ganti implementasi di sini saat backend sungguhan siap.
 */
export const authService: AuthService = mockAuthService;
