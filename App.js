import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import InsightsScreen from './src/screens/InsightsScreen.js';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <StatusBar barStyle="dark-content" />
      <InsightsScreen />
    </SafeAreaView>
  );
}