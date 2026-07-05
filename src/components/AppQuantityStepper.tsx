import React from 'react';
import { Pressable, View } from 'react-native';
import { Palette, radius, spacing, useThemedStyles } from '@/theme';
import AppText from './AppText';

interface Props {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
}

 const AppQuantityStepper: React.FC<Props> = ({ value, onChange, min = 1, max = 10 }) => {
  const styles = useThemedStyles(makeStyles);
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={dec}
        disabled={value <= min}
        style={[styles.btn, value <= min && styles.disabled]}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity">
        <AppText variant="h3">−</AppText>
      </Pressable>
      <AppText variant="label" style={styles.value}>
        {value}
      </AppText>
      <Pressable
        onPress={inc}
        disabled={value >= max}
        style={[styles.btn, value >= max && styles.disabled]}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity">
        <AppText variant="h3">+</AppText>
      </Pressable>
    </View>
  );
};

const makeStyles = (c: Palette) => ({
  wrap: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: radius.md,
    backgroundColor: c.surface,
  },
  btn: {
    width: 36,
    height: 36,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  disabled: { opacity: 0.35 },
  value: { minWidth: 28, textAlign: 'center' as const, paddingHorizontal: spacing.xs },
});

export default AppQuantityStepper;
