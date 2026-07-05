import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppAvatar, AppCard, AppText } from '@/components';
import { spacing } from '@/theme';
import { useAppSelector } from '@/store/hooks';
import { selectDoctorById } from '@/store/slices/consultation';

interface Props {
  id: string;
  onPress: (id: string) => void;
}

 export const DOCTOR_ROW_HEIGHT = 96;


const DoctorListItem: React.FC<Props> = ({ id, onPress }) => {
  const doctor = useAppSelector(s => selectDoctorById(s, id));
  if (!doctor) {
    return null;
  }

  return (
    <AppCard style={styles.card} onPress={() => onPress(id)}>
      <AppAvatar name={doctor.name} />
      <View style={styles.body}>
        <AppText variant="h3" numberOfLines={1}>
          {doctor.name}
        </AppText>
        <AppText variant="bodySmall" tone="muted" numberOfLines={1}>
          {doctor.specialty} · {doctor.experienceYears} yrs
        </AppText>
        <AppText variant="bodySmall" tone="muted" numberOfLines={1}>
          ⭐ {doctor.rating.toFixed(1)} ({doctor.reviewCount}) · {doctor.city}
        </AppText>
      </View>
      <AppText variant="label" tone="primary">
        ₹{doctor.feeInr}
      </AppText>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: { height: DOCTOR_ROW_HEIGHT, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  body: { flex: 1, gap: 2 },
});

export default React.memo(DoctorListItem);
