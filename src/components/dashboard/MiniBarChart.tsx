import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

import { type SppChartPoint } from '@/services/dashboard';
import { colors, fontFamilies, spacing, typography } from '@/theme';

interface MiniBarChartProps {
  data: readonly SppChartPoint[];
}

const CHART_HEIGHT = 68;
const BAR_WIDTH = 22;

function MiniBarChartComponent({ data }: MiniBarChartProps) {
  const maxVal = Math.max(...data.map((d) => d.nominal), 1);

  return (
    <View style={styles.wrapper}>
      {data.map((point) => {
        const barHeight = Math.max(
          20,
          Math.round((point.nominal / maxVal) * CHART_HEIGHT)
        );
        const y = CHART_HEIGHT - barHeight;
        const fill = point.highlight
          ? colors.primary[500]
          : colors.primary[200];

        return (
          <View key={point.bulan} style={styles.col}>
            <Svg width={BAR_WIDTH} height={CHART_HEIGHT}>
              <Rect
                x={0}
                y={y}
                width={BAR_WIDTH}
                height={barHeight}
                rx={11}
                fill={fill}
              />
            </Svg>
            <Text
              style={[
                styles.monthLabel,
                point.highlight && styles.monthLabelActive,
              ]}>
              {point.bulan}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: spacing[8],
  },
  col: {
    flex: 1,
    alignItems: 'center',
  },
  monthLabel: {
    ...typography.caption,
    marginTop: spacing[4],
  },
  monthLabelActive: {
    fontFamily: fontFamilies.bodySemiBold,
    color: colors.primary[700],
  },
});

export const MiniBarChart = memo(MiniBarChartComponent);
