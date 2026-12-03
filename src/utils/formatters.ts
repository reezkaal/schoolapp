const HARI_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
] as const;

const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

const BULAN_SINGKAT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
] as const;

/**
 * Format angka menjadi Rupiah, contoh: 250000 -> "Rp 250.000".
 * Dibuat manual tanpa Intl atau library eksternal agar konsisten di Android.
 */
export function formatRupiah(amount: number): string {
  const negative = amount < 0;
  const rounded = Math.abs(Math.round(amount));
  const raw = String(rounded);
  let grouped = '';
  for (let i = 0; i < raw.length; i += 1) {
    const posFromRight = raw.length - i;
    if (i > 0 && posFromRight % 3 === 0) {
      grouped += '.';
    }
    grouped += raw[i];
  }
  return `${negative ? '-Rp ' : 'Rp '}${grouped}`;
}

/**
 * Format tanggal ke bahasa Indonesia, contoh: "02 Desember 2026"
 * atau dengan hari: "Rabu, 2 Des 2026".
 */
export function formatTanggalIndo(
  input: Date | string,
  options?: { withDay?: boolean; shortMonth?: boolean }
): string {
  const date = typeof input === 'string' ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return '';

  const dayNum = date.getDate();
  const dayStr = options?.withDay
    ? String(dayNum)
    : String(dayNum).padStart(2, '0');
  const monthList = options?.shortMonth ? BULAN_SINGKAT_ID : BULAN_ID;
  const monthStr = monthList[date.getMonth()];
  const yearStr = date.getFullYear();

  if (options?.withDay) {
    const dayName = HARI_ID[date.getDay()];
    return `${dayName}, ${dayStr} ${monthStr} ${yearStr}`;
  }
  return `${dayStr} ${monthStr} ${yearStr}`;
}
