import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, StatusChip } from '@/components';
import { type UnpaidSppItem } from '@/services/dashboard';
import { colors, spacing, typography } from '@/theme';
import { formatRupiah } from '@/utils/formatters';

interface SppStatusCardProps {
  item: UnpaidSppItem;
  onPress?: () => void;
}

function SppStatusCardComponent({ item, onPress }: SppStatusCardProps) {
  return (
    <Card elevated={false} onPress={onPress} style={styles.card}>
      <View style={styles.row}>
        <View style={styles.infoCol}>
          <Text style={typography.bodySemiBold} numberOfLines={1}>
            {item.namaMurid} • {item.kelas}
          </Text>
          <Text style={styles.subText} numberOfLines={2}>
            {formatRupiah(item.nominal)} • {item.keterangan}
          </Text>
        </View>
        <StatusChip variant={item.status} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing[8],
    padding: spacing[12],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
  },
  infoCol: {
    flex: 1,
  },
  subText: {
    ...typography.caption,
    color: colors.neutral.textSecondary,
    marginTop: spacing[4],
  },
});

export const SppStatusCard = memo(SppStatusCardComponent);
