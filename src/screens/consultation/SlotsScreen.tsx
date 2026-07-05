import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, View } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppErrorView, AppText, Button, Screen } from '@/components';
import { Palette, radius, spacing, useThemedStyles } from '@/theme';
import { formatDayLabel, formatTime, isPast } from '@/utils/date';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  bookSlot,
  fetchSlots,
  selectBookingStatus,
  selectSlotState,
} from '@/store/slices/consultation';
import type { Slot } from '@/services/consultation/types';
import type { ConsultationStackParamList } from '@/navigation/types';
type Nav = NativeStackNavigationProp<ConsultationStackParamList, 'Slots'>;
type Route = RouteProp<ConsultationStackParamList, 'Slots'>;

const groupByDay = (slots: Slot[]): { day: string; slots: Slot[] }[] => {
  const groups: { day: string; slots: Slot[] }[] = [];
  slots.forEach(slot => {
    const day = formatDayLabel(slot.startsAt);
    const bucket = groups.find(g => g.day === day);
    if (bucket) {
      bucket.slots.push(slot);
    } else {
      groups.push({ day, slots: [slot] });
    }
  });
  return groups;
};

const SlotsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { doctorId } = useRoute<Route>().params;
  const dispatch = useAppDispatch();
  const styles = useThemedStyles(makeStyles);

  const slotState = useAppSelector(s => selectSlotState(s, doctorId));
  const bookingStatus = useAppSelector(selectBookingStatus);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchSlots(doctorId));
  }, [doctorId, dispatch]);

  const groups = useMemo(() => groupByDay(slotState?.items ?? []), [slotState?.items]);

  const confirm = useCallback(async () => {
    if (!selected) {
      return;
    }
    const slot = slotState?.items.find(s => s.id === selected);
    try {
      const result = await dispatch(
        bookSlot({ doctorId, slotId: selected, startsAt: slot?.startsAt ?? '' }),
      ).unwrap();
      setSelected(null);

      if (result.queued) {
        Alert.alert(
          'Saved offline',
          "You're offline — this booking is queued and will be confirmed when you reconnect.",
          [
            { text: 'View', onPress: () => navigation.replace('Upcoming') },
            { text: 'Done', style: 'cancel' },
          ],
        );
      } else {
        Alert.alert('Appointment booked', 'You can see it under Upcoming.', [
          { text: 'View', onPress: () => navigation.replace('Upcoming') },
          { text: 'Done', style: 'cancel' },
        ]);
      }
    } catch (e) {
       const message = e instanceof Error ? e.message : 'Could not book this slot.';
      Alert.alert('Booking failed', message);
      dispatch(fetchSlots(doctorId));
      setSelected(null);
    }
  }, [selected, slotState, doctorId, dispatch, navigation]);

  if (slotState?.status === 'error' && slotState.error) {
    return (
      <Screen edges={['bottom']}>
        <AppErrorView error={slotState.error} onRetry={() => dispatch(fetchSlots(doctorId))} />
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        {groups.map(group => (
          <View key={group.day} style={styles.group}>
            <AppText variant="label" tone="muted">
              {group.day}
            </AppText>
            <View style={styles.slotRow}>
              {group.slots.map(slot => {
                const expired = isPast(slot.startsAt);
                const disabled = slot.isBooked || expired;
                const isSelected = selected === slot.id;
                return (
                  <Pressable
                    key={slot.id}
                    disabled={disabled}
                    onPress={() => setSelected(slot.id)}
                    style={[
                      styles.slot,
                      isSelected && styles.slotSelected,
                      disabled && styles.slotDisabled,
                    ]}>
                    <AppText
                      variant="label"
                      tone={isSelected ? 'onPrimary' : disabled ? 'faint' : 'default'}>
                      {formatTime(slot.startsAt)}
                    </AppText>
                    {slot.isBooked ? (
                      <AppText variant="caption" tone="faint">
                        Booked
                      </AppText>
                    ) : expired ? (
                      <AppText variant="caption" tone="faint">
                        Passed
                      </AppText>
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={selected ? 'Book appointment' : 'Select a slot'}
          disabled={!selected}
          loading={bookingStatus === 'loading'}
          onPress={confirm}
        />
      </View>
    </Screen>
  );
};

const makeStyles = (c: Palette) => ({
  content: { padding: spacing.lg, gap: spacing.lg },
  group: { gap: spacing.sm },
  slotRow: { flexDirection: 'row' , flexWrap: 'wrap', gap: spacing.sm },
  slot: {
    minWidth: 74,
    alignItems: 'center' ,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: c.border,
    backgroundColor: c.surface,
    
  },
  slotSelected: { backgroundColor: c.primary, borderColor: c.primary },
  slotDisabled: { backgroundColor: c.bg, opacity: 0.6 },
  footer: { padding: spacing.lg },
});

export default SlotsScreen;
