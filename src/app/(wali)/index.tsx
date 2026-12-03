import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { Card, StatusChip } from '@/components';
import {
  DashboardEmptyCard,
  DashboardErrorState,
  DashboardHeader,
  DashboardSkeleton,
} from '@/components/dashboard';
import { useAuth } from '@/context/AuthContext';
import { useDashboardData } from '@/hooks/useDashboardData';
import { dashboardService } from '@/services/dashboard';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';
import { formatRupiah } from '@/utils/formatters';

export default function WaliHomeScreen() {
  const { user } = useAuth();
  const { data, loading, refreshing, error, refresh, retry } = useDashboardData(
    dashboardService.getWaliDashboard
  );
  const [childIndex, setChildIndex] = useState(0);

  const goMurid = useCallback(() => router.navigate('/(wali)/murid'), []);
  const goAbsensi = useCallback(() => router.navigate('/(wali)/absensi'), []);
  const goTabungan = useCallback(() => router.navigate('/(wali)/tabungan'), []);
  const goAtur = useCallback(() => router.navigate('/(wali)/atur'), []);

  const handleSwitchChild = useCallback(() => {
    if (!data || data.anakTerhubung.length <= 1) return;
    setChildIndex((prev) => (prev + 1) % data.anakTerhubung.length);
  }, [data]);

  if (loading && !data) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <DashboardSkeleton />
      </SafeAreaView>
    );
  }

  if (error && !data) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <DashboardErrorState message={error} onRetry={retry} />
      </SafeAreaView>
    );
  }

  if (!data) return null;

  const activeChild =
    data.anakTerhubung[childIndex] ?? data.anakTerhubung[0] ?? null;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={[colors.primary[500]]}
            tintColor={colors.primary[500]}
          />
        }>
        <DashboardHeader
          role="wali"
          roleLabel="Wali Murid"
          greetingName={user?.nama ?? data.namaSapaan}
          onPressNotification={goAtur}
        />

        {!activeChild ? (
          <DashboardEmptyCard
            title="Belum Ada Anak Terhubung"
            description="Hubungi admin sekolah untuk menautkan data ananda ke akun Anda."
          />
        ) : (
          <>
            <Card style={styles.childCard}>
              <View style={styles.childTopRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={goMurid}
                  style={styles.childIdentity}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{activeChild.inisial}</Text>
                  </View>
                  <View style={styles.childTextCol}>
                    <Text style={typography.h2} numberOfLines={1}>
                      {activeChild.nama}
                    </Text>
                    <Text style={typography.caption} numberOfLines={1}>
                      {activeChild.kelas} • {data.anakTerhubung.length} Anak
                      Terhubung
                    </Text>
                  </View>
                </Pressable>

                {data.anakTerhubung.length > 1 ? (
                  <Pressable
                    accessibilityLabel="Ganti anak"
                    accessibilityRole="button"
                    onPress={handleSwitchChild}
                    style={({ pressed }) => [
                      styles.switchBtn,
                      pressed && styles.pressed,
                    ]}>
                    <Text style={styles.switchText}>Ganti ▾</Text>
                  </Pressable>
                ) : null}
              </View>

              <View style={styles.childMetricsRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={goTabungan}
                  style={({ pressed }) => [
                    styles.metricBox,
                    styles.metricTabungan,
                    pressed && styles.pressed,
                  ]}>
                  <Text style={typography.caption} numberOfLines={1}>
                    Saldo Tabungan
                  </Text>
                  <Text
                    style={styles.metricAmount}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.85}>
                    {formatRupiah(activeChild.saldoTabungan)}
                  </Text>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={goTabungan}
                  style={({ pressed }) => [
                    styles.metricBox,
                    styles.metricSpp,
                    pressed && styles.pressed,
                  ]}>
                  <Text style={typography.caption} numberOfLines={1}>
                    SPP {activeChild.periodeSpp}
                  </Text>
                  <StatusChip
                    variant={activeChild.statusSpp}
                    style={styles.sppChip}
                  />
                </Pressable>
              </View>
            </Card>

            <Card
              elevated={false}
              onPress={goAbsensi}
              style={styles.sectionCard}>
              <View style={styles.cardHeaderRow}>
                <Text style={typography.h2}>Kehadiran Minggu Ini</Text>
                <Text style={styles.hadirCount}>
                  {activeChild.hadirMingguIni}/{activeChild.totalHariAktif}{' '}
                  Hadir
                </Text>
              </View>

              <View style={styles.daysRow}>
                {activeChild.kehadiranHarian.map((item) => {
                  const isHadir = item.status === 'hadir';
                  return (
                    <View
                      key={item.hari}
                      style={[
                        styles.dayBox,
                        isHadir ? styles.dayBoxHadir : styles.dayBoxUpcoming,
                      ]}>
                      <Text style={styles.dayLabel}>{item.hari}</Text>
                      <View
                        style={[
                          styles.dayDot,
                          isHadir ? styles.dayDotHadir : styles.dayDotUpcoming,
                        ]}
                      />
                    </View>
                  );
                })}
              </View>
            </Card>

            <Card
              elevated={false}
              onPress={goAbsensi}
              style={styles.sectionCard}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.devTitle}>Perkembangan Terbaru</Text>
                <Text style={typography.caption}>
                  {activeChild.perkembanganTerbaru.oleh} •{' '}
                  {activeChild.perkembanganTerbaru.waktu}
                </Text>
              </View>
              <Text style={styles.devBody}>
                {activeChild.perkembanganTerbaru.catatan}
              </Text>
            </Card>

            <View style={styles.bottomGrid}>
              {data.pengumuman ? (
                <Card
                  elevated={false}
                  onPress={goAtur}
                  style={styles.announcementMini}>
                  <Text style={typography.caption}>Pengumuman</Text>
                  <Text style={styles.miniTitle} numberOfLines={2}>
                    {data.pengumuman.judul}
                  </Text>
                  <Text style={typography.caption} numberOfLines={3}>
                    {data.pengumuman.ringkasan}
                  </Text>
                </Card>
              ) : null}

              {data.galeriTerbaru ? (
                <Card
                  elevated={false}
                  onPress={goAbsensi}
                  style={styles.galleryMini}>
                  <View style={styles.galleryPreview}>
                    <Svg width="100%" height={56} viewBox="0 0 140 56">
                      <Rect
                        x={0}
                        y={0}
                        width={140}
                        height={56}
                        rx={10}
                        fill={colors.primary[50]}
                      />
                      <Circle
                        cx={36}
                        cy={20}
                        r={7}
                        fill={colors.secondary[500]}
                      />
                      <Path
                        d="M0 56 L42 22 L80 56 Z"
                        fill={colors.primary[300]}
                      />
                      <Path
                        d="M52 56 L98 18 L140 56 Z"
                        fill={colors.primary[400]}
                      />
                    </Svg>
                  </View>
                  <Text style={styles.galleryCaption} numberOfLines={2}>
                    {data.galeriTerbaru.judul} • {data.galeriTerbaru.jumlahFoto}{' '}
                    Foto
                  </Text>
                </Card>
              ) : null}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  scrollContent: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[16],
    paddingBottom: spacing[24],
  },
  childCard: {
    marginBottom: spacing[12],
  },
  childTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
    marginBottom: spacing[12],
  },
  childIdentity: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondary.soft,
    borderWidth: 1.5,
    borderColor: colors.secondary[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[12],
  },
  avatarText: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 15,
    color: '#9A6300',
  },
  childTextCol: {
    flex: 1,
  },
  switchBtn: {
    minHeight: 44,
    minWidth: 44,
    paddingHorizontal: spacing[12],
    borderRadius: radius.chip,
    backgroundColor: colors.accent.lavenderSoft,
    borderWidth: 1,
    borderColor: colors.accent.lavender,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    color: '#5B4B9E',
  },
  pressed: {
    opacity: 0.85,
  },
  childMetricsRow: {
    flexDirection: 'row',
    gap: spacing[8],
  },
  metricBox: {
    flex: 1,
    borderRadius: radius.button,
    padding: spacing[12],
    minHeight: 68,
    justifyContent: 'center',
  },
  metricTabungan: {
    backgroundColor: colors.primary[50],
  },
  metricSpp: {
    backgroundColor: colors.neutral.surfaceAlt,
  },
  metricAmount: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.primary[600],
    marginTop: spacing[4],
  },
  sppChip: {
    marginTop: spacing[4],
  },
  sectionCard: {
    marginBottom: spacing[12],
  },
  cardHeaderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[4],
    marginBottom: spacing[12],
  },
  hadirCount: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    color: colors.primary[600],
  },
  daysRow: {
    flexDirection: 'row',
    gap: spacing[8],
  },
  dayBox: {
    flex: 1,
    borderRadius: radius.button,
    paddingVertical: spacing[8],
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[4],
  },
  dayBoxHadir: {
    backgroundColor: colors.semantic.successSoft,
  },
  dayBoxUpcoming: {
    backgroundColor: colors.neutral.surfaceAlt,
  },
  dayLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    color: colors.neutral.textPrimary,
  },
  dayDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dayDotHadir: {
    backgroundColor: colors.semantic.success,
  },
  dayDotUpcoming: {
    backgroundColor: colors.neutral.border,
  },
  devTitle: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    color: colors.primary[600],
  },
  devBody: {
    ...typography.body,
    color: colors.neutral.textPrimary,
  },
  bottomGrid: {
    flexDirection: 'row',
    gap: spacing[12],
  },
  announcementMini: {
    flex: 1,
    backgroundColor: colors.secondary.soft,
    borderColor: colors.secondary[500],
    padding: spacing[12],
  },
  miniTitle: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.neutral.textPrimary,
    marginTop: spacing[4],
    marginBottom: spacing[4],
  },
  galleryMini: {
    flex: 1,
    padding: spacing[12],
  },
  galleryPreview: {
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: spacing[8],
  },
  galleryCaption: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.neutral.textPrimary,
  },
});
