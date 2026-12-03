import { router } from 'expo-router';
import React, { memo, useCallback } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card, Icon, StatusChip } from '@/components';
import {
  DashboardEmptyCard,
  DashboardErrorState,
  DashboardHeader,
  DashboardSkeleton,
  StatBox,
} from '@/components/dashboard';
import { useAuth } from '@/context/AuthContext';
import { useDashboardData } from '@/hooks/useDashboardData';
import {
  dashboardService,
  type GuruAttentionItem,
} from '@/services/dashboard';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';
import { formatTanggalIndo } from '@/utils/formatters';

const attentionKeyExtractor = (item: GuruAttentionItem) => item.id;

const AttentionCard = memo(function AttentionCard({
  item,
  onPress,
}: {
  item: GuruAttentionItem;
  onPress: () => void;
}) {
  return (
    <Card elevated={false} onPress={onPress} style={styles.attentionCard}>
      <View style={styles.attentionRow}>
        <View style={styles.attentionInfo}>
          <Text style={typography.bodySemiBold} numberOfLines={1}>
            {item.namaMurid}
          </Text>
          <Text style={styles.attentionDesc} numberOfLines={2}>
            {item.keterangan}
          </Text>
        </View>
        <StatusChip variant={item.status} />
      </View>
    </Card>
  );
});

export default function GuruHomeScreen() {
  const { user } = useAuth();
  const { data, loading, refreshing, error, refresh, retry } = useDashboardData(
    dashboardService.getGuruDashboard
  );

  const goAbsensi = useCallback(() => router.navigate('/(guru)/absensi'), []);
  const goAtur = useCallback(() => router.navigate('/(guru)/atur'), []);

  const renderAttention = useCallback(
    ({ item }: ListRenderItemInfo<GuruAttentionItem>) => (
      <AttentionCard item={item} onPress={goAbsensi} />
    ),
    [goAbsensi]
  );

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

  const listHeader = (
    <View>
      <DashboardHeader
        role="guru"
        roleLabel="Guru Kelas"
        greetingName={user?.nama ?? data.namaSapaan}
        onPressNotification={goAtur}
      />

      <Card style={styles.classCard}>
        <View style={styles.classHeader}>
          <Text style={[typography.h2, styles.className]} numberOfLines={1}>
            {data.namaKelas}
          </Text>
          <View style={styles.studentCountPill}>
            <Text style={styles.studentCountText}>{data.totalMurid} Murid</Text>
          </View>
        </View>

        <View style={styles.attendanceStats}>
          <StatBox
            value={data.hadir}
            label="Hadir"
            backgroundColor={colors.semantic.successSoft}
            valueColor={colors.primary[700]}
          />
          <StatBox
            value={data.izin}
            label="Izin"
            backgroundColor={colors.semantic.infoSoft}
            valueColor="#1F6AB8"
          />
          <StatBox
            value={data.sakit}
            label="Sakit"
            backgroundColor={colors.accent.lavenderSoft}
            valueColor="#5B4B9E"
          />
          <StatBox
            value={data.alpa}
            label="Alpa"
            backgroundColor={colors.semantic.errorSoft}
            valueColor="#B93831"
          />
        </View>

        <Button
          label="Absen Sekarang"
          size="lg"
          fullWidth
          onPress={goAbsensi}
        />
      </Card>

      <View style={styles.sectionHeader}>
        <Text style={typography.h2}>Jadwal Hari Ini</Text>
        <Text style={typography.caption}>
          {formatTanggalIndo(data.tanggalHariIni, {
            withDay: true,
            shortMonth: true,
          })}
        </Text>
      </View>

      <Card elevated={false} onPress={goAbsensi} style={styles.scheduleCard}>
        {data.jadwalHariIni.map((item, idx) => (
          <View
            key={item.id}
            style={[styles.scheduleRow, idx > 0 && styles.scheduleRowGap]}>
            <View
              style={[
                styles.timePill,
                item.tone === 'amber' ? styles.timeAmber : styles.timeBlue,
              ]}>
              <Text
                style={[
                  styles.timeText,
                  item.tone === 'amber'
                    ? styles.timeTextAmber
                    : styles.timeTextBlue,
                ]}>
                {item.waktu}
              </Text>
            </View>
            <Text style={[typography.bodySemiBold, styles.scheduleText]}>
              {item.kegiatan}
            </Text>
          </View>
        ))}
      </Card>

      <View style={styles.sectionHeader}>
        <Text style={typography.h2}>Perlu Perhatian</Text>
        <Pressable
          accessibilityRole="button"
          onPress={goAbsensi}
          style={styles.linkBtn}>
          <Text style={styles.linkText}>
            Semua ({data.perluPerhatian.length})
          </Text>
        </Pressable>
      </View>
    </View>
  );

  const listFooter = data.pengumumanTerbaru ? (
    <Card
      variant="soft"
      elevated={false}
      onPress={goAtur}
      style={styles.announcementCard}>
      <View style={styles.announcementRow}>
        <View style={styles.megaphoneBox}>
          <Icon name="megaphone" size={20} color={colors.primary[600]} />
        </View>
        <View style={styles.announcementBody}>
          <Text style={typography.bodySemiBold} numberOfLines={2}>
            {data.pengumumanTerbaru.judul}
          </Text>
          <Text style={styles.announcementDetail} numberOfLines={2}>
            {data.pengumumanTerbaru.detail}
          </Text>
        </View>
      </View>
    </Card>
  ) : undefined;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        data={data.perluPerhatian}
        keyExtractor={attentionKeyExtractor}
        renderItem={renderAttention}
        ListHeaderComponent={listHeader}
        ListFooterComponent={listFooter}
        ListEmptyComponent={
          <DashboardEmptyCard
            title="Semua Murid Hadir"
            description="Tidak ada murid yang memerlukan perhatian khusus hari ini."
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={[colors.primary[500]]}
            tintColor={colors.primary[500]}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  listContent: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[16],
    paddingBottom: spacing[24],
  },
  classCard: {
    marginBottom: spacing[16],
  },
  classHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
    marginBottom: spacing[12],
  },
  className: {
    flex: 1,
  },
  studentCountPill: {
    backgroundColor: colors.semantic.infoSoft,
    borderRadius: radius.chip,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[4],
  },
  studentCountText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    color: '#1F6AB8',
  },
  attendanceStats: {
    flexDirection: 'row',
    gap: spacing[8],
    marginBottom: spacing[16],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
    marginBottom: spacing[8],
  },
  scheduleCard: {
    marginBottom: spacing[16],
    padding: spacing[12],
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
  },
  scheduleRowGap: {
    marginTop: spacing[8],
  },
  timePill: {
    borderRadius: radius.chip,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[4],
  },
  timeAmber: {
    backgroundColor: colors.secondary.soft,
  },
  timeBlue: {
    backgroundColor: colors.semantic.infoSoft,
  },
  timeText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
  },
  timeTextAmber: {
    color: '#9A6300',
  },
  timeTextBlue: {
    color: '#1F6AB8',
  },
  scheduleText: {
    flex: 1,
  },
  linkBtn: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing[4],
  },
  linkText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    color: colors.primary[600],
  },
  attentionCard: {
    marginBottom: spacing[12],
    padding: spacing[12],
  },
  attentionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
  },
  attentionInfo: {
    flex: 1,
  },
  attentionDesc: {
    ...typography.caption,
    marginTop: spacing[4],
  },
  announcementCard: {
    padding: spacing[12],
  },
  announcementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
  },
  megaphoneBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  announcementBody: {
    flex: 1,
  },
  announcementDetail: {
    ...typography.caption,
    marginTop: 2,
  },
});
