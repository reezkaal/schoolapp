import { router } from 'expo-router';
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

import { AppBar, Button, Input, StatusChip } from '@/components';
import { SCHOOL_NAME } from '@/config';
import { authService, type AuthErrorCode } from '@/services/auth';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';
import {
  validateNis,
  validatePassword,
  validatePhone,
  validateRequired,
} from '@/utils/validation';

export default function RegisterScreen() {
  const [nama, setNama] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [nis, setNis] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState<Date | null>(null);
  const [errors, setErrors] = useState<{
    nama?: string;
    phone?: string;
    password?: string;
    nis?: string;
    tanggalLahir?: string;
  }>({});
  const [serverError, setServerError] = useState<{
    code: AuthErrorCode;
    message: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleContactSchool = useCallback(() => {
    Alert.alert(
      `Hubungi ${SCHOOL_NAME}`,
      'Silakan hubungi admin tata usaha sekolah pada jam kerja (07.30 - 14.00 WIB) untuk memeriksa data NIS dan tanggal lahir anak.'
    );
  }, []);

  const handleRegister = useCallback(async () => {
    const namaErr = validateRequired(nama, 'Nama lengkap');
    const phoneErr = validatePhone(phone);
    const pwErr = validatePassword(password);
    const nisErr = validateNis(nis);
    const dobErr = !tanggalLahir ? 'Tanggal lahir murid wajib diisi.' : '';

    if (namaErr || phoneErr || pwErr || nisErr || dobErr) {
      setErrors({
        nama: namaErr,
        phone: phoneErr,
        password: pwErr,
        nis: nisErr,
        tanggalLahir: dobErr,
      });
      return;
    }

    if (!tanggalLahir) return;

    setErrors({});
    setServerError(null);
    setLoading(true);

    try {
      const res = await authService.register({
        nama,
        phone,
        password,
        nis,
        tanggalLahir,
      });

      if (res.ok) {
        router.replace({
          pathname: '/(auth)/menunggu-persetujuan',
          params: {
            nama: res.data.nama,
            studentName: res.data.studentName,
            studentClass: res.data.studentClass,
            nis: res.data.nis,
          },
        });
      } else {
        setServerError({ code: res.code, message: res.message });
      }
    } finally {
      setLoading(false);
    }
  }, [nama, phone, password, nis, tanggalLahir]);

  const isDataMismatch =
    serverError?.code === 'DATA_MISMATCH' ||
    serverError?.code === 'MAX_GUARDIANS_REACHED';
  const isThrottled = serverError?.code === 'TOO_MANY_ATTEMPTS';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppBar title="Daftar Wali Murid" onBack={() => router.back()} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.chipRow}>
            <StatusChip variant="sakit" label="Wali Murid" />
            <Text style={typography.caption}>
              Data dicocokkan dengan arsip {SCHOOL_NAME}
            </Text>
          </View>

          <Input
            label="Nama Lengkap *"
            placeholder="Contoh: Ibu Ratna Sari"
            value={nama}
            onChangeText={setNama}
            error={errors.nama}
          />

          <Input
            label="Nomor HP (WhatsApp) *"
            placeholder="Contoh: 081234567890"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            error={errors.phone}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Kata Sandi *"
            type="password"
            placeholder="Minimal 8 karakter"
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="NIS Murid *"
            placeholder="8 digit angka (contoh: 20260104)"
            keyboardType="number-pad"
            maxLength={8}
            value={nis}
            onChangeText={setNis}
            error={errors.nis}
            containerStyle={styles.fieldGap}
          />

          <Input
            label="Tanggal Lahir Murid *"
            type="date"
            value={tanggalLahir}
            onChange={setTanggalLahir}
            maximumDate={new Date()}
            placeholder="Pilih tanggal lahir anak"
            error={errors.tanggalLahir}
            containerStyle={styles.fieldGap}
          />

          {serverError ? (
            <View
              style={[
                styles.banner,
                isThrottled ? styles.bannerWarning : styles.bannerError,
              ]}>
              <Text
                style={[
                  styles.bannerText,
                  isThrottled
                    ? styles.bannerWarningText
                    : styles.bannerErrorText,
                ]}>
                {serverError.message}
              </Text>
            </View>
          ) : null}

          <Button
            label={
              isThrottled ? 'Coba Lagi dalam 15 Menit' : 'Daftar Sekarang'
            }
            size="lg"
            fullWidth
            loading={loading}
            disabled={isThrottled}
            onPress={handleRegister}
            style={styles.submitBtn}
          />

          {isDataMismatch ? (
            <Button
              label="Hubungi Sekolah"
              variant="ghost"
              size="md"
              fullWidth
              onPress={handleContactSchool}
              style={styles.contactBtn}
            />
          ) : null}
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
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing[8],
    marginBottom: spacing[16],
  },
  fieldGap: {
    marginTop: spacing[12],
  },
  banner: {
    borderRadius: radius.button,
    borderWidth: 1,
    padding: spacing[12],
    marginTop: spacing[16],
  },
  bannerError: {
    backgroundColor: colors.semantic.errorSoft,
    borderColor: colors.semantic.error,
  },
  bannerWarning: {
    backgroundColor: colors.semantic.warningSoft,
    borderColor: colors.semantic.warning,
  },
  bannerText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
  },
  bannerErrorText: {
    color: '#B93831',
  },
  bannerWarningText: {
    color: '#9A6300',
  },
  submitBtn: {
    marginTop: spacing[20],
  },
  contactBtn: {
    marginTop: spacing[12],
  },
});
