import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppAvatar, AppCard, AppErrorView, AppText, Button, Screen } from '@/components';
import { spacing } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  fetchDoctorDetail,
  selectDetailError,
  selectDetailStatus,
  selectDoctorById,
} from '@/store/slices/consultation';
import type { ConsultationStackParamList } from '@/navigation/types';

type Nav = NativeStackNavigationProp<ConsultationStackParamList, 'DoctorDetails'>;
type Route = RouteProp<ConsultationStackParamList, 'DoctorDetails'>;

const DoctorDetailsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { doctorId } = useRoute<Route>().params;
  const dispatch = useAppDispatch();

  const doctor = useAppSelector(s => selectDoctorById(s, doctorId));
  const status = useAppSelector(selectDetailStatus);
  const error = useAppSelector(selectDetailError);

 
  useEffect(() => {
    if (!doctor) {
      dispatch(fetchDoctorDetail(doctorId));
    }
  }, [doctor, doctorId, dispatch]);

  if (!doctor) {
    if (status === 'error' && error) {
      return (
        <Screen edges={['bottom']}>
          <AppErrorView error={error} onRetry={() => dispatch(fetchDoctorDetail(doctorId))} />
        </Screen>
      );
    }
    return (
      <Screen edges={['bottom']}>
        <View style={styles.center}>
          <AppText tone="muted">Loading…</AppText>
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.head}>
          <AppAvatar name={doctor.name} size={100} />
          <AppText variant="h2" align="center">
            {doctor.name}
          </AppText>
          <AppText tone="muted">{doctor.specialty}</AppText>
        </View>

        <AppCard>
          <Row label="Experience" value={`${doctor.experienceYears} years`} />
          <Row label="Rating" value={`⭐ ${doctor.rating.toFixed(1)} (${doctor.reviewCount})`} />
          <Row label="Consultation fee" value={`₹${doctor.feeInr}`} />
          <Row label="City" value={doctor.city} />
          <Row label="Languages" value={doctor.languages.join(', ')} />
        </AppCard>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="View available slots"
          onPress={() => navigation.navigate('Slots', { doctorId })}
        />
      </View>
    </Screen>
  );
};

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.row}>
    <AppText tone="muted">{label}</AppText>
    <AppText variant="label" style={styles.rowValue}>
      {value}
    </AppText>
  </View>
);

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.lg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  head: { alignItems: 'center', gap: spacing.xs },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.sm, gap: spacing.md },
  rowValue: { flexShrink: 1, textAlign: 'right' },
  footer: { padding: spacing.sm, borderTopWidth: 1, borderColor: '#E5E7EB' },
});

export default DoctorDetailsScreen;
