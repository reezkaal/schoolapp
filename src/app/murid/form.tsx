import { Redirect, router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBar } from '@/components';
import {
  DashboardErrorState,
  DashboardSkeleton,
} from '@/components/dashboard';
import { StudentFormView } from '@/components/murid';
import { useAuth } from '@/context/AuthContext';
import {
  muridService,
  type StudentFormPayload,
  type StudentRecord,
} from '@/services/murid';
import { colors } from '@/theme';

export default function MuridFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { user } = useAuth();
  const isEdit = Boolean(id);

  const [initialStudent, setInitialStudent] = useState<
    StudentRecord | undefined
  >(undefined);
  const [loading, setLoading] = useState(isEdit);
  const [error, setError] = useState<string | null>(null);

  const loadExisting = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await muridService.getStudentById(id);
      if (res.ok) {
        setInitialStudent(res.data);
      } else {
        setError(res.message);
      }
    } catch {
      setError('Gagal memuat data murid.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (isEdit) {
      loadExisting();
    }
  }, [isEdit, loadExisting]);

  const handleSubmit = useCallback(
    async (payload: StudentFormPayload) => {
      const res =
        isEdit && id
          ? await muridService.updateStudent(id, payload)
          : await muridService.createStudent(payload);

      if (res.ok) {
        router.back();
        return { ok: true };
      }
      return { ok: false, message: res.message };
    },
    [isEdit, id]
  );

  // Hanya admin yang diizinkan menambah atau mengubah data murid
  if (user && user.role !== 'admin') {
    return <Redirect href="/" />;
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <AppBar
          title={isEdit ? 'Edit Murid' : 'Tambah Murid'}
          onBack={() => router.back()}
        />
        <DashboardSkeleton />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <AppBar title="Edit Murid" onBack={() => router.back()} />
        <DashboardErrorState message={error} onRetry={loadExisting} />
      </SafeAreaView>
    );
  }

  return (
    <StudentFormView
      mode={isEdit ? 'edit' : 'create'}
      initialStudent={initialStudent}
      onBack={() => router.back()}
      onSubmit={handleSubmit}
    />
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
});
