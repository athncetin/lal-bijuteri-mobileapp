import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const Hero = ({ onCategoriesPress }) => {
  return (
    <View style={styles.hero}>
      <Text style={styles.heroTitle}>LAL Bijuteri</Text>
      <Text style={styles.heroSubtitle}>
        En şık ve kaliteli bijuteri ürünleri
      </Text>
      <TouchableOpacity
        style={styles.heroButton}
        onPress={onCategoriesPress}
      >
        <Text style={styles.heroButtonText}>Kategorileri Keşfet</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    backgroundColor: '#7c3aed',
    padding: 30,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  heroButton: {
    backgroundColor: '#fbbf24',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  heroButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default Hero;
