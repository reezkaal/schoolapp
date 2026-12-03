import React, { memo } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { colors, fontFamilies, radius, spacing } from '@/theme';

export type StatusChipVariant =
  | 'lunas'
  | 'belumBayar'
  | 'terlambat'
  | 'aktif'
  | 'nonaktif'
  | 'hadir'
  | 'izin'
  | 'sakit'
  | 'alpa';

export interface StatusChipProps {
  variant: StatusChipVariant;
  label?: string;
  style?: ViewStyle;
}

const CHIP_CONFIG: Record<
  StatusChipVariant,
  { defaultLabel: string; bg: string; dot: string; text: string }
> = {
  lunas: {
    defaultLabel: 'Lunas',
    bg: colors.semantic.successSoft,
    dot: colors.semantic.success,
    text: colors.primary[700],
  },
  belumBayar: {
    defaultLabel: 'Belum Bayar',
    bg: colors.semantic.warningSoft,
    dot: colors.semantic.warning,
    text: '#9A6300',
  },
  terlambat: {
    defaultLabel: 'Terlambat',
    bg: colors.semantic.errorSoft,
    dot: colors.semantic.error,
    text: '#B93831',
  },
  aktif: {
    defaultLabel: 'Aktif',
    bg: colors.primary[50],
    dot: colors.primary[500],
    text: colors.primary[700],
  },
  nonaktif: {
    defaultLabel: 'Nonaktif',
    bg: colors.neutral.surfaceAlt,
    dot: colors.neutral.textSecondary,
    text: colors.neutral.textSecondary,
  },
  hadir: {
    defaultLabel: 'Hadir',
    bg: colors.semantic.successSoft,
    dot: colors.semantic.success,
    text: colors.primary[700],
  },
  izin: {
    defaultLabel: 'Izin',
    bg: colors.semantic.infoSoft,
    dot: colors.semantic.info,
    text: '#1F6AB8',
  },
  sakit: {
    defaultLabel: 'Sakit',
    bg: colors.accent.lavenderSoft,
    dot: colors.accent.lavender,
    text: '#5B4B9E',
  },
  alpa: {
    defaultLabel: 'Alpa',
    bg: colors.semantic.errorSoft,
    dot: colors.semantic.error,
    text: '#B93831',
  },
};

function StatusChipComponent({ variant, label, style }: StatusChipProps) {
  const cfg = CHIP_CONFIG[variant];

  return (
    <View style={[styles.chip, { backgroundColor: cfg.bg }, style]}>
      <View style={[styles.dot, { backgroundColor: cfg.dot }]} />
      <Text numberOfLines={1} style={[styles.label, { color: cfg.text }]}>
        {label ?? cfg.defaultLabel}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.chip,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[4],
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: spacing[8],
  },
  label: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
  },
});

export const StatusChip = memo(StatusChipComponent);
