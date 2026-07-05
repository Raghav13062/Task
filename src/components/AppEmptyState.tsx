import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import AppText from './AppText';
import Button from './Button';

interface Props {
  icon?: string;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

 const AppEmptyState: React.FC<Props> = ({ icon = '🌿', title, message, actionLabel, onAction }) => {
  return (
    <View style={styles.wrap}>
      <AppText style={styles.icon}>{icon}</AppText>
      <AppText variant="h3" align="center">
        {title}
      </AppText>
      {message ? (
        <AppText tone="muted" align="center" style={styles.message}>
          {message}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <Button title={actionLabel} onPress={onAction} fullWidth={false} style={styles.action} />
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

export default AppEmptyState;
