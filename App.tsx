import React from 'react';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './src/navigation/RootNavigator';
import { ShortlistProvider } from './src/store/shortlistContext';

export default function App() {
  return (
    <ShortlistProvider>
      <RootNavigator />
      <StatusBar style="dark" />
    </ShortlistProvider>
  );
}