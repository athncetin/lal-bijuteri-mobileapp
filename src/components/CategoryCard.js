import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const CategoryCard = ({ 
  title, 
  icon, 
  color, 
  onPress, 
  style, 
  large = false 
}) => {
  return (
    <TouchableOpacity
      style={[
        large ? styles.largeCategoryCard : styles.categoryCard,
        { backgroundColor: color },
        style
      ]}
      onPress={onPress}
    >
      <Text style={large ? styles.largeIcon : styles.categoryIcon}>
        {icon}
      </Text>
      <Text style={large ? styles.largeCategoryText : styles.categoryText}>
        {title}
      </Text>
      {large && <Text style={styles.arrowText}>→</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  categoryCard: {
    width: (width - 60) / 2,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  largeCategoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  categoryIcon: {
    fontSize: 40,
    marginBottom: 10,
    color: '#1f2937',
    fontWeight: 'bold',
  },
  largeIcon: {
    fontSize: 32,
    marginRight: 15,
    color: '#1f2937',
    fontWeight: 'bold',
  },
  categoryText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  largeCategoryText: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  arrowText: {
    fontSize: 20,
    color: '#1f2937',
    fontWeight: 'bold',
  },
});

export default CategoryCard;
