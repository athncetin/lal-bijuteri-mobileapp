import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import CategoriesScreen from './src/screens/CategoriesScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#7c3aed" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#7c3aed',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ 
            title: '💎 LAL Bijuteri',
            headerTitleAlign: 'center'
          }}
        />
        <Stack.Screen 
          name="Categories" 
          component={CategoriesScreen}
          options={{ title: 'Kategoriler' }}
        />
        <Stack.Screen 
          name="Products" 
          component={ProductsScreen}
          options={({ route }) => ({ 
            title: route.params?.categoryTitle || 'Ürünler'
          })}
        />
        <Stack.Screen 
          name="ProductDetail" 
          component={ProductDetailScreen}
          options={{ title: 'Ürün Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
