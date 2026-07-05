import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing, useTheme } from '@/theme';
import { useAppSelector } from '@/store/hooks';
import AppText from './AppText';

 
const AppNetworkBanner: React.FC = () => {
  const isOnline = useAppSelector(s => s.network.isOnline);
  const { colors } = useTheme();

  if (isOnline) {
    return null;
  }

  return (
    <SafeAreaView edges={['top']} style={{ backgroundColor: colors.danger }}>
      <AppText variant="caption" align="center" color={colors.onPrimary} style={styles.text}>
        You’re offline — showing saved data
      </AppText>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  text: { paddingVertical: spacing.xs },
});

export default AppNetworkBanner;
