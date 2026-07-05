import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { radius, spacing, useTheme } from '@/theme';
import AppText from './AppText';

type Variant = 'primary' | 'secondary' | 'ghost';

interface Props {
  title: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const Button: React.FC<Props> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
}) => {
  const { colors } = useTheme();
  const blocked = disabled || loading;

  const bg =
    variant === 'primary'
      ? colors.primary
      : variant === 'secondary'
      ? colors.surface
      : 'transparent';

  const fg = variant === 'primary' ? 'onPrimary' : 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={blocked}
      accessibilityRole="button"
      accessibilityState={{ disabled: blocked, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bg },
        variant === 'secondary' && { borderWidth: 1, borderColor: colors.border },
        variant === 'ghost' && styles.ghost,
        fullWidth && styles.fullWidth,
        blocked && styles.blocked,
        pressed && !blocked && styles.pressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator size="small" color={variant === 'primary' ? colors.onPrimary : colors.primary} />
      ) : (
        <View style={styles.content}>
          <AppText variant="label"  tone={fg}>
            {title}
          </AppText>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    height: 59,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  ghost: { height: 44 },
  fullWidth: { alignSelf: 'stretch' },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  blocked: { opacity: 0.5 },
  pressed: { opacity: 0.85 },
});

export default Button;
