import React from 'react';
import { Pressable } from 'react-native';
import { Palette, radius, spacing, useThemedStyles } from '@/theme';
import AppText from './AppText';

interface Props {
  label: string;
  selected?: boolean;
  onPress: () => void;
}
 
const Chip: React.FC<Props> = ({ label, selected = false, onPress }) => {
  const styles = useThemedStyles(makeStyles);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.selected]}>
      <AppText variant="label" tone={selected ? 'onPrimary' : 'muted'}>
        {label}
      </AppText>
    </Pressable>
  );
};

const makeStyles = (c: Palette) => ({
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: c.border,
    backgroundColor: c.surface,
  },
  selected: {
    backgroundColor: c.primary,
    borderColor: c.primary,
  },
});

export default Chip;
