import { Image } from 'expo-image';
import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fontFamilies } from '@/theme';

interface StudentAvatarProps {
  nama: string;
  fotoUri?: string;
  size?: number;
  tone?: 'amber' | 'teal' | 'lavender' | 'neutral';
}

const TONE_MAP = {
  amber: {
    bg: colors.secondary.soft,
    border: colors.secondary[500],
    text: '#9A6300',
  },
  teal: {
    bg: colors.primary[50],
    border: colors.primary[300],
    text: colors.primary[700],
  },
  lavender: {
    bg: colors.accent.lavenderSoft,
    border: colors.accent.lavender,
    text: '#5B4B9E',
  },
  neutral: {
    bg: colors.neutral.surfaceAlt,
    border: colors.neutral.border,
    text: colors.neutral.textSecondary,
  },
} as const;

function getInitials(nama: string): string {
  const parts = nama.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function StudentAvatarComponent({
  nama,
  fotoUri,
  size = 44,
  tone = 'amber',
}: StudentAvatarProps) {
  const palette = TONE_MAP[tone];
  const radiusStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  if (fotoUri) {
    return (
      <Image
        source={{ uri: fotoUri }}
        style={[
          styles.image,
          radiusStyle,
          { borderColor: palette.border },
        ]}
        contentFit="cover"
        cachePolicy="memory-disk"
      />
    );
  }

  return (
    <View
      style={[
        styles.circle,
        radiusStyle,
        { backgroundColor: palette.bg, borderColor: palette.border },
      ]}>
      <Text
        style={[
          styles.initials,
          { color: palette.text, fontSize: Math.round(size * 0.34) },
        ]}>
        {getInitials(nama)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    borderWidth: 1.5,
  },
  initials: {
    fontFamily: fontFamilies.headingBold,
  },
});

export const StudentAvatar = memo(StudentAvatarComponent);
