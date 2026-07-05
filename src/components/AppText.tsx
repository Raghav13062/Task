import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { text, TextVariant, useTheme } from '@/theme';

type Tone = 'default' | 'muted' | 'faint' | 'primary' | 'onPrimary' | 'danger';

interface Props extends TextProps {
  variant?: TextVariant;
  tone?: Tone;
  color?: string;
  align?: TextStyle['textAlign'];
}
 
const AppText: React.FC<Props> = ({
  variant = 'body',
  tone = 'default',
  color,
  align,
  style,
  ...rest
}) => {
  const { colors } = useTheme();

  const toneColor: Record<Tone, string> = {
    default: colors.text,
    muted: colors.textMuted,
    faint: colors.textFaint,
    primary: colors.primary,
    onPrimary: colors.onPrimary,
    danger: colors.danger,
  };

  return (
    <Text
      style={[text[variant], { color: color ?? toneColor[tone] }, align ? { textAlign: align } : null, style]}
      {...rest}
    />
  );
};

export default AppText;
