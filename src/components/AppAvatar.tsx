import React from 'react';
import { View } from 'react-native';
import { Palette, radius, useThemedStyles } from '@/theme';
import AppText from './AppText';

interface Props {
  name: string;
  size?: number;
}

const initials = (name: string): string =>
  name
    .replace(/^Dr\.?\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase() ?? '')
    .join('');

 const AppAvatar: React.FC<Props> = ({ name, size = 48 }) => {
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
      <AppText variant="label" tone="primary">
        {initials(name)}
      </AppText>
    </View>
  );
};

const makeStyles = (c: Palette) => ({
  circle: {
    backgroundColor: c.bg,
    borderRadius: radius.pill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: 1,
    borderColor: c.border,
  },
});

export default AppAvatar;
