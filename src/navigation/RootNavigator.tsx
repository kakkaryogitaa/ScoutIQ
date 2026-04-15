import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';
import DiscoverStack from './DiscoverStack';
import ShortlistScreen from '../screens/ShortlistScreen';

const Tab = createBottomTabNavigator();

function TabIcon({
  label,
  focused,
}: {
  label: string;
  focused: boolean;
}) {
  return (
    <View
      style={{
        backgroundColor: focused ? '#DBEAFE' : 'transparent',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 999,
        minWidth: 80,
        alignItems: 'center',
      }}
    >
      <Text
        style={{
          color: focused ? '#2563EB' : '#6B7280',
          fontWeight: focused ? '700' : '600',
          fontSize: 13,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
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
          tabBarStyle: {
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 16,
            height: 72,
            borderRadius: 22,
            backgroundColor: '#FFFFFF',
            borderTopWidth: 0,
            paddingTop: 10,
            paddingBottom: 10,
            shadowColor: '#000',
            shadowOpacity: 0.08,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 },
            elevation: 8,
          },
          tabBarShowLabel: false,
        }}
      >
        <Tab.Screen
          name="Discover"
          component={DiscoverStack}
          options={{
            headerShown: false,
            tabBarIcon: ({ focused }) => (
              <TabIcon label="Discover" focused={focused} />
            ),
          }}
        />
        <Tab.Screen
          name="Shortlist"
          component={ShortlistScreen}
          options={{
            title: 'Shortlist',
            tabBarIcon: ({ focused }) => (
              <TabIcon label="Shortlist" focused={focused} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}