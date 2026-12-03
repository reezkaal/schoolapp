import { useFocusEffect } from 'expo-router';
import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Icon, Input } from '@/components';
import {
  DashboardErrorState,
  DashboardSkeleton,
} from '@/components/dashboard';
import { StudentListItem } from '@/components/murid/StudentListItem';
import {
  muridService,
  type StudentClass,
  type StudentRecord,
  type StudentStatus,
} from '@/services/murid';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';

type FilterChipKey =
  | 'all'
  | 'kb'
  | 'kel-a'
  | 'kel-b'
  | 'aktif'
  | 'nonaktif';

const ADMIN_CHIPS: readonly { key: FilterChipKey; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'kb', label: 'KB' },
  { key: 'kel-a', label: 'Kel. A' },
  { key: 'kel-b', label: 'Kel. B' },
  { key: 'aktif', label: 'Aktif' },
  { key: 'nonaktif', label: 'Nonaktif' },
];

const GURU_CHIPS: readonly { key: FilterChipKey; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'aktif', label: 'Aktif' },
  { key: 'nonaktif', label: 'Nonaktif' },
];

function mapChipToFilter(chip: FilterChipKey): {
  kelas: 'all' | StudentClass;
  status: 'all' | StudentStatus;
} {
  switch (chip) {
    case 'kb':
      return { kelas: 'Kelompok Bermain', status: 'all' };
    case 'kel-a':
      return { kelas: 'Kelompok A', status: 'all' };
    case 'kel-b':
      return { kelas: 'Kelompok B', status: 'all' };
    case 'aktif':
      return { kelas: 'all', status: 'aktif' };
    case 'nonaktif':
      return { kelas: 'all', status: 'nonaktif' };
    default:
      return { kelas: 'all', status: 'all' };
  }
}

interface StudentListViewProps {
  title: string;
  subtitle?: string;
  canManage: boolean;
  onlyClass?: StudentClass;
  onlyNisList?: readonly string[];
  onPressStudent: (id: string) => void;
  onPressAdd?: () => void;
}

const studentKeyExtractor = (item: StudentRecord) => item.id;

