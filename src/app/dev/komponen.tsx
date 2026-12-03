import { Redirect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AppBar,
  BottomNav,
  Button,
  Card,
  Icon,
  Input,
  StatusChip,
  type BottomNavKey,
  type StatusChipVariant,
} from '@/components';
import { formatTanggalIndonesia, type SelectOption } from '@/components/Input';
import { APP_NAME, SCHOOL_NAME } from '@/config';
import { colors, spacing, typography } from '@/theme';

const STATUS_VARIANTS: readonly StatusChipVariant[] = [
  'lunas',
  'belumBayar',
  'terlambat',
  'aktif',
  'nonaktif',
  'hadir',
  'izin',
  'sakit',
  'alpa',
];

const CLASS_OPTIONS: readonly SelectOption[] = [
  { label: 'Kelompok Bermain (2-3 Tahun)', value: 'kb' },
  { label: 'Kelompok A (4-5 Tahun)', value: 'tk-a' },
  { label: 'Kelompok B (5-6 Tahun)', value: 'tk-b' },
  { label: 'Kelas Persiapan SD', value: 'persiapan' },
  { label: 'Kelas Ekstrakurikuler Tari', value: 'ekskul-tari' },
  { label: 'Kelas Ekstrakurikuler Lukis', value: 'ekskul-lukis' },
];

export default function ComponentShowcaseScreen() {
  if (!__DEV__) {
    return <Redirect href="/" />;
  }
  return <ComponentShowcaseContent />;
}

