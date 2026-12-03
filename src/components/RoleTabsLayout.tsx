import { router, Tabs } from 'expo-router';
import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomNav, type BottomNavKey } from '@/components';
import { colors } from '@/theme';

type RoleGroup = '(admin)' | '(guru)' | '(wali)';

const ROUTE_TO_KEY: Record<string, BottomNavKey> = {
  index: 'beranda',
  murid: 'murid',
  absensi: 'absensi',
  tabungan: 'tabungan',
  atur: 'atur',
};

function RoleTabBar({
  group,
  activeRouteName,
}: {
  group: RoleGroup;
  activeRouteName: string;
}) {
  const insets = useSafeAreaInsets();
  const activeKey = ROUTE_TO_KEY[activeRouteName] ?? 'beranda';

  const handleSelect = useCallback(
    (key: BottomNavKey) => {
      const route = key === 'beranda' ? 'index' : key;
      if (route === activeRouteName) return;
      const path =
        key === 'beranda'
          ? (`/${group}` as const)
          : (`/${group}/${key}` as const);
      router.navigate(path);
    },
    [activeRouteName, group]
  );

  return (
    <View style={[styles.tabBarWrapper, { paddingBottom: insets.bottom }]}>
      <BottomNav activeKey={activeKey} onSelect={handleSelect} />
    </View>
  );
}

export function RoleTabsLayout({ group }: { group: RoleGroup }) {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => (
        <RoleTabBar
          group={group}
          activeRouteName={state.routes[state.index]?.name ?? 'index'}
        />
      )}>
      <Tabs.Screen name="index" options={{ title: 'Beranda' }} />
      <Tabs.Screen name="murid" options={{ title: 'Murid' }} />
      <Tabs.Screen name="absensi" options={{ title: 'Absensi' }} />
      <Tabs.Screen name="tabungan" options={{ title: 'Tabungan' }} />
      <Tabs.Screen name="atur" options={{ title: 'Atur' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarWrapper: {
    backgroundColor: colors.neutral.surface,
  },
});
