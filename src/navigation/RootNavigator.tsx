import React from 'react';
import { StyleSheet } from 'react-native';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  Theme,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Stethoscope, ShoppingBag, ClipboardList, Settings } from 'lucide-react-native';
import { useTheme } from '@/theme';
import ConsultationNavigator from './ConsultationNavigator';
import ShopNavigator from './ShopNavigator';
import RecordsNavigator from './RecordsNavigator';
import SettingsScreen from '@/screens/settings/SettingsScreen';
import type { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

const RootNavigator: React.FC = () => {
  const { colors, scheme } = useTheme();

  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const navTheme: Theme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.bg,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textFaint,
          tabBarStyle: { 
            backgroundColor: colors.surface, 
            borderTopColor: colors.border,
            marginBottom:4
           },
        }}>
        <Tab.Screen
          name="Consultation"
          component={ConsultationNavigator}
          options={{ 
            tabBarIcon: ({ color, size }) => <Stethoscope color={color} size={size} />, 
            tabBarLabel: 'Consultation' 
          }}
        />
        <Tab.Screen
          name="Shop"
          component={ShopNavigator}
          options={{ 
            tabBarIcon: ({ color, size }) => <ShoppingBag color={color} size={size} />, 
            tabBarLabel: 'Shop' 
          }}
        />
        <Tab.Screen
          name="Records"
          component={RecordsNavigator}
          options={{ 
            tabBarIcon: ({ color, size }) => <ClipboardList color={color} size={size} />, 
            tabBarLabel: 'Records' 
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ 
            tabBarIcon: ({ color, size }) => <Settings color={color} size={size} />, 
            tabBarLabel: 'Settings' 
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
