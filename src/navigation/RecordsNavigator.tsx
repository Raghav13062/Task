import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '@/theme';
import RecordsTimelineScreen from '@/screens/records/RecordsTimelineScreen';
import RecordDetailScreen from '@/screens/records/RecordDetailScreen';
import type { RecordsStackParamList } from './types';

const Stack = createNativeStackNavigator<RecordsStackParamList>();

const RecordsNavigator: React.FC = () => {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text },
        contentStyle: { backgroundColor: colors.bg },
      }}>
      <Stack.Screen name="Timeline" component={RecordsTimelineScreen} options={{ headerShown: false }} />
      <Stack.Screen name="RecordDetail" component={RecordDetailScreen} options={{ title: 'Record' }} />
    </Stack.Navigator>
  );
};

export default RecordsNavigator;
