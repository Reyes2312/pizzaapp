// src/components/catalog/CatalogScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { Ingredient } from '../../types';

type CatalogScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Catalog'>;

type Props = {
  navigation: CatalogScreenNavigationProp;
};

const CATEGORIES = [
  { id: 'all', name: 'Todos' },
  { id: 'dough', name: 'Masas' },
  { id: 'sauce', name: 'Salsas' },
  { id: 'cheese', name: 'Quesos' },
  { id: 'meat', name: 'Carnes' },
  { id: 'vegetable', name: 'Verduras' },
  { id: 'premium', name: 'Extras Premium' },
];

const MOCK_INGREDIENTS: Ingredient[] = [
  // Masas
  { id: '1', name: 'Masa Tradicional', category: 'dough', price: 2.00, available: true },
  { id: '2', name: 'Masa Integral', category: 'dough', price: 2.50, available: true },
  { id: '3', name: 'Masa Sin Gluten', category: 'dough', price: 3.00, available: true },
  
  // Salsas
  { id: '4', name: 'Salsa de Tomate', category: 'sauce', price: 1.00, available: true },
  { id: '5', name: 'Salsa Barbacoa', category: 'sauce', price: 1.50, available: true },
  { id: '6', name: 'Salsa Blanca', category: 'sauce', price: 1.50, available: true },
  
  // Quesos
  { id: '7', name: 'Mozzarella', category: 'cheese', price: 2.00, available: true },
  { id: '8', name: 'Parmesano', category: 'cheese', price: 2.50, available: true },
  { id: '9', name: 'Queso Azul', category: 'cheese', price: 3.00, available: true },
  
  // Carnes
  { id: '10', name: 'Pepperoni', category: 'meat', price: 3.00, available: true },
  { id: '11', name: 'Jamón', category: 'meat', price: 2.50, available: true },
  { id: '12', name: 'Pollo', category: 'meat', price: 3.00, available: true },
  { id: '13', name: 'Tocino', category: 'meat', price: 2.50, available: true },
  
  // Verduras
  { id: '14', name: 'Champiñones', category: 'vegetable', price: 1.50, available: true },
  { id: '15', name: 'Pimientos', category: 'vegetable', price: 1.50, available: true },
  { id: '16', name: 'Cebolla', category: 'vegetable', price: 1.00, available: true },
  { id: '17', name: 'Aceitunas', category: 'vegetable', price: 1.50, available: true },
  
  // Premium
  { id: '18', name: 'Trufa', category: 'premium', price: 5.00, available: true },
  { id: '19', name: 'Caviar', category: 'premium', price: 8.00, available: true },
  { id: '20', name: 'Langosta', category: 'premium', price: 7.00, available: true },
];

const CatalogScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ingredients, setIngredients] = useState<Ingredient[]>(MOCK_INGREDIENTS);

  const filteredIngredients = selectedCategory === 'all' 
    ? ingredients 
    : ingredients.filter(ing => ing.category === selectedCategory);

  const renderIngredient = ({ item }: { item: Ingredient }) => (
    <View style={styles.ingredientCard}>
      <View style={styles.ingredientInfo}>
        <Text style={styles.ingredientName}>{item.name}</Text>
        <Text style={styles.ingredientPrice}>${item.price.toFixed(2)}</Text>
        <Text style={styles.ingredientCategory}>
          {CATEGORIES.find(cat => cat.id === item.category)?.name}
        </Text>
      </View>
      <View style={styles.availability}>
        <View style={[
          styles.availabilityDot,
          { backgroundColor: item.available ? '#2ecc71' : '#e74c3c' }
        ]} />
        <Text style={styles.availabilityText}>
          {item.available ? 'Disponible' : 'No disponible'}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catálogo de Ingredientes</Text>
      
      <ScrollView 
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
      >
        {CATEGORIES.map(category => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              selectedCategory === category.id && styles.categoryButtonSelected
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === category.id && styles.categoryTextSelected
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredIngredients}
        renderItem={renderIngredient}
        keyExtractor={item => item.id}
        style={styles.ingredientsList}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity 
        style={styles.buildButton}
        onPress={() => navigation.navigate('PizzaBuilder')}
      >
        <Text style={styles.buildButtonText}>Construir Pizza</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center',
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 25,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  categoryButtonSelected: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  categoryText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  categoryTextSelected: {
    color: '#fff',
  },
  ingredientsList: {
    flex: 1,
  },
  ingredientCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  ingredientPrice: {
    fontSize: 16,
    color: '#e74c3c',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  ingredientCategory: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  availability: {
    alignItems: 'center',
  },
  availabilityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginBottom: 4,
  },
  availabilityText: {
    fontSize: 10,
    color: '#7f8c8d',
  },
  buildButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buildButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CatalogScreen;