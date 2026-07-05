import React from 'react';
import { Pressable, View, ViewStyle } from 'react-native';
import { Palette, radius, shadows, spacing, useThemedStyles } from '@/theme';

interface Props {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

 const AppCard: React.FC<Props> = ({ children, onPress, style }) => {
  const styles = useThemedStyles(makeStyles);

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
};

const makeStyles = (c: Palette) => ({
  card: {
    backgroundColor: c.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  pressed: { opacity: 0.9 },
});

export default AppCard;
