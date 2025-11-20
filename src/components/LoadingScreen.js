import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

const LoadingScreen = ({ text = 'Yükleniyor...', color = '#7c3aed' }) => {
  return (
    <View style={styles.loadingContainer}>
      <Text style={[styles.loadingText, { color }]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '500',
  },
});

export default LoadingScreen;
