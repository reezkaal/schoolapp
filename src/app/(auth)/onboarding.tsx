import { router } from 'expo-router';
import React, { memo, useCallback, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type FlatListProps,
  type ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { Button } from '@/components';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';
import { setHasSeenOnboarding } from '@/utils/onboardingStorage';

interface OnboardingSlide {
  key: string;
  title: string;
  description: string;
  illustration: 'tabungan' | 'spp' | 'perkembangan';
}

const SLIDES: readonly OnboardingSlide[] = [
  {
    key: 'tabungan',
    title: 'Pantau Tabungan Ananda',
    description:
      'Lihat setiap setoran dan perkembangan saldo tabungan harian anak secara transparan kapan saja.',
    illustration: 'tabungan',
  },
  {
    key: 'spp',
    title: 'Bayar SPP Lebih Mudah',
    description:
      'Pantau tagihan bulanan, status pembayaran, dan pengingat jatuh tempo tanpa repot.',
    illustration: 'spp',
  },
  {
    key: 'perkembangan',
    title: 'Ikuti Perkembangan Anak',
    description:
      'Terima catatan aktivitas harian, absensi, dan galeri kegiatan ananda langsung dari guru.',
    illustration: 'perkembangan',
  },
];

const SlideIllustration = memo(function SlideIllustration({
  kind,
}: {
  kind: OnboardingSlide['illustration'];
}) {
  if (kind === 'tabungan') {
    return (
      <View style={[styles.illusBg, { backgroundColor: colors.primary[50] }]}>
        <Svg width={120} height={120} viewBox="0 0 120 120">
          <Circle cx={30} cy={36} r={6} fill={colors.accent.lavender} />
          <Circle cx={56} cy={28} r={14} fill={colors.secondary[500]} />
          <Circle cx={80} cy={34} r={10} fill={colors.accent.coral} />
          <Rect
            x={22}
            y={42}
            width={76}
            height={52}
            rx={14}
            fill={colors.primary[500]}
          />
          <Rect
            x={72}
            y={58}
            width={30}
            height={18}
            rx={9}
            fill={colors.primary[700]}
          />
          <Circle cx={82} cy={67} r={4} fill={colors.neutral.surface} />
        </Svg>
      </View>
    );
  }

  if (kind === 'spp') {
    return (
      <View style={[styles.illusBg, { backgroundColor: colors.secondary.soft }]}>
        <Svg width={120} height={120} viewBox="0 0 120 120">
          <Circle cx={28} cy={32} r={6} fill={colors.accent.coral} />
          <Rect
            x={32}
            y={24}
            width={56}
            height={70}
            rx={12}
            fill={colors.neutral.surface}
          />
          <Rect
            x={42}
            y={38}
            width={32}
            height={8}
            rx={4}
            fill={colors.secondary[500]}
          />
          <Rect
            x={42}
            y={54}
            width={36}
            height={6}
            rx={3}
            fill={colors.neutral.border}
          />
          <Rect
            x={42}
            y={66}
            width={26}
            height={6}
            rx={3}
            fill={colors.neutral.border}
          />
          <Circle cx={82} cy={78} r={16} fill={colors.semantic.success} />
          <Path
            d="M75 78l5 5 10-10"
            stroke={colors.neutral.surface}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.illusBg,
        { backgroundColor: colors.accent.lavenderSoft },
      ]}>
      <Svg width={120} height={120} viewBox="0 0 120 120">
        <Circle cx={28} cy={42} r={6} fill={colors.primary[500]} />
        <Circle cx={84} cy={26} r={9} fill={colors.accent.coral} />
        <Rect
          x={26}
          y={66}
          width={18}
          height={28}
          rx={9}
          fill={colors.primary[300]}
        />
        <Rect
          x={51}
          y={52}
          width={18}
          height={42}
          rx={9}
          fill={colors.secondary[500]}
        />
        <Rect
          x={76}
          y={38}
          width={18}
          height={56}
          rx={9}
          fill={colors.accent.lavender}
        />
      </Svg>
    </View>
  );
});

const keyExtractor = (item: OnboardingSlide) => item.key;

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<OnboardingSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const finishOnboarding = useCallback(async () => {
    await setHasSeenOnboarding();
    router.replace('/(auth)/login');
  }, []);

  const handleNext = useCallback(() => {
    if (activeIndex < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({
        index: activeIndex + 1,
        animated: true,
      });
    } else {
      finishOnboarding();
    }
  }, [activeIndex, finishOnboarding]);

  const onViewableItemsChanged = useRef<
    NonNullable<FlatListProps<OnboardingSlide>['onViewableItemsChanged']>
  >(({ viewableItems }) => {
    if (viewableItems.length > 0 && viewableItems[0].index != null) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;

  const renderSlide = useCallback(
    ({ item }: ListRenderItemInfo<OnboardingSlide>) => (
      <View style={[styles.slide, { width }]}>
        <SlideIllustration kind={item.illustration} />
        <Text style={[typography.h1, styles.slideTitle]}>{item.title}</Text>
        <Text style={[typography.body, styles.slideDesc]}>
          {item.description}
        </Text>
      </View>
    ),
    [width]
  );

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: width,
      offset: width * index,
      index,
    }),
    [width]
  );

  const isLast = activeIndex === SLIDES.length - 1;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topRow}>
        {!isLast ? (
          <Pressable
            accessibilityRole="button"
            onPress={finishOnboarding}
            style={styles.skipBtn}>
            <Text style={styles.skipText}>Lewati</Text>
          </Pressable>
        ) : (
          <View style={styles.skipPlaceholder} />
        )}
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={keyExtractor}
        renderItem={renderSlide}
        getItemLayout={getItemLayout}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {SLIDES.map((s, idx) => (
            <View
              key={s.key}
              style={[
                styles.dot,
                idx === activeIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        <Button
          label={isLast ? 'Mulai Sekarang' : 'Lanjut'}
          size="lg"
          fullWidth
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing[20],
    paddingTop: spacing[8],
  },
  skipBtn: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing[8],
  },
  skipPlaceholder: {
    height: 44,
  },
  skipText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 15,
    color: colors.neutral.textSecondary,
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[24],
  },
  illusBg: {
    width: 176,
    height: 176,
    borderRadius: 88,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[24],
  },
  slideTitle: {
    textAlign: 'center',
    marginBottom: spacing[12],
  },
  slideDesc: {
    color: colors.neutral.textSecondary,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: spacing[20],
    paddingBottom: spacing[24],
    gap: spacing[20],
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing[8],
  },
  dot: {
    height: 8,
    borderRadius: radius.chip,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary[500],
  },
  dotInactive: {
    width: 8,
    backgroundColor: colors.neutral.border,
  },
});
