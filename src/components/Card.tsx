import React, { memo, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { colors, radius, shadows, spacing } from '@/theme';

export type CardVariant = 'default' | 'soft';

export interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  elevated?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

function CardComponent({
  children,
  variant = 'default',
  elevated = true,
  onPress,
  style,
}: CardProps) {
  const containerStyle = [
    styles.base,
    variant === 'soft' ? styles.soft : styles.default,
    elevated ? shadows.soft : shadows.none,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [
          ...containerStyle,
          pressed && styles.pressed,
        ]}>
        {children}
      </Pressable>
    );
  }

  return <View style={containerStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.card,
    padding: spacing[16],
    borderWidth: 1,
  },
  default: {
    backgroundColor: colors.neutral.surface,
    borderColor: colors.neutral.border,
  },
  soft: {
    backgroundColor: colors.primary[50],
    borderColor: colors.primary[200],
  },
  pressed: {
    opacity: 0.92,
  },
});

export const Card = memo(CardComponent);
