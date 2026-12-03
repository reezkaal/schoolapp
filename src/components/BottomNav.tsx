import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { Icon, type IconName } from '@/components/Icon';
import { colors, fontFamilies, radius, spacing } from '@/theme';

export type BottomNavKey =
  | 'beranda'
  | 'murid'
  | 'absensi'
  | 'tabungan'
  | 'atur';

export interface BottomNavItem {
  key: BottomNavKey;
  label: string;
  icon: IconName;
}

export const DEFAULT_BOTTOM_NAV_ITEMS: readonly BottomNavItem[] = [
  { key: 'beranda', label: 'Beranda', icon: 'home' },
  { key: 'murid', label: 'Murid', icon: 'users' },
  { key: 'absensi', label: 'Absensi', icon: 'absensi' },
  { key: 'tabungan', label: 'Tabungan', icon: 'wallet' },
  { key: 'atur', label: 'Atur', icon: 'settings' },
];

export interface BottomNavProps {
  activeKey: BottomNavKey;
  onSelect: (key: BottomNavKey) => void;
  items?: readonly BottomNavItem[];
  style?: ViewStyle;
}

function BottomNavComponent({
  activeKey,
  onSelect,
  items = DEFAULT_BOTTOM_NAV_ITEMS,
  style,
}: BottomNavProps) {
  return (
    <View style={[styles.container, style]}>
      {items.map((item) => {
        const active = item.key === activeKey;
        const tintColor = active
          ? colors.primary[600]
          : colors.neutral.textSecondary;

        return (
          <Pressable
            key={item.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(item.key)}
            style={({ pressed }) => [
              styles.tab,
              active && styles.tabActive,
              pressed && styles.tabPressed,
            ]}>
            <Icon name={item.icon} size={22} color={tintColor} />
            <Text
              numberOfLines={1}
              style={[styles.label, active && styles.labelActive]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.neutral.surface,
    borderTopWidth: 1,
    borderTopColor: colors.neutral.border,
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[8],
  },
  tab: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.button,
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[4],
  },
  tabActive: {
    backgroundColor: colors.primary[50],
  },
  tabPressed: {
    opacity: 0.8,
  },
  label: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 11,
    lineHeight: 14,
    color: colors.neutral.textSecondary,
    marginTop: 2,
  },
  labelActive: {
    fontFamily: fontFamilies.bodySemiBold,
    color: colors.primary[600],
  },
});

export const BottomNav = memo(BottomNavComponent);
