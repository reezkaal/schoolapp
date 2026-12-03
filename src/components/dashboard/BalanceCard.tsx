import React, { memo } from 'react';
import { StyleSheet, Text } from 'react-native';

import { Card } from '@/components';
import { colors, fontFamilies, spacing, typography } from '@/theme';
import { formatRupiah } from '@/utils/formatters';

interface BalanceCardProps {
  label: string;
  amount: number;
  amountColor?: string;
  onPress?: () => void;
}

function BalanceCardComponent({
  label,
  amount,
  amountColor = colors.neutral.textPrimary,
  onPress,
}: BalanceCardProps) {
  return (
    <Card elevated={false} onPress={onPress} style={styles.card}>
      <Text style={styles.label} numberOfLines={2}>
        {label}
      </Text>
      <Text
        style={[styles.amount, { color: amountColor }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.85}>
        {formatRupiah(amount)}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: spacing[12],
    minHeight: 72,
    justifyContent: 'center',
  },
  label: {
    ...typography.caption,
    marginBottom: spacing[4],
  },
  amount: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 16,
    lineHeight: 22,
  },
});

export const BalanceCard = memo(BalanceCardComponent);
