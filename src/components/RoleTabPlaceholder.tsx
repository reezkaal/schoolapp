import { router } from 'expo-router';
import React, { memo, useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card } from '@/components';
import { SCHOOL_NAME } from '@/config';
import { useAuth } from '@/context/AuthContext';
import { colors, spacing, typography } from '@/theme';

interface RoleTabPlaceholderProps {
  roleLabel: string;
  title: string;
  showLogout?: boolean;
}

function RoleTabPlaceholderComponent({
  roleLabel,
  title,
  showLogout = false,
}: RoleTabPlaceholderProps) {
  const { user, logout } = useAuth();

  const handleLogout = useCallback(async () => {
    await logout();
    router.replace('/(auth)/login');
  }, [logout]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.roleBadge}>{roleLabel}</Text>
        <Text style={typography.h1}>{title}</Text>
        <Text style={[typography.caption, styles.subtitle]}>
          {user ? `${user.nama} • ${SCHOOL_NAME}` : SCHOOL_NAME}
        </Text>

        <Card style={styles.card}>
          <Text style={typography.body}>
            Kerangka layar {title} ({roleLabel}). Konten lengkap akan dibangun
            pada tahap berikutnya.
          </Text>
        </Card>

        {showLogout ? (
          <Button
            label="Keluar Akun"
            variant="danger"
            fullWidth
            onPress={handleLogout}
            style={styles.logoutBtn}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
  container: {
    flex: 1,
    padding: spacing[20],
  },
  roleBadge: {
    ...typography.caption,
    color: colors.primary[600],
    marginBottom: spacing[4],
  },
  subtitle: {
    marginTop: spacing[4],
    marginBottom: spacing[16],
  },
  card: {
    marginBottom: spacing[16],
  },
  logoutBtn: {
    marginTop: spacing[8],
  },
});

export const RoleTabPlaceholder = memo(RoleTabPlaceholderComponent);
