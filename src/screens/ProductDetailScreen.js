import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { productsApi } from '../services/api';
import LoadingScreen from '../components/LoadingScreen';

const { width } = Dimensions.get('window');

// Kategori butonu
const CategoryButton = ({ category, subcategory, onPress }) => (
  <TouchableOpacity style={styles.categoryButton} onPress={onPress}>
    <Text style={styles.categoryText}>
      {category?.charAt(0).toUpperCase() + category?.slice(1)} → {subcategory?.charAt(0).toUpperCase() + subcategory?.slice(1)}
    </Text>
  </TouchableOpacity>
);

// Özellikler listesi
const FeaturesList = ({ features }) => {
  if (!features || features.length === 0) return null;
  
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Özellikler</Text>
      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

// Aksiyon butonları
const ActionButtons = ({ onSimilarPress, onContactPress }) => (
  <View style={styles.actionButtons}>
    <TouchableOpacity style={styles.categoryActionButton} onPress={onSimilarPress}>
      <Text style={styles.categoryActionText}>Benzer Ürünler</Text>
    </TouchableOpacity>
    
    <TouchableOpacity style={styles.contactButton} onPress={onContactPress}>
      <Text style={styles.contactButtonText}>İletişime Geç</Text>
    </TouchableOpacity>
  </View>
);

const ProductDetailScreen = ({ navigation, route }) => {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const response = await productsApi.getById(productId);
      setProduct(response.data);
    } catch (error) {
      Alert.alert(
        'Hata',
        'Ürün detayları yüklenirken hata oluştu.',
        [
          { text: 'Geri Dön', onPress: () => navigation.goBack() }
        ]
      );
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  const navigateToCategory = () => {
    navigation.navigate('Products', {
      category: product.category,
      subcategory: product.subcategory,
      categoryTitle: `${product.category?.charAt(0).toUpperCase() + product.category?.slice(1)} - ${product.subcategory?.charAt(0).toUpperCase() + product.subcategory?.slice(1)}`,
    });
  };

  const handleContactPress = () => {
    Alert.alert(
      'İletişim',
      'Bu ürün hakkında bilgi almak için lütfen mağaza ile iletişime geçin.\n\nTelefon: 0212 XXX XX XX\nE-posta: info@lalbijuteri.com',
      [{ text: 'Tamam' }]
    );
  };

  if (loading) {
    return <LoadingScreen text="Ürün yükleniyor..." />;
  }

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Ürün bulunamadı</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Geri Dön</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.productImage} />
        {product.isNew && (
          <View style={styles.newBadge}>
            <Text style={styles.newBadgeText}>YENİ</Text>
          </View>
        )}
      </View>

      {/* Product Info */}
      <View style={styles.contentContainer}>
        {/* Category Navigation */}
        <CategoryButton
          category={product.category}
          subcategory={product.subcategory}
          onPress={navigateToCategory}
        />

        {/* Product Name */}
        <Text style={styles.productName}>{product.name}</Text>

        {/* Price */}
        <Text style={styles.productPrice}>{product.price}</Text>

        {/* Description */}
        {product.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Açıklama</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
        )}

        {/* Features */}
        <FeaturesList features={product.features} />

        {/* Action Buttons */}
        <ActionButtons
          onSimilarPress={navigateToCategory}
          onContactPress={handleContactPress}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    paddingHorizontal: 40,
  },
  errorText: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#7c3aed',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  backButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  imageContainer: {
    position: 'relative',
  },
  productImage: {
    width: width,
    height: width,
    resizeMode: 'cover',
  },
  newBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#fbbf24',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  contentContainer: {
    padding: 20,
  },
  categoryButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginBottom: 15,
  },
  categoryText: {
    fontSize: 14,
    color: '#7c3aed',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 10,
    lineHeight: 32,
  },
  productPrice: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#7c3aed',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
  },
  featuresContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  featureBullet: {
    fontSize: 16,
    color: '#7c3aed',
    fontWeight: 'bold',
    marginRight: 8,
    marginTop: 2,
  },
  featureText: {
    flex: 1,
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
  actionButtons: {
    gap: 12,
    marginTop: 10,
  },
  categoryActionButton: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#7c3aed',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  categoryActionText: {
    color: '#7c3aed',
    fontSize: 16,
    fontWeight: '600',
  },
  contactButton: {
    backgroundColor: '#7c3aed',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  contactButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProductDetailScreen;
