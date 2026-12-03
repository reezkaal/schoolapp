import { router, type Href } from 'expo-router';
import React, { useCallback } from 'react';

import { StudentListView } from '@/components/murid';

export default function AdminMuridScreen() {
  const handlePressStudent = useCallback((id: string) => {
    router.push({ pathname: '/murid/[id]', params: { id } } as Href);
  }, []);

  const handlePressAdd = useCallback(() => {
    router.push('/murid/form' as Href);
  }, []);

  return (
    <StudentListView
      title="Data Murid"
      canManage
      onPressStudent={handlePressStudent}
      onPressAdd={handlePressAdd}
    />
  );
}
