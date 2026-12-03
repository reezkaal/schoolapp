import {
  router,
  useFocusEffect,
  useLocalSearchParams,
  type Href,
} from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppBar } from '@/components';
import {
  DashboardErrorState,
  DashboardSkeleton,
} from '@/components/dashboard';
import { DeleteStudentModal, StudentDetailView } from '@/components/murid';
import { useAuth } from '@/context/AuthContext';
import { muridService, type StudentRecord } from '@/services/murid';
import { colors } from '@/theme';

export default function MuridDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();

  const [student, setStudent] = useState<StudentRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadDetail = useCallback(async () => {
    if (!id) {
      setError('ID murid tidak valid.');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await muridService.getStudentById(id);
      if (res.ok) {
        setStudent(res.data);
      } else {
        setError(res.message);
      }
    } catch {
      setError('Gagal memuat detail murid.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      loadDetail();
    }, [loadDetail])
  );

  const handleEdit = useCallback(() => {
    if (!student) return;
    router.push({
      pathname: '/murid/form',
      params: { id: student.id },
    } as Href);
  }, [student]);

  const handleConfirmDelete = useCallback(async () => {
    if (!student) return;
    setDeleting(true);
    try {
      const res = await muridService.deleteStudent(student.id);
      setDeleteOpen(false);
      if (res.ok) {
        Alert.alert('Informasi', res.data.message, [
          { text: 'OK', onPress: () => router.back() },
        ]);
      } else {
        Alert.alert('Gagal', res.message);
      }
    } finally {
      setDeleting(false);
    }
  }, [student]);

  if (loading && !student) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <AppBar title="Detail Murid" onBack={() => router.back()} />
        <DashboardSkeleton />
      </SafeAreaView>
    );
  }

  if (error || !student) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <AppBar title="Detail Murid" onBack={() => router.back()} />
        <DashboardErrorState
          message={error ?? 'Data murid tidak ditemukan.'}
          onRetry={loadDetail}
        />
      </SafeAreaView>
    );
  }

  const canManage = user?.role === 'admin';
  const willDeactivate = student.saldoTabungan > 0 || student.hasSppHistory;

  return (
    <>
      <StudentDetailView
        student={student}
        canManage={canManage}
        onBack={() => router.back()}
        onEdit={handleEdit}
        onRequestDelete={() => setDeleteOpen(true)}
      />

      {canManage ? (
        <DeleteStudentModal
          visible={deleteOpen}
          studentName={student.nama}
          studentNis={student.nis}
          willDeactivate={willDeactivate}
          loading={deleting}
          onCancel={() => setDeleteOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.neutral.bg,
  },
});
