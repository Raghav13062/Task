import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import type { AppErrorInfo } from '@/services/core/error';
import AppText from './AppText';
import Button from './Button';

interface Props {
  error: AppErrorInfo;
  onRetry?: () => void;
}

 const AppErrorView: React.FC<Props> = ({ error, onRetry }) => {
  return (
    <View style={styles.wrap}>
      <AppText style={styles.icon}>⚠️</AppText>
      <AppText variant="h3" align="center">
        {error.kind === 'offline' ? "You're offline" : 'Something went wrong'}
      </AppText>
      <AppText tone="muted" align="center" style={styles.message}>
        {error.message}
      </AppText>
      {error.retryable && onRetry ? (
        <Button title="Try again" onPress={onRetry} fullWidth={false} style={styles.action} />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.sm },
  icon: { fontSize: 40 },
  message: { marginTop: spacing.xs },
  action: { marginTop: spacing.md },
});

export default AppErrorView;