function ComponentShowcaseContent() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('rahasia123');
  const [selectedClass, setSelectedClass] = useState('tk-b');
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    () => new Date(2026, 11, 2)
  );
  const [amount, setAmount] = useState('250.000');
  const [note, setNote] = useState('');
  const [activeTab, setActiveTab] = useState<BottomNavKey>('beranda');
  const [infoText, setInfoText] = useState(`Layar uji komponen ${APP_NAME}`);

  const handleBack = useCallback(() => {
    setInfoText('Tombol kembali ditekan');
  }, []);

  const handleBell = useCallback(() => {
    setInfoText('Tombol notifikasi ditekan');
  }, []);

  const handleSave = useCallback(() => {
    setInfoText(`Disimpan untuk ${SCHOOL_NAME}`);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <AppBar
        title={SCHOOL_NAME}
        onBack={handleBack}
        rightIcon="bell"
        onPressRight={handleBell}
        rightAccessibilityLabel="Notifikasi"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={typography.h1}>Uji Komponen UI</Text>
        <Text style={[typography.caption, styles.subtitle]}>{infoText}</Text>

        {/* 1. Button */}
        <Text style={styles.sectionTitle}>1. Button</Text>
        <Card style={styles.sectionCard}>
          <View style={styles.rowWrap}>
            <Button label="Simpan (L)" size="lg" onPress={handleSave} />
            <Button label="Simpan (M)" size="md" onPress={handleSave} />
            <Button label="Simpan (S)" size="sm" onPress={handleSave} />
          </View>
          <View style={[styles.rowWrap, styles.gapTop]}>
            <Button
              label="Secondary"
              variant="secondary"
              onPress={handleSave}
            />
            <Button label="Ghost" variant="ghost" onPress={handleSave} />
            <Button label="Hapus" variant="danger" onPress={handleSave} />
          </View>
          <View style={[styles.rowWrap, styles.gapTop]}>
            <Button label="Nonaktif" disabled onPress={handleSave} />
            <Button label="Memproses..." loading onPress={handleSave} />
          </View>
        </Card>

        {/* 2. StatusChip */}
        <Text style={styles.sectionTitle}>2. StatusChip</Text>
        <Card style={styles.sectionCard}>
          <View style={styles.rowWrap}>
            {STATUS_VARIANTS.map((variant) => (
              <StatusChip key={variant} variant={variant} />
            ))}
          </View>
        </Card>

        {/* 3. Input */}
        <Text style={styles.sectionTitle}>3. Input</Text>
        <Card style={styles.sectionCard}>
          <Input
            label="Nama Lengkap Murid"
            placeholder="Contoh: Aisyah Putri Rahma"
            value={name}
            onChangeText={setName}
          />
          <Input
            label="Nomor Induk Siswa (Error)"
            value="2026-AB"
            error="Format NIS harus berupa 8 digit angka"
            containerStyle={styles.gapTop}
          />
          <Input
            label="Tahun Ajaran (Nonaktif)"
            value="2026/2027 - Ganjil"
            disabled
            containerStyle={styles.gapTop}
          />
          <Input
            label="Kata Sandi"
            type="password"
            value={password}
            onChangeText={setPassword}
            containerStyle={styles.gapTop}
          />
          <Input
            label="Kelompok Belajar"
            type="select"
            options={CLASS_OPTIONS}
            value={selectedClass}
            onChange={setSelectedClass}
            placeholder="Pilih kelompok belajar"
            containerStyle={styles.gapTop}
          />
          <Text style={styles.selectedInfo}>
            Kelompok terpilih: {selectedClass || '-'}
          </Text>
          <Input
            label="Tanggal Kegiatan"
            type="date"
            value={selectedDate}
            onChange={setSelectedDate}
            minimumDate={new Date(2020, 0, 1)}
            maximumDate={new Date(2030, 11, 31)}
            placeholder="Pilih tanggal"
            containerStyle={styles.gapTop}
          />
          <Text style={styles.selectedInfo}>
            Tanggal terpilih:{' '}
            {selectedDate ? formatTanggalIndonesia(selectedDate) : '-'}
          </Text>
          <Input
            label="Nominal Setoran / SPP"
            type="currency"
            value={amount}
            onChangeText={setAmount}
            containerStyle={styles.gapTop}
          />
          <Input
            label="Catatan Perkembangan Anak"
            type="textarea"
            placeholder="Tulis catatan singkat..."
            value={note}
            onChangeText={setNote}
            containerStyle={styles.gapTop}
          />
        </Card>

        {/* 4. Card */}
        <Text style={styles.sectionTitle}>4. Card</Text>
        <Card variant="soft" style={styles.sectionCard}>
          <View style={styles.cardRow}>
            <View style={styles.iconCircle}>
              <Icon name="megaphone" size={20} color={colors.primary[600]} />
            </View>
            <View style={styles.cardBody}>
              <Text style={typography.h2}>Pengumuman {SCHOOL_NAME}</Text>
              <Text style={[typography.body, styles.cardDesc]}>
                Kegiatan belajar berjalan normal. Mohon ananda hadir tepat waktu.
              </Text>
            </View>
          </View>
        </Card>

        <Card
          onPress={() => setInfoText('Kartu murid ditekan')}
          style={styles.sectionCard}>
          <View style={styles.cardBetween}>
            <View style={styles.cardRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>AP</Text>
              </View>
              <View style={styles.cardBody}>
                <Text style={typography.bodySemiBold}>Aisyah Putri Rahma</Text>
                <Text style={typography.caption}>
                  Kelompok B • NIS 20260104
                </Text>
              </View>
            </View>
            <StatusChip variant="aktif" />
          </View>
        </Card>
      </ScrollView>

      <BottomNav activeKey={activeTab} onSelect={setActiveTab} />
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
  subtitle: {
    marginTop: spacing[4],
    marginBottom: spacing[16],
  },
  sectionTitle: {
    ...typography.h2,
    marginTop: spacing[16],
    marginBottom: spacing[8],
  },
  sectionCard: {
    marginBottom: spacing[12],
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
    alignItems: 'center',
  },
  gapTop: {
    marginTop: spacing[12],
  },
  selectedInfo: {
    ...typography.caption,
    color: colors.primary[600],
    marginTop: spacing[4],
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[12],
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.secondary.soft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[12],
  },
  avatarText: {
    ...typography.bodySemiBold,
    color: '#9A6300',
  },
  cardBody: {
    flex: 1,
  },
  cardDesc: {
    marginTop: spacing[4],
    color: colors.neutral.textSecondary,
  },
});
