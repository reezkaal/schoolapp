import React, { memo } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';

interface DeleteStudentModalProps {
  visible: boolean;
  studentName: string;
  studentNis: string;
  willDeactivate: boolean;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteStudentModalComponent({
  visible,
  studentName,
  studentNis,
  willDeactivate,
  loading = false,
  onCancel,
  onConfirm,
}: DeleteStudentModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <Pressable
          accessibilityLabel="Tutup dialog"
          style={styles.backdrop}
          onPress={loading ? undefined : onCancel}
        />
        <View style={styles.dialog}>
          <View style={styles.iconCircle}>
            <Text style={styles.exclamation}>!</Text>
          </View>

          <Text style={[typography.h2, styles.title]}>
            {willDeactivate ? 'Nonaktifkan Data Murid?' : 'Hapus Data Murid?'}
          </Text>

          <Text style={[typography.body, styles.desc]}>
            {willDeactivate
              ? `Murid ${studentName} (NIS ${studentNis}) memiliki riwayat tabungan atau SPP. Data tidak dihapus permanen, melainkan dinonaktifkan.`
              : `Data ${studentName} (NIS ${studentNis}) beserta catatan kelasnya akan dihapus permanen.`}
          </Text>

          <View style={styles.actionsRow}>
            <Button
              label="Batal"
              variant="ghost"
              size="md"
              disabled={loading}
              onPress={onCancel}
              style={styles.actionBtn}
            />
            <Button
              label={willDeactivate ? 'Nonaktifkan' : 'Hapus'}
              variant="danger"
              size="md"
              loading={loading}
              onPress={onConfirm}
              style={styles.actionBtn}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing[24],
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(43, 45, 66, 0.5)',
  },
  dialog: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.card,
    padding: spacing[20],
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.neutral.border,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.semantic.errorSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[12],
  },
  exclamation: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 22,
    color: colors.semantic.error,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing[8],
  },
  desc: {
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    marginBottom: spacing[20],
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing[12],
    width: '100%',
  },
  actionBtn: {
    flex: 1,
  },
});

export const DeleteStudentModal = memo(DeleteStudentModalComponent);
