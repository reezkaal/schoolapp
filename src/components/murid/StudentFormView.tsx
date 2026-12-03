import * as ImageManipulator from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';
import React, { useCallback, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBar, Button, Input } from '@/components';
import { type SelectOption } from '@/components/Input';
import { StudentAvatar } from '@/components/murid/StudentAvatar';
import {
  type StudentClass,
  type StudentFormPayload,
  type StudentGender,
  type StudentRecord,
} from '@/services/murid';
import { colors, fontFamilies, radius, spacing } from '@/theme';
import {
  validateNis,
  validatePhone,
  validateRequired,
} from '@/utils/validation';

const CLASS_OPTIONS: readonly SelectOption[] = [
  { label: 'Kelompok Bermain', value: 'Kelompok Bermain' },
  { label: 'Kelompok A', value: 'Kelompok A' },
  { label: 'Kelompok B', value: 'Kelompok B' },
];

const GENDER_OPTIONS: readonly SelectOption[] = [
  { label: 'Laki-laki', value: 'Laki-laki' },
  { label: 'Perempuan', value: 'Perempuan' },
];

function parseDateSafe(iso: string | undefined): Date | null {
  if (!iso) return null;
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface StudentFormViewProps {
  mode: 'create' | 'edit';
  initialStudent?: StudentRecord;
  onBack: () => void;
  onSubmit: (payload: StudentFormPayload) => Promise<{ ok: boolean; message?: string }>;
}

export function StudentFormView({
  mode,
  initialStudent,
  onBack,
  onSubmit,
}: StudentFormViewProps) {
  const [nis, setNis] = useState(initialStudent?.nis ?? '');
  const [kelas, setKelas] = useState<string>(
    initialStudent?.kelas ?? 'Kelompok B'
  );
  const [nama, setNama] = useState(initialStudent?.nama ?? '');
  const [jenisKelamin, setJenisKelamin] = useState<string>(
    initialStudent?.jenisKelamin ?? 'Perempuan'
  );
  const [tanggalLahir, setTanggalLahir] = useState<Date | null>(() =>
    parseDateSafe(initialStudent?.tanggalLahir)
  );
  const [alamat, setAlamat] = useState(initialStudent?.alamat ?? '');
  const [namaWali, setNamaWali] = useState(initialStudent?.namaWali ?? '');
  const [noHpWali, setNoHpWali] = useState(initialStudent?.noHpWali ?? '');
  const [catatanKesehatan, setCatatanKesehatan] = useState(
    initialStudent?.catatanKesehatan ?? ''
  );
  const [fotoUri, setFotoUri] = useState<string | undefined>(
    initialStudent?.fotoUri
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [pickingPhoto, setPickingPhoto] = useState(false);

  const handlePickPhoto = useCallback(async () => {
    setPickingPhoto(true);
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert(
          'Izin Galeri Diperlukan',
          'Aktifkan izin akses galeri foto pada pengaturan perangkat untuk mengunggah foto murid.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });

      if (result.canceled || !result.assets[0]) return;

      // Kompres dan perkecil lebar maksimal 800px agar ukuran file ringan (<= 1 MB)
      const compressed = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 800 } }],
        { compress: 0.7, format: ImageManipulator.SaveFormat.WEBP }
      );
      setFotoUri(compressed.uri);
    } catch {
      Alert.alert(
        'Gagal Memuat Foto',
        'Tidak dapat memproses foto yang dipilih. Silakan coba gambar lain.'
      );
    } finally {
      setPickingPhoto(false);
    }
  }, []);

  const handleSave = useCallback(async () => {
    const nextErrors: Record<string, string> = {};
    const nisErr = validateNis(nis);
    const namaErr = validateRequired(nama, 'Nama lengkap murid');
    const alamatErr = validateRequired(alamat, 'Alamat lengkap');
    const waliErr = validateRequired(namaWali, 'Nama wali');
    const hpErr = validatePhone(noHpWali);

    if (nisErr) nextErrors.nis = nisErr;
    if (namaErr) nextErrors.nama = namaErr;
    if (!tanggalLahir) nextErrors.tanggalLahir = 'Tanggal lahir wajib diisi.';
    if (alamatErr) nextErrors.alamat = alamatErr;
    if (waliErr) nextErrors.namaWali = waliErr;
    if (hpErr) nextErrors.noHpWali = hpErr;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (!tanggalLahir) return;

    setErrors({});
    setSubmitError(null);
    setSaving(true);

    try {
      const res = await onSubmit({
        nis,
        nama,
        kelas: kelas as StudentClass,
        jenisKelamin: jenisKelamin as StudentGender,
        tanggalLahir: toIsoDate(tanggalLahir),
        alamat,
        namaWali,
        noHpWali,
        catatanKesehatan,
        fotoUri,
      });

      if (!res.ok) {
        setSubmitError(res.message ?? 'Gagal menyimpan data murid.');
      }
    } finally {
      setSaving(false);
    }
  }, [
    nis,
    nama,
    kelas,
    jenisKelamin,
    tanggalLahir,
    alamat,
    namaWali,
    noHpWali,
    catatanKesehatan,
    fotoUri,
    onSubmit,
  ]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppBar
        title={mode === 'create' ? 'Tambah Murid' : 'Edit Murid'}
        onBack={onBack}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.photoRow}>
            <StudentAvatar
              nama={nama || 'Murid'}
              fotoUri={fotoUri}
              size={56}
              tone="teal"
            />
            <Button
              label={pickingPhoto ? 'Memproses...' : 'Unggah Foto Murid'}
              variant="ghost"
              size="md"
              loading={pickingPhoto}
              onPress={handlePickPhoto}
            />
          </View>

          <Input
            label="NIS *"
            placeholder="8 digit angka (contoh: 20260115)"
            keyboardType="number-pad"
            maxLength={8}
            value={nis}
            onChangeText={setNis}
            error={errors.nis}
          />

          <Input
            label="Kelas *"
            type="select"
            options={CLASS_OPTIONS}
            value={kelas}
            onChange={setKelas}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Nama Lengkap Murid *"
            placeholder="Contoh: Zahra Maulida"
            value={nama}
            onChangeText={setNama}
            error={errors.nama}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Jenis Kelamin *"
            type="select"
            options={GENDER_OPTIONS}
            value={jenisKelamin}
            onChange={setJenisKelamin}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Tanggal Lahir *"
            type="date"
            value={tanggalLahir}
            onChange={setTanggalLahir}
            maximumDate={new Date()}
            placeholder="Pilih tanggal lahir murid"
            error={errors.tanggalLahir}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Alamat Lengkap *"
            placeholder="Contoh: Jl. Kenanga No. 7, Sleman"
            value={alamat}
            onChangeText={setAlamat}
            error={errors.alamat}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Ayah / Ibu / Wali *"
            placeholder="Contoh: Bapak Hendra Wijaya"
            value={namaWali}
            onChangeText={setNamaWali}
            error={errors.namaWali}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Nomor HP Wali *"
            placeholder="Contoh: 081398765432"
            keyboardType="phone-pad"
            value={noHpWali}
            onChangeText={setNoHpWali}
            error={errors.noHpWali}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Alergi / Catatan Kesehatan"
            type="textarea"
            placeholder="Contoh: Alergi kacang tanah; bawa inhaler ringan"
            value={catatanKesehatan}
            onChangeText={setCatatanKesehatan}
            containerStyle={styles.fieldGap}
          />

          {submitError ? (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>{submitError}</Text>
            </View>
          ) : null}

          <Button
            label="Simpan Data Murid"
            size="lg"
            fullWidth
            loading={saving}
            onPress={handleSave}
            style={styles.saveBtn}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[16],
    paddingBottom: spacing[24],
  },
  photoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing[12],
    marginBottom: spacing[16],
  },
  fieldGap: {
    marginTop: spacing[12],
  },
  errorBanner: {
    marginTop: spacing[16],
    borderRadius: radius.button,
    borderWidth: 1,
    borderColor: colors.semantic.error,
    backgroundColor: colors.semantic.errorSoft,
    padding: spacing[12],
  },
  errorBannerText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    color: '#B93831',
  },
  saveBtn: {
    marginTop: spacing[20],
  },
});
