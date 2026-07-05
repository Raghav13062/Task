import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radius, shadows, spacing, useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { dismissToast, selectToasts, Toast } from '@/store/slices/ui';
import AppText from './AppText';

const DISMISS_MS = 3000;

const ToastItem: React.FC<{ toast: Toast }> = ({ toast }) => {
  const dispatch = useAppDispatch();
  const { colors } = useTheme();

  useEffect(() => {
    const id = setTimeout(() => dispatch(dismissToast(toast.id)), DISMISS_MS);
    return () => clearTimeout(id);
  }, [toast.id, dispatch]);

  const accent =
    toast.type === 'success' ? colors.success : toast.type === 'error' ? colors.danger : colors.primary;

  return (
    <View style={[styles.toast, { backgroundColor: colors.card, borderLeftColor: accent }]}>
      <AppText variant="bodySmall">{toast.message}</AppText>
    </View>
  );
};

 const AppToast: React.FC = () => {
  const toasts = useAppSelector(selectToasts);
  if (toasts.length === 0) {
    return null;
  }
  return (
    <SafeAreaView pointerEvents="box-none" style={styles.host} edges={['bottom']}>
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  host: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: spacing.lg, gap: spacing.sm },
  toast: {
    borderRadius: radius.md,
    borderLeftWidth: 4,
    padding: spacing.md,
    ...shadows.md,
  },
});

export default AppToast;
