import React, { memo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type ViewStyle,
} from 'react-native';

import { colors, fontFamilies, radius, spacing } from '@/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'lg' | 'md' | 'sm';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const VARIANT_STYLES: Record<
  ButtonVariant,
  { bg: string; pressedBg: string; text: string; border?: string }
> = {
  primary: {
    bg: colors.primary[600],
    pressedBg: colors.primary[700],
    text: colors.neutral.surface,
  },
  secondary: {
    bg: colors.secondary[500],
    pressedBg: '#E69F35',
    text: colors.neutral.textPrimary,
  },
  ghost: {
    bg: colors.primary[50],
    pressedBg: colors.primary[100],
    text: colors.primary[600],
    border: colors.primary[500],
  },
  danger: {
    bg: colors.semantic.error,
    pressedBg: '#C8433B',
    text: colors.neutral.surface,
  },
};

const SIZE_STYLES: Record<
  ButtonSize,
  { minHeight: number; paddingHorizontal: number; fontSize: number }
> = {
  lg: { minHeight: 48, paddingHorizontal: spacing[20], fontSize: 15 },
  md: { minHeight: 44, paddingHorizontal: spacing[16], fontSize: 14 },
  sm: { minHeight: 36, paddingHorizontal: spacing[12], fontSize: 13 },
};

function ButtonComponent({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const palette = VARIANT_STYLES[variant];
  const sizeSpec = SIZE_STYLES[size];

  const textColor = isDisabled ? colors.neutral.textSecondary : palette.text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      hitSlop={size === 'sm' ? 4 : undefined}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: sizeSpec.minHeight,
          paddingHorizontal: sizeSpec.paddingHorizontal,
          backgroundColor: isDisabled
            ? colors.neutral.surfaceAlt
            : pressed
              ? palette.pressedBg
              : palette.bg,
          borderColor: isDisabled
            ? colors.neutral.border
            : (palette.border ?? 'transparent'),
          borderWidth: palette.border || isDisabled ? 1 : 0,
        },
        fullWidth && styles.fullWidth,
        style,
      ]}
      {...rest}>
      {loading && (
        <ActivityIndicator
          size="small"
          color={textColor}
          style={styles.spinner}
        />
      )}
      <Text
        numberOfLines={1}
        style={[
          styles.label,
          { color: textColor, fontSize: sizeSpec.fontSize },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.button,
    minWidth: 44,
  },
  fullWidth: {
    width: '100%',
  },
  spinner: {
    marginRight: spacing[8],
  },
  label: {
    fontFamily: fontFamilies.bodySemiBold,
    includeFontPadding: false,
  },
});

export const Button = memo(ButtonComponent);
