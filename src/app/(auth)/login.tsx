import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { Button, Card, Input } from '@/components';
import { SCHOOL_NAME } from '@/config';
import { getHomeRouteForRole, useAuth } from '@/context/AuthContext';
import { type AuthErrorCode } from '@/services/auth';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';
import { validatePassword, validateRequired } from '@/utils/validation';

export default function LoginScreen() {
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    identifier?: string;
    password?: string;
  }>({});
  const [banner, setBanner] = useState<{
    code: AuthErrorCode;
    message: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = useCallback(async () => {
    const idErr = validateRequired(identifier, 'Email atau nomor HP');
    const pwErr = validatePassword(password);

    if (idErr || pwErr) {
      setFieldErrors({ identifier: idErr, password: pwErr });
      return;
    }

    setFieldErrors({});
    setBanner(null);
    setLoading(true);

    try {
      const res = await login({ identifier, password });
      if (res.ok) {
        router.replace(getHomeRouteForRole(res.data.role));
      } else {
        setBanner({ code: res.code, message: res.message });
      }
    } finally {
      setLoading(false);
    }
  }, [identifier, password, login]);

  const isLocked = banner?.code === 'ACCOUNT_LOCKED';
  const isPending = banner?.code === 'ACCOUNT_PENDING';

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.mainContent}>
            <View style={styles.header}>
              <View style={styles.logoBox}>
                <Svg width={36} height={36} viewBox="0 0 64 64">
                  <Circle cx={48} cy={16} r={7} fill={colors.secondary[500]} />
                  <Path
                    d="M12 30L32 14L52 30"
                    stroke={colors.primary[700]}
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <Rect
                    x={16}
                    y={29}
                    width={32}
                    height={22}
                    rx={6}
                    fill={colors.primary[500]}
                  />
                  <Rect
                    x={27}
                    y={38}
                    width={10}
                    height={13}
                    rx={5}
                    fill={colors.neutral.surface}
                  />
                </Svg>
              </View>
              <Text style={typography.h1}>Selamat Datang Kembali</Text>
              <Text style={[typography.body, styles.subtitle]}>
                Masuk menggunakan akun Admin, Guru, atau Wali Murid{' '}
                {SCHOOL_NAME}
              </Text>
            </View>

            {banner ? (
              <View
                style={[
                  styles.banner,
                  isPending ? styles.bannerWarning : styles.bannerError,
                ]}>
                <Text
                  style={[
                    styles.bannerText,
                    isPending
                      ? styles.bannerWarningText
                      : styles.bannerErrorText,
                  ]}>
                  {banner.message}
                </Text>
              </View>
            ) : null}

            <View style={styles.form}>
              <Input
                label="Email atau Nomor HP"
                placeholder="Contoh: 081234567890"
                autoCapitalize="none"
                keyboardType="email-address"
                value={identifier}
                onChangeText={setIdentifier}
                error={fieldErrors.identifier}
              />

              <Input
                label="Kata Sandi"
                type="password"
                placeholder="Minimal 8 karakter"
                value={password}
                onChangeText={setPassword}
                error={fieldErrors.password}
                containerStyle={styles.fieldGap}
              />

              <View style={styles.forgotRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push('/(auth)/lupa-password')}
                  style={styles.forgotBtn}>
                  <Text style={styles.forgotText}>Lupa kata sandi?</Text>
                </Pressable>
              </View>

              <Button
                label="Masuk"
                size="lg"
                fullWidth
                loading={loading}
                disabled={isLocked}
                onPress={handleLogin}
                style={styles.submitBtn}
              />

              {__DEV__ ? (
                <View style={styles.quickFillBox}>
                  <Text style={typography.caption}>
                    Isi cepat untuk pengujian:
                  </Text>
                  <View style={styles.quickFillRow}>
                    <Button
                      label="Wali Murid"
                      variant="secondary"
                      size="sm"
                      onPress={() => {
                        setIdentifier('wali@sekolah.id');
                        setPassword('12345678');
                        setFieldErrors({});
                        setBanner(null);
                      }}
                    />
                    <Button
                      label="Guru"
                      variant="ghost"
                      size="sm"
                      onPress={() => {
                        setIdentifier('guru@sekolah.id');
                        setPassword('12345678');
                        setFieldErrors({});
                        setBanner(null);
                      }}
                    />
                    <Button
                      label="Admin"
                      variant="ghost"
                      size="sm"
                      onPress={() => {
                        setIdentifier('admin@sekolah.id');
                        setPassword('12345678');
                        setFieldErrors({});
                        setBanner(null);
                      }}
                    />
                  </View>
                </View>
              ) : null}
            </View>
          </View>

          <Card elevated={false} style={styles.registerCard}>
            <Text style={[typography.caption, styles.registerPrompt]}>
              Belum memiliki akun Wali Murid?
            </Text>
            <Button
              label="Daftar sebagai Wali Murid"
              variant="ghost"
              size="md"
              fullWidth
              onPress={() => router.push('/(auth)/register')}
            />
          </Card>

          {__DEV__ ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/dev/komponen')}
              style={styles.devLink}>
              <Text style={styles.devLinkText}>
                Buka Layar Uji Komponen (/dev/komponen)
              </Text>
            </Pressable>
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
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing[20],
    paddingTop: spacing[24],
    paddingBottom: spacing[24],
  },
  mainContent: {
    marginBottom: spacing[24],
  },
  header: {
    marginBottom: spacing[20],
  },
  logoBox: {
    width: 56,
    height: 56,
    borderRadius: radius.button,
    backgroundColor: colors.primary[50],
    borderWidth: 1,
    borderColor: colors.primary[200],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[16],
  },
  subtitle: {
    color: colors.neutral.textSecondary,
    marginTop: spacing[4],
  },
  banner: {
    borderRadius: radius.button,
    borderWidth: 1,
    padding: spacing[12],
    marginBottom: spacing[16],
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
  form: {
    width: '100%',
  },
  fieldGap: {
    marginTop: spacing[12],
  },
  forgotRow: {
    alignItems: 'flex-end',
    marginTop: spacing[4],
  },
  forgotBtn: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing[4],
  },
  forgotText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    color: colors.primary[600],
  },
  submitBtn: {
    marginTop: spacing[8],
  },
  quickFillBox: {
    marginTop: spacing[16],
    gap: spacing[8],
  },
  quickFillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
  },
  registerCard: {
    alignItems: 'center',
    gap: spacing[12],
  },
  registerPrompt: {
    textAlign: 'center',
  },
  devLink: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing[8],
  },
  devLinkText: {
    ...typography.caption,
    color: colors.primary[600],
  },
});
