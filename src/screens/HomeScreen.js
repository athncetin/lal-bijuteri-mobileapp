import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';
import { productsApi } from '../services/api';

import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import LoadingScreen from '../components/LoadingScreen';

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const [allProductsResponse, newProductsResponse] = await Promise.all([
        productsApi.getAll(),
        productsApi.getNew(),
      ]);

      setProducts(allProductsResponse.data.slice(0, 6));
      setNewProducts(newProductsResponse.data.slice(0, 4));
    } catch (error) {
      Alert.alert(
        'Bağlantı Hatası',
        'Backend sunucusunun çalıştığından ve IP adresinin doğru olduğundan emin olun.',
        [{ text: 'Tamam' }]
      );
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  };

  const handleProductPress = (product) => {
    navigation.navigate('ProductDetail', { productId: product._id });
  };

  const handleCategoriesPress = () => {
    navigation.navigate('Categories');
  };

  const handleCategoryPress = (category, title) => {
    navigation.navigate('Products', {
      category,
      categoryTitle: title,
    });
  };

  if (loading) {
    return <LoadingScreen text="Ürünler yükleniyor..." />;
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Hero Section */}
      <Hero onCategoriesPress={handleCategoriesPress} />

      {/* Quick Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kategoriler</Text>
        <View style={styles.categoriesGrid}>
          <CategoryCard
            title="Kadın"
            icon="♀"
            color="#fef3c7"
            onPress={() => handleCategoryPress('kadın', 'Kadın Koleksiyonu')}
          />
          <CategoryCard
            title="Erkek"
            icon="♂"
            color="#ddd6fe"
            onPress={() => handleCategoryPress('erkek', 'Erkek Koleksiyonu')}
          />
        </View>
      </View>

      {/* New Products */}
      {newProducts.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Yeni Ürünler</Text>
            <Text 
              style={styles.seeAllText}
              onPress={() => navigation.navigate('Products', { 
                isNew: true, 
                categoryTitle: 'Yeni Ürünler' 
              })}
            >
              Tümü
            </Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalProducts}>
              {newProducts.map((product, index) => (
                <ProductCard
                  key={product._id || index}
                  product={product}
                  onPress={handleProductPress}
                />
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      {/* Featured Products */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Öne Çıkan Ürünler</Text>
        <View style={styles.productsGrid}>
          {products.map((product, index) => (
            <ProductCard
              key={product._id || index}
              product={product}
              onPress={handleProductPress}
            />
          ))}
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  seeAllText: {
    color: '#7c3aed',
    fontWeight: '600',
    fontSize: 14,
  },
  categoriesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  horizontalProducts: {
    flexDirection: 'row',
    paddingLeft: 5,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

export default HomeScreen;
