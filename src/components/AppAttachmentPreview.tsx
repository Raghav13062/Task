import { radius, spacing, useThemedStyles } from '@/theme';
import React from 'react';
import { Pressable, View } from 'react-native';
import AppText from './AppText';

interface Props {
  kind: 'image' | 'pdf';
  name?: string;
  size?: number;
  onPress?: () => void;
}

 const AppAttachmentPreview: React.FC<Props> = ({ kind, name, size = 56, onPress }) => {
  const styles = useThemedStyles(makeStyles);
  const glyph = kind === 'pdf' ? '📄' : '🖼';

  const tile = (
    <View style={[styles.tile, { width: size, height: size }]}>
      <AppText style={styles.glyph}>{glyph}</AppText>
    </View>
  );

  return (
    <View style={styles.row}>
      {onPress ? (
        <Pressable onPress={onPress} accessibilityRole="imagebutton" accessibilityLabel={name ?? kind}>
          {tile}
        </Pressable>
      ) : (
        tile
      )}
      {name ? (
        <AppText variant="caption" tone="muted" numberOfLines={1} style={styles.name}>
          {name}
        </AppText>
      ) : null}
    </View>
  );
};

const makeStyles = (c: any) => ({
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: spacing.sm },
  tile: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderRadius: radius.md,
    backgroundColor: c.bg,
    borderWidth: 1,
    borderColor: c.border,
  },
  glyph: { fontSize: 24 },
  name: { flexShrink: 1 },
});

export default AppAttachmentPreview;
