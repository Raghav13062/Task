import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Palette, radius, spacing, text, useTheme, useThemedStyles } from '@/theme';
import AppText from './AppText';

interface Props {
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
}

 
const AppSearchBar: React.FC<Props> = ({ value, onChangeText, placeholder = 'Search' }) => {
  const styles = useThemedStyles(makeStyles);
  const { colors } = useTheme();

  return (
    <View style={styles.wrap}>
      <AppText tone="faint">⌕</AppText>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textFaint}
        returnKeyType="search"
        autoCorrect={false}
        clearButtonMode="never"
        accessibilityLabel={placeholder}
      />
      {value.length > 0 && (
        <Pressable onPress={() => onChangeText('')} hitSlop={8} accessibilityLabel="Clear search">
          <AppText tone="faint">✕</AppText>
        </Pressable>
      )}
    </View>
  );
};

const makeStyles = (c: Palette) => ({
  wrap: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: spacing.sm,
    backgroundColor: c.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: c.border,
    paddingHorizontal: spacing.md,
    height: 44,
  },
  input: {
    flex: 1,
    color: c.text,
    ...StyleSheet.flatten(text.body),
    padding: 0,
  },
});

export default AppSearchBar;
