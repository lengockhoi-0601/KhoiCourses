
import React from 'react';

import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Platform,
} from 'react-native';

import CourseScreen from './screens/CourseScreen';
import { COLORS } from './constants/theme';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <CourseScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },
});