function StudentListViewComponent({
  title,
  subtitle,
  canManage,
  onlyClass,
  onlyNisList,
  onPressStudent,
  onPressAdd,
}: StudentListViewProps) {
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [activeChip, setActiveChip] = useState<FilterChipKey>('all');

  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [totalAll, setTotalAll] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  // Debounce pencarian 300 ms sesuai ATURAN-PERFORMA.md
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchStudents = useCallback(
    async (targetPage: number, mode: 'initial' | 'refresh' | 'more') => {
      if (mode === 'initial') setLoading(true);
      if (mode === 'refresh') setRefreshing(true);
      if (mode === 'more') setLoadingMore(true);
      setError(null);

      try {
        const filter = mapChipToFilter(activeChip);
        const res = await muridService.listStudents({
          page: targetPage,
          pageSize: 20,
          query: debouncedQuery,
          kelas: filter.kelas,
          status: filter.status,
          onlyClass,
          onlyNisList,
        });

        if (res.ok) {
          setStudents((prev) =>
            targetPage === 1 ? res.data.items : [...prev, ...res.data.items]
          );
          setTotal(res.data.total);
          setTotalAll(res.data.totalAll);
          setPage(res.data.page);
          setHasMore(res.data.hasMore);
          hasLoadedRef.current = true;
        } else {
          setError(res.message);
        }
      } catch {
        setError('Tidak dapat memuat data murid. Coba lagi.');
      } finally {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
      }
    },
    [activeChip, debouncedQuery, onlyClass, onlyNisList]
  );

  useFocusEffect(
    useCallback(() => {
      fetchStudents(1, hasLoadedRef.current ? 'refresh' : 'initial');
    }, [fetchStudents])
  );

  const handleRefresh = useCallback(() => {
    fetchStudents(1, 'refresh');
  }, [fetchStudents]);

  const handleLoadMore = useCallback(() => {
    if (!hasMore || loadingMore || loading) return;
    fetchStudents(page + 1, 'more');
  }, [hasMore, loadingMore, loading, page, fetchStudents]);

  const handleResetSearch = useCallback(() => {
    setSearchInput('');
    setDebouncedQuery('');
    setActiveChip('all');
  }, []);

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<StudentRecord>) => (
      <StudentListItem student={item} onPress={onPressStudent} />
    ),
    [onPressStudent]
  );

  const showFilterChips = !onlyNisList;
  const chips = onlyClass ? GURU_CHIPS : ADMIN_CHIPS;
  const isFiltered = debouncedQuery.length > 0 || activeChip !== 'all';

  if (loading && students.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <DashboardSkeleton />
      </SafeAreaView>
    );
  }

  if (error && students.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <DashboardErrorState
          message={error}
          onRetry={() => fetchStudents(1, 'initial')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.headerBox}>
        <View style={styles.titleRow}>
          <View style={styles.titleCol}>
            <Text style={typography.h1}>{title}</Text>
            {subtitle ? (
              <Text style={typography.caption}>{subtitle}</Text>
            ) : null}
          </View>
          <View style={styles.countPill}>
            <Text style={styles.countText}>{total} Murid</Text>
          </View>
        </View>

        {totalAll > 0 || isFiltered ? (
          <>
            <Input
              type="search"
              placeholder="Cari nama atau NIS murid..."
              value={searchInput}
              onChangeText={setSearchInput}
              containerStyle={styles.searchBox}
            />

            {showFilterChips ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipsScroll}>
                {chips.map((chip) => {
                  const active = chip.key === activeChip;
                  return (
                    <Pressable
                      key={chip.key}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      onPress={() => setActiveChip(chip.key)}
                      style={[
                        styles.filterChip,
                        active && styles.filterChipActive,
                      ]}>
                      <Text
                        style={[
                          styles.filterChipText,
                          active && styles.filterChipTextActive,
                        ]}>
                        {chip.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            ) : null}
          </>
        ) : null}
      </View>

      <FlatList
        data={students}
        keyExtractor={studentKeyExtractor}
        renderItem={renderItem}
        contentContainerStyle={[
          styles.listContent,
          students.length === 0 && styles.emptyListContent,
        ]}
        showsVerticalScrollIndicator={false}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary[500]]}
            tintColor={colors.primary[500]}
          />
        }
        ListFooterComponent={
          loadingMore ? (
            <ActivityIndicator
              size="small"
              color={colors.primary[500]}
              style={styles.loaderMore}
            />
          ) : undefined
        }
        ListEmptyComponent={
          isFiltered ? (
            <View style={styles.emptyBox}>
              <View style={[styles.emptyCircle, styles.emptySearchCircle]}>
                <Icon name="search" size={28} color={colors.neutral.textPrimary} />
              </View>
              <Text style={[typography.h2, styles.emptyTitle]}>
                Murid Tidak Ditemukan
              </Text>
              <Text style={[typography.body, styles.emptyDesc]}>
                Tidak ada murid yang cocok dengan pencarian{' '}
                {debouncedQuery ? `"${debouncedQuery}"` : 'filter saat ini'}.
              </Text>
              <Button
                label="Reset Pencarian"
                variant="ghost"
                size="md"
                onPress={handleResetSearch}
              />
            </View>
          ) : (
            <View style={styles.emptyBox}>
              <View style={styles.emptyCircle}>
                <Icon name="users" size={28} color={colors.primary[700]} />
              </View>
              <Text style={[typography.h2, styles.emptyTitle]}>
                Belum Ada Data Murid
              </Text>
              <Text style={[typography.body, styles.emptyDesc]}>
                {canManage
                  ? 'Tambahkan murid pertama untuk mulai mencatat absensi, tabungan, dan SPP.'
                  : 'Belum ada data murid yang ditampilkan.'}
              </Text>
              {canManage && onPressAdd ? (
                <Button
                  label="+ Tambah Murid"
                  size="lg"
                  onPress={onPressAdd}
                />
              ) : null}
            </View>
          )
        }
      />

      {canManage && onPressAdd && (totalAll > 0 || isFiltered) ? (
        <Pressable
          accessibilityLabel="Tambah Murid"
          accessibilityRole="button"
          onPress={onPressAdd}
          style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}>
          <Icon name="plus" size={20} color={colors.neutral.surface} />
          <Text style={styles.fabText}>Tambah Murid</Text>
        </Pressable>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  headerBox: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[16],
    paddingBottom: spacing[8],
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
  },
  titleCol: {
    flex: 1,
  },
  countPill: {
    backgroundColor: colors.primary[50],
    borderWidth: 1,
    borderColor: colors.primary[200],
    borderRadius: radius.chip,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[4],
  },
  countText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    color: colors.primary[700],
  },
  searchBox: {
    marginTop: spacing[12],
  },
  chipsScroll: {
    paddingTop: spacing[12],
    paddingBottom: spacing[4],
    gap: spacing[8],
  },
  filterChip: {
    minHeight: 36,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
    borderRadius: radius.chip,
    backgroundColor: colors.neutral.surface,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterChipActive: {
    backgroundColor: colors.primary[600],
    borderColor: colors.primary[600],
  },
  filterChipText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    color: colors.neutral.textPrimary,
  },
  filterChipTextActive: {
    color: colors.neutral.surface,
  },
  listContent: {
    paddingHorizontal: spacing[20],
    paddingTop: spacing[8],
    paddingBottom: 92,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  loaderMore: {
    marginVertical: spacing[16],
  },
  emptyBox: {
    alignItems: 'center',
    paddingHorizontal: spacing[24],
    paddingVertical: spacing[32],
  },
  emptyCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary[50],
    borderWidth: 1.5,
    borderColor: colors.primary[200],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[16],
  },
  emptySearchCircle: {
    backgroundColor: colors.secondary.soft,
    borderColor: colors.secondary[500],
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: spacing[8],
  },
  emptyDesc: {
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    marginBottom: spacing[20],
  },
  fab: {
    position: 'absolute',
    right: spacing[20],
    bottom: spacing[16],
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    backgroundColor: colors.primary[600],
    borderRadius: radius.button,
    paddingHorizontal: spacing[16],
    elevation: 3,
  },
  fabPressed: {
    opacity: 0.9,
  },
  fabText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 14,
    color: colors.neutral.surface,
  },
});

export const StudentListView = memo(StudentListViewComponent);
