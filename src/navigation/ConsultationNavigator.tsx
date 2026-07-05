import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '@/theme';
import DoctorListScreen from '@/screens/consultation/DoctorListScreen';
import DoctorDetailsScreen from '@/screens/consultation/DoctorDetailsScreen';
import SlotsScreen from '@/screens/consultation/SlotsScreen';
import UpcomingScreen from '@/screens/consultation/UpcomingScreen';
import type { ConsultationStackParamList } from './types';

const Stack = createNativeStackNavigator<ConsultationStackParamList>();
 
const ConsultationNavigator: React.FC = () => {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text },
        contentStyle: { backgroundColor: colors.bg },
      }}>
      <Stack.Screen name="DoctorList" component={DoctorListScreen} options={{ headerShown: false }} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} options={{ title: 'Doctor' }} />
      <Stack.Screen name="Slots" component={SlotsScreen} options={{ title: 'Available slots' }} />
      <Stack.Screen name="Upcoming" component={UpcomingScreen} options={{ title: 'Booking' }} />
    </Stack.Navigator>
  );
};

export default ConsultationNavigator;
