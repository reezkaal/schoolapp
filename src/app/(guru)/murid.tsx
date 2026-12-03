import { router, type Href } from 'expo-router';
import React, { useCallback } from 'react';

import { StudentListView } from '@/components/murid';
import { useAuth } from '@/context/AuthContext';

export default function GuruMuridScreen() {
  const { user } = useAuth();
  const assignedClass = user?.assignedClass ?? 'Kelompok B';

  const handlePressStudent = useCallback((id: string) => {
    router.push({ pathname: '/murid/[id]', params: { id } } as Href);
  }, []);

  return (
    <StudentListView
      title="Data Murid"
      subtitle={`${assignedClass} • Baca saja`}
      canManage={false}
      onlyClass={assignedClass}
      onPressStudent={handlePressStudent}
    />
  );
}
