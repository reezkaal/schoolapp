import { router } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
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

import { Card } from '@/components';
import {
  BalanceCard,
  DashboardEmptyCard,
  DashboardErrorState,
  DashboardHeader,
  DashboardSkeleton,
  MiniBarChart,
  QuickActionsRow,
  SppStatusCard,
  StatBox,
  type QuickActionItem,
} from '@/components/dashboard';
import { useAuth } from '@/context/AuthContext';
import { useDashboardData } from '@/hooks/useDashboardData';
import {
  dashboardService,
  type UnpaidSppItem,
} from '@/services/dashboard';
import { colors, fontFamilies, spacing, typography } from '@/theme';
import { formatRupiah } from '@/utils/formatters';

const sppKeyExtractor = (item: UnpaidSppItem) => item.id;

export default function AdminHomeScreen() {
  const { user } = useAuth();
  const { data, loading, refreshing, error, refresh, retry } = useDashboardData(
    dashboardService.getAdminDashboard
  );

  const goMurid = useCallback(() => router.navigate('/(admin)/murid'), []);
  const goTabungan = useCallback(() => router.navigate('/(admin)/tabungan'), []);
  const goAtur = useCallback(() => router.navigate('/(admin)/atur'), []);

  const quickActions = useMemo<readonly QuickActionItem[]>(
    () => [
      { key: 'add-murid', label: '+ Murid', tone: 'primary', onPress: goMurid },
      {
        key: 'catat-bayar',
        label: 'Catat Bayar',
        tone: 'amber',
        onPress: goTabungan,
      },
      {
        key: 'pengumuman',
        label: 'Pengumuman',
        tone: 'neutral',
        onPress: goAtur,
      },
    ],
    [goMurid, goTabungan, goAtur]
  );

  const renderSppItem = useCallback(
    ({ item }: ListRenderItemInfo<UnpaidSppItem>) => (
      <SppStatusCard item={item} onPress={goTabungan} />
    ),
    [goTabungan]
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
        role="admin"
        roleLabel="Admin Sekolah"
        greetingName={user?.nama ?? data.namaSapaan}
        onPressNotification={goAtur}
      />

      <Card style={styles.mainCard}>
        <View style={styles.statsRow}>
          <StatBox
            value={data.jumlahMurid}
            label="Murid"
            backgroundColor={colors.primary[50]}
            valueColor={colors.primary[700]}
          />
          <StatBox
            value={data.jumlahGuru}
            label="Guru"
            backgroundColor={colors.semantic.infoSoft}
            valueColor="#1F6AB8"
          />
          <StatBox
            value={data.jumlahWali}
            label="Wali Murid"
            backgroundColor={colors.accent.lavenderSoft}
            valueColor="#5B4B9E"
          />
        </View>

        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Pemasukan SPP (6 Bulan)</Text>
          <Text style={styles.chartHighlight}>
            {data.bulanLabel}: {formatRupiah(data.pemasukanBulanIni)}
          </Text>
        </View>

        <MiniBarChart data={data.grafikSpp} />
      </Card>

      <View style={styles.balanceRow}>
        <BalanceCard
          label="Total Tabungan"
          amount={data.totalTabungan}
          amountColor={colors.primary[600]}
          onPress={goTabungan}
        />
        <BalanceCard
          label="Penarikan Bulan Ini"
          amount={data.penarikanBulanIni}
          onPress={goTabungan}
        />
      </View>

      <QuickActionsRow items={quickActions} />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle} numberOfLines={1}>
          SPP Belum Bayar ({data.periodeSpp})
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={goTabungan}
          style={styles.linkBtn}>
          <Text style={styles.linkText}>Lihat Semua</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        data={data.daftarSppBelumBayar}
        keyExtractor={sppKeyExtractor}
        renderItem={renderSppItem}
        ListHeaderComponent={listHeader}
        ListEmptyComponent={
          <DashboardEmptyCard
            title="Semua SPP Lunas"
            description="Tidak ada tagihan SPP yang belum dibayar untuk periode ini."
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
  mainCard: {
    marginBottom: spacing[12],
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing[8],
    marginBottom: spacing[16],
  },
  chartHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing[4],
    marginBottom: spacing[8],
  },
  chartTitle: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.neutral.textPrimary,
  },
  chartHighlight: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.primary[600],
  },
  balanceRow: {
    flexDirection: 'row',
    gap: spacing[12],
    marginBottom: spacing[12],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
    marginBottom: spacing[8],
  },
  sectionTitle: {
    ...typography.h2,
    flexShrink: 1,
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
});
