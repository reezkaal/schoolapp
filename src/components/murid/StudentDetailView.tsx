import React, { memo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBar, Button, Card, StatusChip } from '@/components';
import { StudentAvatar } from '@/components/murid/StudentAvatar';
import { type StudentRecord } from '@/services/murid';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';
import { formatRupiah, formatTanggalIndo } from '@/utils/formatters';

type DetailTabKey =
  | 'profil'
  | 'tabungan'
  | 'spp'
  | 'kehadiran'
  | 'perkembangan'
  | 'orangTua';

const DETAIL_TABS: readonly { key: DetailTabKey; label: string }[] = [
  { key: 'profil', label: 'Profil' },
  { key: 'tabungan', label: 'Tabungan' },
  { key: 'spp', label: 'SPP' },
  { key: 'kehadiran', label: 'Kehadiran' },
  { key: 'perkembangan', label: 'Perkembangan' },
  { key: 'orangTua', label: 'Orang Tua' },
];

interface StudentDetailViewProps {
  student: StudentRecord;
  canManage: boolean;
  onBack: () => void;
  onEdit?: () => void;
  onRequestDelete?: () => void;
}

function StudentDetailViewComponent({
  student,
  canManage,
  onBack,
  onEdit,
  onRequestDelete,
}: StudentDetailViewProps) {
  const [activeTab, setActiveTab] = useState<DetailTabKey>('profil');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppBar title="Detail Murid" onBack={onBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Card style={styles.heroCard}>
          <View style={styles.heroRow}>
            <StudentAvatar
              nama={student.nama}
              fotoUri={student.fotoUri}
              size={56}
              tone={student.status === 'nonaktif' ? 'neutral' : 'amber'}
            />
            <View style={styles.heroInfo}>
              <Text style={typography.h2} numberOfLines={2}>
                {student.nama}
              </Text>
              <Text style={styles.heroSub} numberOfLines={2}>
                NIS {student.nis} • {student.kelas}
              </Text>
              <StatusChip variant={student.status} style={styles.statusChip} />
            </View>
          </View>
        </Card>

        <View style={styles.tabsWrap}>
          {DETAIL_TABS.map((tab) => {
            const active = tab.key === activeTab;
            return (
              <Pressable
                key={tab.key}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => setActiveTab(tab.key)}
                style={[styles.tabPill, active && styles.tabPillActive]}>
                <Text
                  style={[styles.tabText, active && styles.tabTextActive]}
                  numberOfLines={1}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {activeTab === 'profil' ? (
          <>
            <Card elevated={false} style={styles.sectionCard}>
              <Text style={[typography.h2, styles.cardTitle]}>
                Data Pribadi & Kesehatan
              </Text>

              <View style={styles.infoRow}>
                <Text style={typography.caption}>Jenis Kelamin</Text>
                <Text style={typography.bodySemiBold}>
                  {student.jenisKelamin}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={typography.caption}>Tanggal Lahir</Text>
                <Text style={typography.bodySemiBold}>
                  {formatTanggalIndo(student.tanggalLahir)}
                </Text>
              </View>

              <View style={styles.infoBlock}>
                <Text style={typography.caption}>Alamat</Text>
                <Text style={[typography.body, styles.addressText]}>
                  {student.alamat || '-'}
                </Text>
              </View>

              <View style={styles.healthBox}>
                <Text style={styles.healthTitle}>
                  Alergi / Catatan Kesehatan
                </Text>
                <Text style={styles.healthDesc}>
                  {student.catatanKesehatan}
                </Text>
              </View>
            </Card>

            <Card elevated={false} style={styles.sectionCard}>
              <Text style={typography.caption}>Wali Utama</Text>
              <Text style={[typography.bodySemiBold, styles.waliName]}>
                {student.namaWali} ({student.hubunganWali})
              </Text>
              <Text style={styles.phoneText}>{student.noHpWali}</Text>
            </Card>
          </>
        ) : null}

        {activeTab === 'tabungan' ? (
          <Card elevated={false} style={styles.sectionCard}>
            <Text style={typography.caption}>Saldo Tabungan Saat Ini</Text>
            <Text style={styles.bigAmount}>
              {formatRupiah(student.saldoTabungan)}
            </Text>
            <Text style={styles.tabHint}>
              Rincian riwayat setoran dan penarikan tersedia pada modul
              Tabungan.
            </Text>
          </Card>
        ) : null}

        {activeTab === 'spp' ? (
          <Card elevated={false} style={styles.sectionCard}>
            <Text style={[typography.h2, styles.cardTitle]}>
              Status SPP Bulan Ini
            </Text>
            <StatusChip variant={student.sppStatusBulanIni} />
            <Text style={styles.tabHint}>
              Riwayat tagihan lengkap tersedia pada modul SPP.
            </Text>
          </Card>
        ) : null}

        {activeTab === 'kehadiran' ? (
          <Card elevated={false} style={styles.sectionCard}>
            <Text style={[typography.h2, styles.cardTitle]}>
              Rekap Kehadiran Bulan Ini
            </Text>
            <Text style={styles.bigAmount}>
              {student.hadirBulanIni} / {student.totalHariBulanIni} Hari
            </Text>
            <Text style={styles.tabHint}>
              Catatan absensi harian tersedia pada modul Absensi.
            </Text>
          </Card>
        ) : null}

        {activeTab === 'perkembangan' ? (
          <Card elevated={false} style={styles.sectionCard}>
            <Text style={[typography.h2, styles.cardTitle]}>
              Catatan Perkembangan Terbaru
            </Text>
            <Text style={typography.body}>{student.perkembanganSingkat}</Text>
          </Card>
        ) : null}

        {activeTab === 'orangTua' ? (
          <Card elevated={false} style={styles.sectionCard}>
            <Text style={[typography.h2, styles.cardTitle]}>
              Data Orang Tua / Wali
            </Text>
            <View style={styles.infoRow}>
              <Text style={typography.caption}>Nama Wali</Text>
              <Text style={typography.bodySemiBold}>{student.namaWali}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={typography.caption}>Hubungan</Text>
              <Text style={typography.bodySemiBold}>{student.hubunganWali}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={typography.caption}>Nomor HP</Text>
              <Text style={styles.phoneText}>{student.noHpWali}</Text>
            </View>
          </Card>
        ) : null}
      </ScrollView>

      {canManage ? (
        <View style={styles.footerActions}>
          <Button
            label="Edit Data"
            variant="ghost"
            size="lg"
            onPress={onEdit}
            style={styles.footerBtn}
          />
          <Button
            label="Hapus Murid"
            variant="danger"
            size="lg"
            onPress={onRequestDelete}
            style={styles.footerBtn}
          />
        </View>
      ) : null}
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
  heroCard: {
    marginBottom: spacing[12],
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
  },
  heroInfo: {
    flex: 1,
  },
  heroSub: {
    ...typography.caption,
    marginTop: 2,
  },
  statusChip: {
    marginTop: spacing[8],
  },
  tabsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
    marginBottom: spacing[16],
  },
  tabPill: {
    minHeight: 44,
    paddingHorizontal: spacing[12],
    borderRadius: radius.chip,
    backgroundColor: colors.neutral.surface,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: colors.primary[600],
    borderColor: colors.primary[600],
  },
  tabText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    color: colors.neutral.textPrimary,
  },
  tabTextActive: {
    color: colors.neutral.surface,
  },
  sectionCard: {
    marginBottom: spacing[12],
  },
  cardTitle: {
    marginBottom: spacing[12],
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing[8],
    marginBottom: spacing[8],
  },
  infoBlock: {
    marginTop: spacing[4],
    marginBottom: spacing[12],
  },
  addressText: {
    marginTop: spacing[4],
  },
  healthBox: {
    backgroundColor: colors.secondary.soft,
    borderRadius: radius.button,
    padding: spacing[12],
  },
  healthTitle: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    color: colors.neutral.textPrimary,
    marginBottom: spacing[4],
  },
  healthDesc: {
    ...typography.caption,
    color: colors.neutral.textPrimary,
  },
  waliName: {
    marginTop: spacing[4],
  },
  phoneText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 14,
    color: colors.primary[600],
    marginTop: spacing[4],
  },
  bigAmount: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 22,
    lineHeight: 30,
    color: colors.primary[600],
    marginTop: spacing[4],
    marginBottom: spacing[8],
  },
  tabHint: {
    ...typography.caption,
    marginTop: spacing[8],
  },
  footerActions: {
    flexDirection: 'row',
    gap: spacing[12],
    paddingHorizontal: spacing[20],
    paddingVertical: spacing[12],
    backgroundColor: colors.neutral.surface,
    borderTopWidth: 1,
    borderTopColor: colors.neutral.border,
  },
  footerBtn: {
    flex: 1,
  },
});

export const StudentDetailView = memo(StudentDetailViewComponent);
