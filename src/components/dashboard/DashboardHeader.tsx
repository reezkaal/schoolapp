import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components';
import { SCHOOL_NAME } from '@/config';
import { type UserRole } from '@/services/auth';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';

interface DashboardHeaderProps {
  role: UserRole;
  roleLabel: string;
  greetingName: string;
  onPressNotification: () => void;
}

const ROLE_PALETTE: Record<
  UserRole,
  { bg: string; dot: string; text: string; border: string }
> = {
  admin: {
    bg: colors.role.adminSoft,
    dot: colors.role.admin,
    text: colors.primary[700],
    border: colors.primary[300],
  },
  guru: {
    bg: colors.role.guruSoft,
    dot: colors.role.guru,
    text: '#1F6AB8',
    border: '#9CC8F2',
  },
  wali: {
    bg: colors.role.waliSoft,
    dot: colors.role.wali,
    text: '#5B4B9E',
    border: '#CBC0F5',
  },
};

function DashboardHeaderComponent({
  role,
  roleLabel,
  greetingName,
  onPressNotification,
}: DashboardHeaderProps) {
  const palette = ROLE_PALETTE[role];

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.leftCol}>
          <View
            style={[
              styles.roleBadge,
              { backgroundColor: palette.bg, borderColor: palette.border },
            ]}>
            <View style={[styles.dot, { backgroundColor: palette.dot }]} />
            <Text style={[styles.roleText, { color: palette.text }]}>
              {roleLabel}
            </Text>
          </View>
          <Text numberOfLines={1} style={styles.schoolName}>
            {SCHOOL_NAME}
          </Text>
        </View>

        <Pressable
          accessibilityLabel="Notifikasi"
          accessibilityRole="button"
          onPress={onPressNotification}
          style={({ pressed }) => [
            styles.bellBtn,
            pressed && styles.bellPressed,
          ]}>
          <Icon name="bell" size={20} color={colors.neutral.textPrimary} />
        </Pressable>
      </View>

      <Text style={[typography.h1, styles.greeting]} numberOfLines={2}>
        Halo, {greetingName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing[16],
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[8],
    marginBottom: spacing[8],
  },
  leftCol: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing[8],
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.chip,
    borderWidth: 1,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[4],
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: spacing[8],
  },
  roleText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
  },
  schoolName: {
    ...typography.caption,
    flexShrink: 1,
  },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.neutral.surface,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellPressed: {
    opacity: 0.75,
  },
  greeting: {
    flexShrink: 1,
  },
});

export const DashboardHeader = memo(DashboardHeaderComponent);
