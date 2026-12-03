import { router } from 'expo-router';
import React, { useCallback } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { AppBar, Button } from '@/components';
import { SCHOOL_NAME } from '@/config';
import { colors, spacing, typography } from '@/theme';

export default function LupaPasswordScreen() {
  const handleContactSchool = useCallback(() => {
    Alert.alert(
      `Hubungi ${SCHOOL_NAME}`,
      'Silakan hubungi admin tata usaha sekolah untuk dibuatkan kata sandi sementara. Anda akan diminta mengganti kata sandi saat login pertama.'
    );
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppBar title="Lupa Kata Sandi" onBack={() => router.back()} />

      <View style={styles.content}>
        <View style={styles.centerBlock}>
          <View style={styles.illusCircle}>
            <Svg width={56} height={56} viewBox="0 0 56 56">
              <Path
                d="M18 25v-6a10 10 0 0 1 20 0v6"
                stroke={colors.primary[700]}
                strokeWidth={4}
                strokeLinecap="round"
                fill="none"
              />
              <Rect
                x={13}
                y={24}
                width={30}
                height={22}
                rx={7}
                fill={colors.secondary[500]}
              />
              <Circle cx={28} cy={35} r={3.5} fill={colors.neutral.textPrimary} />
            </Svg>
          </View>

          <Text style={[typography.h1, styles.title]}>
            Reset Kata Sandi Lewat Admin
          </Text>
          <Text style={[typography.body, styles.desc]}>
            Untuk keamanan data murid di {SCHOOL_NAME}, pengaturan ulang kata
            sandi dilakukan oleh admin sekolah. Hubungi sekolah untuk
            mendapatkan kata sandi sementara.
          </Text>
        </View>

        <View style={styles.actions}>
          <Button
            label="Hubungi Sekolah"
            size="lg"
            fullWidth
            onPress={handleContactSchool}
          />
          <Button
            label="Kembali ke Login"
            variant="ghost"
            size="md"
            fullWidth
            onPress={() => router.back()}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing[20],
    paddingVertical: spacing[24],
  },
  centerBlock: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illusCircle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: colors.secondary.soft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[24],
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing[12],
  },
  desc: {
    color: colors.neutral.textSecondary,
    textAlign: 'center',
  },
  actions: {
    gap: spacing[12],
  },
});
