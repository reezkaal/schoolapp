import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { Icon, type IconName } from '@/components/Icon';
import { colors, radius, spacing, typography } from '@/theme';

export interface AppBarProps {
  title: string;
  onBack?: () => void;
  rightIcon?: IconName;
  onPressRight?: () => void;
  rightAccessibilityLabel?: string;
  style?: ViewStyle;
}

function AppBarComponent({
  title,
  onBack,
  rightIcon,
  onPressRight,
  rightAccessibilityLabel = 'Aksi',
  style,
}: AppBarProps) {
  return (
    <View style={[styles.container, style]}>
      {onBack ? (
        <Pressable
          accessibilityLabel="Kembali"
          accessibilityRole="button"
          onPress={onBack}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.iconButtonPressed,
          ]}>
          <Icon
            name="chevronLeft"
            size={22}
            color={colors.neutral.textPrimary}
          />
        </Pressable>
      ) : (
        <View style={styles.placeholder} />
      )}

      <Text numberOfLines={1} style={styles.title}>
        {title}
      </Text>

      {rightIcon && onPressRight ? (
        <Pressable
          accessibilityLabel={rightAccessibilityLabel}
          accessibilityRole="button"
          onPress={onPressRight}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.iconButtonPressed,
          ]}>
          <Icon
            name={rightIcon}
            size={20}
            color={colors.neutral.textPrimary}
          />
        </Pressable>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[8],
    backgroundColor: colors.neutral.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral.border,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radius.chip,
    backgroundColor: colors.neutral.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonPressed: {
    opacity: 0.75,
  },
  placeholder: {
    width: 44,
    height: 44,
  },
  title: {
    ...typography.h2,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: spacing[8],
  },
});

export const AppBar = memo(AppBarComponent);
