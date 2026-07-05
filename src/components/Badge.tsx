import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, spacing, useTheme } from '@/theme';
import AppText from './AppText';

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

interface Props {
  label: string;
  tone?: BadgeTone;
}

const Badge: React.FC<Props> = ({ label, tone = 'neutral' }) => {
  const { colors } = useTheme();
  const color =
    tone === 'neutral' ? colors.textMuted
    : tone === 'success' ? colors.success
    : tone === 'warning' ? colors.warning
    : tone === 'danger' ? colors.danger
    : colors.info;

  return (
    <View style={[styles.badge, { backgroundColor: `${color}22` }]}>
      <AppText variant="caption" color={color}>
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
});

export default Badge;
