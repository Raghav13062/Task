import React from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity, Alert, Switch } from 'react-native';
import { AppText, Screen } from '@/components';
import { spacing, useTheme, radius, shadows } from '@/theme';
import { useDeviceId, useFeatureFlag } from '@/hooks';
import { useNavigation } from '@react-navigation/native';

const SettingsScreen: React.FC = () => {
  const { mode, setMode, colors } = useTheme();
  const deviceId = useDeviceId();
  const themeToggle = useFeatureFlag('themeToggle');
  const isDarkMode = mode === 'dark';
  const toggleDarkMode = (value: boolean) => {
    setMode(value ? 'dark' : 'light');
  };
  const navigation = useNavigation();

  return (
    <Screen style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <AppText variant="h1" style={styles.headerTitle}>Settings</AppText>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {themeToggle ? (
          <View style={styles.section}>
            <AppText variant="label" tone="muted" style={styles.sectionHeader}>
              Appearance
            </AppText>
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, padding: 0 }]}>
              <View style={[styles.listItem, styles.listItemPadded]}>
                <View style={styles.listItemLeft}>

                  <AppText style={styles.listItemText}>Dark Mode</AppText>
                </View>
                <Switch
                  value={isDarkMode}
                  onValueChange={toggleDarkMode}
                  trackColor={{ false: '#767577', true: '#4F46E5' }}
                  thumbColor={'#f4f3f4'}
                />
              </View>
            </View>
          </View>
        ) : null}

        <View style={styles.section}>
          <AppText variant="label" tone="muted" style={styles.sectionHeader}>
            Features
          </AppText>
          <TouchableOpacity onPress={() => (navigation.navigate as any)('Consultation', { screen: 'Upcoming' })}>
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, padding: 0 }]}>
              <View style={[styles.listItem, styles.listItemPadded]}>
                <View style={styles.listItemLeft}>

                  <AppText style={styles.listItemText}>Bookings</AppText>
                </View>
                <AppText style={styles.chevron}>›</AppText>
              </View>
            </View>
          </TouchableOpacity>
        </View>      
        </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: 'bold',
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.xl,
  },
  section: {
    gap: spacing.sm,
  },
  sectionHeader: {
    marginLeft: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontSize: 13,
    fontWeight: '600',
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    ...shadows.sm,
    overflow: 'hidden',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 30,
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
    gap: 2,
  },
  editButton: {
    padding: spacing.sm,
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    borderRadius: radius.md,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listItemPadded: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  listItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: {
    fontSize: 16,
  },
  listItemText: {
    fontSize: 16,
    fontWeight: '500',
  },
  chevron: {
    fontSize: 20,
    lineHeight: 20,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
    marginLeft: 56,
  }
});

export default SettingsScreen;
