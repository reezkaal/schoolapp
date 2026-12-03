import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies, radius, spacing } from '@/theme';

export interface QuickActionItem {
  key: string;
  label: string;
  tone: 'primary' | 'amber' | 'neutral';
  onPress: () => void;
}

const TONE_STYLE: Record<
  QuickActionItem['tone'],
  { bg: string; border: string; text: string }
> = {
  primary: {
    bg: colors.primary[600],
    border: colors.primary[600],
    text: colors.neutral.surface,
  },
  amber: {
    bg: colors.secondary.soft,
    border: colors.secondary[500],
    text: colors.neutral.textPrimary,
  },
  neutral: {
    bg: colors.neutral.surface,
    border: colors.neutral.border,
    text: colors.neutral.textPrimary,
  },
};

function QuickActionsRowComponent({
  items,
}: {
  items: readonly QuickActionItem[];
}) {
  return (
    <View style={styles.row}>
      {items.map((item) => {
        const tone = TONE_STYLE[item.tone];
        return (
          <Pressable
            key={item.key}
            accessibilityRole="button"
            onPress={item.onPress}
            style={({ pressed }) => [
              styles.pill,
              { backgroundColor: tone.bg, borderColor: tone.border },
              pressed && styles.pressed,
            ]}>
            <Text style={[styles.label, { color: tone.text }]} numberOfLines={1}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[8],
    marginBottom: spacing[16],
  },
  pill: {
    flexGrow: 1,
    minHeight: 44,
    minWidth: 96,
    borderRadius: radius.chip,
    borderWidth: 1,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 13,
    lineHeight: 18,
  },
});

export const QuickActionsRow = memo(QuickActionsRowComponent);
