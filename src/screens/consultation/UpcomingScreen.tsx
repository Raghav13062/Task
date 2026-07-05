import React, { useCallback } from 'react';
import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { AppCard, AppEmptyState, AppText, Badge, Button, Screen } from '@/components';
import { spacing, useTheme } from '@/theme';
import { formatDate, formatTime } from '@/utils/date';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  cancelBooking,
  selectDoctorById,
  selectUpcomingBookings,
} from '@/store/slices/consultation';
import type { Booking } from '@/services/consultation/types';

const BookingRow: React.FC<{ booking: Booking; onCancel: (id: string) => void }> = ({
  booking,
  onCancel,
}) => {
  const doctor = useAppSelector(s => selectDoctorById(s, booking.doctorId));

  return (
    <AppCard style={styles.card}>
      <View style={styles.info}>
        <AppText variant="h3">{doctor?.name ?? 'Doctor'}</AppText>
        <AppText tone="muted" variant="bodySmall" style={styles.specialty}>
          {doctor?.specialty}
        </AppText>
        
        <View style={styles.timeRow}>
          <AppText style={styles.timeIcon}>📅</AppText>
          <AppText variant="bodySmall">
            {formatDate(booking.startsAt)}
          </AppText>
        </View>

        <View style={styles.timeRow}>
          <AppText style={styles.timeIcon}>⏰</AppText>
          <AppText variant="bodySmall">
            {formatTime(booking.startsAt)}
          </AppText>
        </View>
        
        <View style={styles.statusRow}>
          {booking.status === 'pending' ? (
            <Badge label="Pending Sync" tone="warning" />
          ) : (
            <Badge label="Confirmed" tone="success" />
          )}
        </View>
      </View>
      
      <Button 
        title="Cancel" 
        variant="ghost" 
        fullWidth={false} 
        onPress={() => onCancel(booking.id)} 
      />
    </AppCard>
  );
};

const UpcomingScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const bookings = useAppSelector(selectUpcomingBookings);
  const { colors } = useTheme();

  const onCancel = useCallback(
    (id: string) => {
      Alert.alert('Cancel Appointment', 'Are you sure you want to cancel this booking?', [
        { text: 'Keep', style: 'cancel' },
        { text: 'Cancel Booking', style: 'destructive', onPress: () => dispatch(cancelBooking(id)) },
      ]);
    },
    [dispatch],
  );

  if (bookings.length === 0) {
    return (
      <Screen edges={['bottom']}>
        <AppEmptyState
          icon="🩺"
          title="No upcoming consultations"
          message="Book a slot with a doctor and your scheduled appointments will appear here."
        />
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom']} style={styles.screen}>
      <FlatList
        data={bookings}
        keyExtractor={b => b.id}
        renderItem={({ item }) => <BookingRow booking={item} onCancel={onCancel} />}
        ItemSeparatorComponent={Separator}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
};

const Separator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  list: { 
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  separator: { 
    height: spacing.md,
  },
  card: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    gap: spacing.md,
    borderWidth: 1,
    borderColor: '#e2e8f0', 
  },
  info: { 
    flex: 1, 
    gap: 4, 
    alignItems: 'flex-start',
  },
  specialty: {
    marginBottom: spacing.xs,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  timeIcon: {
    fontSize: 14,
  },
  statusRow: {
    marginTop: spacing.sm,
  }
});

export default UpcomingScreen;
