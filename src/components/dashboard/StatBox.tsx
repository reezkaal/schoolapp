import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies, radius, spacing, typography } from '@/theme';

interface StatBoxProps {
  value: number | string;
  label: string;
  backgroundColor: string;
  valueColor?: string;
}

function StatBoxComponent({
  value,
  label,
  backgroundColor,
  valueColor = colors.neutral.textPrimary,
}: StatBoxProps) {
  return (
    <View style={[styles.box, { backgroundColor }]}>
      <Text style={[styles.value, { color: valueColor }]} numberOfLines={1}>
        {value}
      </Text>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    borderRadius: radius.button,
    paddingVertical: spacing[12],
    paddingHorizontal: spacing[8],
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontFamily: fontFamilies.headingBold,
    fontSize: 20,
    lineHeight: 26,
  },
  label: {
    ...typography.caption,
    marginTop: 2,
    textAlign: 'center',
  },
});

export const StatBox = memo(StatBoxComponent);
