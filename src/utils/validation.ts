/**
 * Validasi formulir di sisi aplikasi untuk umpan balik cepat ke pengguna.
 * CATATAN KEAMANAN: Validasi yang sebenarnya WAJIB ditegakkan juga di sisi server.
 */

export function validateRequired(value: string, fieldName: string): string {
  if (!value.trim()) {
    return `${fieldName} wajib diisi.`;
  }
  return '';
}

export function validatePhone(value: string): string {
  const cleaned = value.trim().replace(/[\s-]/g, '');
  if (!cleaned) {
    return 'Nomor HP wajib diisi.';
  }
  if (!/^(08|\+628)\d{8,12}$/.test(cleaned)) {
    return 'Format nomor HP tidak valid (contoh: 081234567890).';
  }
  return '';
}

export function validatePassword(value: string): string {
  if (!value) {
    return 'Kata sandi wajib diisi.';
  }
  if (value.length < 8) {
    return 'Kata sandi minimal 8 karakter.';
  }
  return '';
}

export function validateNis(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'NIS murid wajib diisi.';
  }
  if (!/^\d{8}$/.test(trimmed)) {
    return 'NIS harus berupa 8 digit angka.';
  }
  return '';
}
