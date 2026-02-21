/**
 * IT MAJOR ELECTIVE 4 - Preliminary Laboratory Examination
 * 
 * Student Name: [YOUR NAME HERE]
 * Section: [YOUR SECTION HERE]
 * Date: [EXAM DATE]
 * 
 * Instructions:
 * 1. Complete all TODO items in each file
 * 2. Ensure no TypeScript errors
 * 3. Test all functionality before submitting
 */

import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import { CatalogScreen } from './screens/CatalogScreen';

export default function App(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <CatalogScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
