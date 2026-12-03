import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { Button, Card, StatusChip } from '@/components';
import { SCHOOL_NAME } from '@/config';
import { colors, spacing, typography } from '@/theme';

export default function MenungguPersetujuanScreen() {
  const params = useLocalSearchParams<{
    nama?: string;
    studentName?: string;
    studentClass?: string;
    nis?: string;
  }>();

  const guardianName = params.nama || 'Wali Murid';
  const studentInfo = params.studentName
    ? `${params.studentName} (${params.studentClass ?? ''} • NIS ${params.nis ?? ''})`
    : `Data anak terdaftar di ${SCHOOL_NAME}`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <View style={styles.spacer} />

        <View style={styles.centerBlock}>
          <View style={styles.illusOuter}>
            <View style={styles.illusInner}>
              <Svg width={36} height={36} viewBox="0 0 36 36">
                <Circle
                  cx={18}
                  cy={18}
                  r={12}
                  stroke={colors.neutral.surface}
                  strokeWidth={2.5}
                  fill="none"
                />
                <Path
                  d="M18 11v7l4.5 2.5"
                  stroke={colors.neutral.surface}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </Svg>
            </View>
          </View>

          <Text style={[typography.h1, styles.title]}>
            Menunggu Persetujuan Admin
          </Text>
          <Text style={[typography.body, styles.desc]}>
            Pendaftaran Anda telah diterima. Akun akan aktif setelah pihak{' '}
            {SCHOOL_NAME} memeriksa kecocokan data ananda.
          </Text>

          <Card elevated={false} style={styles.summaryCard}>
            <StatusChip
              variant="belumBayar"
              label="Menunggu Persetujuan"
              style={styles.chip}
            />
            <Text style={[typography.bodySemiBold, styles.guardianText]}>
              {guardianName} • Wali Murid
            </Text>
            <Text style={[typography.caption, styles.studentText]}>
              Terhubung: {studentInfo}
            </Text>
          </Card>
        </View>

        <Button
          label="Kembali ke Login"
          size="lg"
          fullWidth
          onPress={() => router.replace('/(auth)/login')}
        />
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
  spacer: {
    height: 16,
  },
  centerBlock: {
    alignItems: 'center',
  },
  illusOuter: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: colors.semantic.warningSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[24],
  },
  illusInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.semantic.warning,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing[12],
  },
  desc: {
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    marginBottom: spacing[20],
  },
  summaryCard: {
    width: '100%',
    alignItems: 'center',
  },
  chip: {
    alignSelf: 'center',
    marginBottom: spacing[8],
  },
  guardianText: {
    textAlign: 'center',
  },
  studentText: {
    textAlign: 'center',
    marginTop: spacing[4],
  },
});
