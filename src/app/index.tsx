import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { SCHOOL_NAME } from '@/config';
import { getHomeRouteForRole, useAuth } from '@/context/AuthContext';
import { colors, spacing, typography } from '@/theme';
import { getHasSeenOnboarding } from '@/utils/onboardingStorage';

export default function SplashRouteScreen() {
  const { refreshSession } = useAuth();

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function bootstrap() {
      const [seenOnboarding, session] = await Promise.all([
        getHasSeenOnboarding(),
        refreshSession(),
      ]);

      timer = setTimeout(() => {
        if (!active) return;
        if (session) {
          router.replace(getHomeRouteForRole(session.role));
        } else if (!seenOnboarding) {
          router.replace('/(auth)/onboarding');
        } else {
          router.replace('/(auth)/login');
        }
      }, 900);
    }

    bootstrap();

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [refreshSession]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.spacer} />

      <View style={styles.center}>
        <View style={styles.logoCircle}>
          <Svg width={64} height={64} viewBox="0 0 64 64">
            <Circle cx={48} cy={16} r={7} fill={colors.secondary[500]} />
            <Path
              d="M12 30L32 14L52 30"
              stroke={colors.primary[700]}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <Rect
              x={16}
              y={29}
              width={32}
              height={22}
              rx={6}
              fill={colors.primary[500]}
            />
            <Rect
              x={27}
              y={38}
              width={10}
              height={13}
              rx={5}
              fill={colors.neutral.surface}
            />
          </Svg>
        </View>

        <Text style={[typography.display, styles.title]}>{SCHOOL_NAME}</Text>
        <Text style={[typography.body, styles.tagline]}>
          Tumbuh Ceria, Mandiri, dan Berakhlak
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          <View style={[styles.dot, { backgroundColor: colors.primary[500] }]} />
          <View
            style={[styles.dot, { backgroundColor: colors.secondary[500] }]}
          />
          <View
            style={[styles.dot, { backgroundColor: colors.accent.coral }]}
          />
        </View>
        <Text style={typography.caption}>
          Versi 1.0 • PAUD & Taman Kanak-Kanak
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
    paddingHorizontal: spacing[24],
    paddingVertical: spacing[24],
    justifyContent: 'space-between',
  },
  spacer: {
    height: 32,
  },
  center: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: colors.primary[50],
    borderWidth: 2,
    borderColor: colors.primary[200],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[20],
  },
  title: {
    textAlign: 'center',
  },
  tagline: {
    color: colors.neutral.textSecondary,
    textAlign: 'center',
    marginTop: spacing[8],
  },
  footer: {
    alignItems: 'center',
    gap: spacing[8],
  },
  dotsRow: {
    flexDirection: 'row',
    gap: spacing[8],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
