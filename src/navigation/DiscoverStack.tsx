import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DiscoverScreen from '../screens/DiscoverScreen';
import AthleteProfileScreen from '../screens/AthleteProfileScreen';

export type DiscoverStackParamList = {
  DiscoverFeed: undefined;
  Profile: { id: string };
};

const Stack = createNativeStackNavigator<DiscoverStackParamList>();

export default function DiscoverStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#F8FBFF',
        },
        headerTitleStyle: {
          fontWeight: '800',
          fontSize: 18,
          color: '#111827',
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: '#F3F7FB',
        },
      }}
    >
      <Stack.Screen
        name="DiscoverFeed"
        component={DiscoverScreen}
        options={{ title: 'Discover Athletes' }}
      />
      <Stack.Screen
        name="Profile"
        component={AthleteProfileScreen}
        options={{ title: 'Athlete Profile' }}
      />
    </Stack.Navigator>
  );
}