import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as StoreProvider } from 'react-redux';
import { store } from '@/store';
import { useAppDispatch } from '@/store/hooks';
import { restoreShop } from '@/store/slices/shop';
import { startNetworkMonitor } from '@/services/network/monitor';
import { runSync } from '@/services/sync/engine';
import { AppErrorBoundary, AppNetworkBanner, AppToast } from '@/components';
import { ThemeProvider, useTheme } from '@/theme';
import RootNavigator from '@/navigation/RootNavigator';

const ThemedStatusBar: React.FC = () => {
  const { scheme, colors } = useTheme();
  return <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={colors.bg} />;
};

 const Bootstrap: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(restoreShop());
    const unsubscribe = startNetworkMonitor(dispatch, () => runSync(dispatch));
    return unsubscribe;
  }, [dispatch]);
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <StoreProvider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          <ThemedStatusBar />
          <AppErrorBoundary>
            <Bootstrap>
              <View style={styles.fill}>
                <AppNetworkBanner />
                <View style={styles.fill}>
                  <RootNavigator />
                </View>
              </View>
             </Bootstrap>
          </AppErrorBoundary>
        </ThemeProvider>
      </SafeAreaProvider>
    </StoreProvider>
  );
};

const styles = StyleSheet.create({
  fill: { flex: 1 },
});

export default App;
