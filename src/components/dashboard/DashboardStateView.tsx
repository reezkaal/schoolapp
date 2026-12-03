import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, Card } from '@/components';
import { colors, radius, spacing, typography } from '@/theme';

function DashboardSkeletonComponent() {
  return (
    <View style={styles.container}>
      <View style={[styles.skelPill, styles.skelShort]} />
      <View style={[styles.skelTitle, styles.skelGapBottom]} />
      <View style={styles.skelCardLarge} />
      <View style={styles.skelRow}>
        <View style={styles.skelCardHalf} />
        <View style={styles.skelCardHalf} />
      </View>
      <View style={styles.skelRowItem} />
      <View style={styles.skelRowItem} />
    </View>
  );
}

function DashboardEmptyCardComponent({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Card elevated={false} style={styles.stateCard}>
      <Text style={typography.bodySemiBold}>{title}</Text>
      <Text style={[typography.caption, styles.stateDesc]}>{description}</Text>
    </Card>
  );
}

function DashboardErrorStateComponent({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <View style={styles.errorContainer}>
      <Card elevated={false} style={styles.errorCard}>
        <Text style={typography.h2}>Gagal Memuat Data</Text>
        <Text style={[typography.body, styles.errorMsg]}>{message}</Text>
        <Button label="Coba Lagi" size="md" onPress={onRetry} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing[20],
  },
  skelPill: {
    height: 24,
    borderRadius: radius.chip,
    backgroundColor: colors.neutral.surfaceAlt,
    marginBottom: spacing[8],
  },
  skelShort: {
    width: 120,
  },
  skelTitle: {
    height: 28,
    width: '65%',
    borderRadius: radius.button,
    backgroundColor: colors.neutral.surfaceAlt,
  },
  skelGapBottom: {
    marginBottom: spacing[16],
  },
  skelCardLarge: {
    height: 180,
    borderRadius: radius.card,
    backgroundColor: colors.neutral.surfaceAlt,
    marginBottom: spacing[12],
  },
  skelRow: {
    flexDirection: 'row',
    gap: spacing[12],
    marginBottom: spacing[16],
  },
  skelCardHalf: {
    flex: 1,
    height: 76,
    borderRadius: radius.card,
    backgroundColor: colors.neutral.surfaceAlt,
  },
  skelRowItem: {
    height: 64,
    borderRadius: radius.card,
    backgroundColor: colors.neutral.surfaceAlt,
    marginBottom: spacing[8],
  },
  stateCard: {
    alignItems: 'center',
    paddingVertical: spacing[20],
  },
  stateDesc: {
    textAlign: 'center',
    marginTop: spacing[4],
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing[20],
  },
  errorCard: {
    alignItems: 'center',
    padding: spacing[24],
    gap: spacing[12],
  },
  errorMsg: {
    color: colors.neutral.textSecondary,
    textAlign: 'center',
  },
});

export const DashboardSkeleton = memo(DashboardSkeletonComponent);
export const DashboardEmptyCard = memo(DashboardEmptyCardComponent);
export const DashboardErrorState = memo(DashboardErrorStateComponent);
