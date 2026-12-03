import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, StatusChip } from '@/components';
import { StudentAvatar } from '@/components/murid/StudentAvatar';
import { type StudentRecord } from '@/services/murid';
import { colors, spacing, typography } from '@/theme';

interface StudentListItemProps {
  student: StudentRecord;
  onPress: (id: string) => void;
}

function getTone(student: StudentRecord) {
  if (student.status === 'nonaktif') return 'neutral';
  if (student.kelas === 'Kelompok A') return 'teal';
  if (student.kelas === 'Kelompok Bermain') return 'lavender';
  return 'amber';
}

function StudentListItemComponent({ student, onPress }: StudentListItemProps) {
  return (
    <Card
      elevated={false}
      onPress={() => onPress(student.id)}
      style={styles.card}>
      <View style={styles.row}>
        <StudentAvatar
          nama={student.nama}
          fotoUri={student.fotoUri}
          size={44}
          tone={getTone(student)}
        />
        <View style={styles.infoCol}>
          <Text style={typography.bodySemiBold} numberOfLines={1}>
            {student.nama}
          </Text>
          <Text style={styles.subText} numberOfLines={2}>
            {student.kelas} • NIS {student.nis}
          </Text>
        </View>
        <StatusChip variant={student.status} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing[8],
    padding: spacing[12],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
  },
  infoCol: {
    flex: 1,
  },
  subText: {
    ...typography.caption,
    color: colors.neutral.textSecondary,
    marginTop: 2,
  },
});

export const StudentListItem = memo(StudentListItemComponent);
