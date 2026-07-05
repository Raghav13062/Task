import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing, useTheme } from '@/theme';
import { logger } from '@/services/core/logger';
import AppText from './AppText';
import Button from './Button';

interface Props {
  children: React.ReactNode;
}
interface State {
  hasError: boolean;
}

 
class AppErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error('ErrorBoundary', error.message, info.componentStack);
  }

  reset = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) {
      return <Fallback onReset={this.reset} />;
    }
    return this.props.children;
  }
}

const Fallback: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.wrap, { backgroundColor: colors.bg }]}>
       <AppText variant="h2" align="center">
        Something broke
      </AppText>
      <AppText tone="muted" align="center" style={styles.msg}>
        The screen ran into an unexpected error. You can try again.
      </AppText>
      <Button title="Try again" onPress={onReset} fullWidth={false} style={styles.btn} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.sm },
  icon: { fontSize: 44 },
  msg: { marginTop: spacing.xs },
  btn: { marginTop: spacing.md },
});

export default AppErrorBoundary;
