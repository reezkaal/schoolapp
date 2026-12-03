import { router, type Href } from 'expo-router';
import React, { useCallback, useMemo } from 'react';

import { StudentListView } from '@/components/murid';
import { useAuth } from '@/context/AuthContext';

export default function WaliMuridScreen() {
  const { user } = useAuth();
  const linkedNisList = useMemo(
    () => (user?.linkedNis ? [user.linkedNis] : ['20260104']),
    [user?.linkedNis]
  );

  const handlePressStudent = useCallback((id: string) => {
    router.push({ pathname: '/murid/[id]', params: { id } } as Href);
  }, []);

  return (
    <StudentListView
      title="Profil Anak"
      subtitle="Data anak terhubung • Baca saja"
      canManage={false}
      onlyNisList={linkedNisList}
      onPressStudent={handlePressStudent}
    />
  );
}
