import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import CategoryCard from '../components/CategoryCard';

const { width } = Dimensions.get('window');

const CategoriesScreen = ({ navigation }) => {
  const categories = [
    {
      id: 'kadın',
      title: 'Kadın Koleksiyonu',
      icon: '♀',
      color: '#fef3c7',
      subcategories: [
        { id: 'kolye', title: 'Kolye', emoji: '📿' },
        { id: 'küpe', title: 'Küpe', emoji: '💎' },
        { id: 'saat', title: 'Saat', emoji: '⌚' },
      ],
    },
    {
      id: 'erkek',
      title: 'Erkek Koleksiyonu',
      icon: '♂',
      color: '#ddd6fe',
      subcategories: [
        { id: 'kolye', title: 'Kolye', emoji: '📿' },
        { id: 'küpe', title: 'Küpe', emoji: '💎' },
        { id: 'saat', title: 'Saat', emoji: '⌚' },
      ],
    },
  ];

  const handleCategoryPress = (category) => {
    navigation.navigate('Products', {
      category: category.id,
      categoryTitle: category.title,
    });
  };

  const handleSubcategoryPress = (category, subcategory) => {
    navigation.navigate('Products', {
      category: category.id,
      subcategory: subcategory.id,
      categoryTitle: `${category.title} - ${subcategory.title}`,
    });
  };

  return (
    <ScrollView style={styles.container}>
      {categories.map((category) => (
        <View key={category.id} style={styles.section}>
          <CategoryCard
            title={category.title}
            icon={category.icon}
            color={category.color}
            large={true}
            onPress={() => handleCategoryPress(category)}
          />

          <View style={styles.subcategoriesContainer}>
            <Text style={styles.subcategoriesTitle}>Alt Kategoriler:</Text>
            <View style={styles.subcategoriesGrid}>
              {category.subcategories.map((subcategory) => (
                <CategoryCard
                  key={`${category.id}-${subcategory.id}`}
                  title={subcategory.title}
                  icon={subcategory.emoji}
                  color="#f9fafb"
                  style={styles.subcategoryCard}
                  onPress={() => handleSubcategoryPress(category, subcategory)}
                />
              ))}
            </View>
          </View>
        </View>
      ))}

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>LAL Bijuteri</Text>
        <Text style={styles.infoText}>
          En kaliteli malzemelerle üretilmiş, şık ve modern tasarımlı bijuteri
          ürünleri. Her zevke uygun geniş koleksiyon.
        </Text>
        <View style={styles.features}>
          <Text style={styles.featureText}>✓ Kaliteli malzeme</Text>
          <Text style={styles.featureText}>✓ Modern tasarım</Text>
          <Text style={styles.featureText}>✓ Uygun fiyat</Text>
          <Text style={styles.featureText}>✓ Hızlı teslimat</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  section: {
    padding: 20,
  },
  subcategoriesContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  subcategoriesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
  },
  subcategoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  subcategoryCard: {
    width: (width - 80) / 3,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoSection: {
    margin: 20,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7c3aed',
    textAlign: 'center',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 15,
  },
  features: {
    alignItems: 'flex-start',
  },
  featureText: {
    fontSize: 14,
    color: '#059669',
    marginBottom: 5,
    fontWeight: '500',
  },
});

export default CategoriesScreen;
