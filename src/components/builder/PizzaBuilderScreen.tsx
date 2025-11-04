// src/components/builder/PizzaBuilderScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Alert
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { Ingredient, Pizza } from '../../types';

type PizzaBuilderScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PizzaBuilder'>;

type Props = {
  navigation: PizzaBuilderScreenNavigationProp;
};

// Componente para visualizar la pizza - CORREGIDO
const PizzaVisualization: React.FC<{
  ingredients: Ingredient[];
  size: 'small' | 'medium' | 'large';
}> = ({ ingredients, size }) => {
  const getSizeDimensions = () => {
    switch (size) {
      case 'small': return { width: 120, height: 120, radius: 60 };
      case 'medium': return { width: 150, height: 150, radius: 75 };
      case 'large': return { width: 180, height: 180, radius: 90 };
      default: return { width: 150, height: 150, radius: 75 };
    }
  };

  const getIngredientColor = (ingredientName: string) => {
    const colors: { [key: string]: string } = {
      'Masa Tradicional': '#f0e6d2',
      'Masa Integral': '#d4b483',
      'Salsa Tomate': '#c0392b',
      'Salsa Barbacoa': '#8b4513',
      'Mozzarella': '#f8f9fa',
      'Parmesano': '#ffeb3b',
      'Pepperoni': '#e74c3c',
      'Jamón': '#f5b7b1',
      'Champiñones': '#a1887f',
      'Pimientos': '#e74c3c',
      'Trufa': '#4a235a'
    };
    return colors[ingredientName] || '#95a5a6';
  };

  const getIngredientSize = () => {
    switch (size) {
      case 'small': return 8;
      case 'medium': return 10;
      case 'large': return 12;
      default: return 10;
    }
  };

  const getIngredientPosition = (index: number, total: number) => {
    if (total === 0) return { left: 0, top: 0 };
    
    // Distribuir los ingredientes uniformemente en círculo
    const angle = (index / total) * 2 * Math.PI;
    const { width, height, radius } = getSizeDimensions();
    const ingredientSize = getIngredientSize();
    
    // Calcular posición centrada
    const centerX = width / 2;
    const centerY = height / 2;
    const spreadRadius = radius * 0.6; // Radio interno para distribuir ingredientes
    
    return {
      left: centerX + spreadRadius * Math.cos(angle) - ingredientSize / 2,
      top: centerY + spreadRadius * Math.sin(angle) - ingredientSize / 2,
    };
  };

  const { width, height } = getSizeDimensions();
  const ingredientSize = getIngredientSize();
  const toppingIngredients = ingredients.filter(ing => 
    !['dough', 'sauce', 'cheese'].includes(ing.category)
  );

  return (
    <View style={[styles.pizzaContainer, { width, height }]}>
      {/* Base de la pizza */}
      <View style={[
        styles.pizzaBase, 
        { 
          width: width * 0.9, 
          height: height * 0.9,
          borderRadius: (width * 0.9) / 2
        }
      ]} />
      
      {/* Salsa */}
      {ingredients.some(ing => ing.category === 'sauce') && (
        <View style={[
          styles.sauceLayer, 
          { 
            width: width * 0.8, 
            height: height * 0.8,
            borderRadius: (width * 0.8) / 2
          }
        ]} />
      )}
      
      {/* Queso */}
      {ingredients.some(ing => ing.category === 'cheese') && (
        <View style={[
          styles.cheeseLayer, 
          { 
            width: width * 0.75, 
            height: height * 0.75,
            borderRadius: (width * 0.75) / 2
          }
        ]} />
      )}
      
      {/* Ingredientes - CORREGIDO */}
      {toppingIngredients.map((ingredient, index) => {
        const position = getIngredientPosition(index, toppingIngredients.length);
        return (
          <View
            key={ingredient.id}
            style={[
              styles.ingredientDot,
              {
                backgroundColor: getIngredientColor(ingredient.name),
                left: position.left,
                top: position.top,
                width: ingredientSize,
                height: ingredientSize,
                borderRadius: ingredientSize / 2,
              }
            ]}
          />
        );
      })}
    </View>
  );
};

const PizzaBuilderScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>([]);
  const [selectedPizzaType, setSelectedPizzaType] = useState<'custom' | string>('custom');
  const [selectedSize, setSelectedSize] = useState<'small' | 'medium' | 'large'>('medium');

  const allIngredients: Ingredient[] = [
    { id: '1', name: 'Masa Tradicional', category: 'dough', price: 2.00, available: true},
    { id: '2', name: 'Masa Integral', category: 'dough', price: 2.50, available: true },
    { id: '3', name: 'Salsa Tomate', category: 'sauce', price: 1.00, available: true },
    { id: '4', name: 'Salsa Barbacoa', category: 'sauce', price: 1.50, available: true },
    { id: '5', name: 'Mozzarella', category: 'cheese', price: 2.00, available: true },
    { id: '6', name: 'Parmesano', category: 'cheese', price: 2.50, available: true },
    { id: '7', name: 'Pepperoni', category: 'meat', price: 3.00, available: true },
    { id: '8', name: 'Jamón', category: 'meat', price: 2.50, available: true },
    { id: '9', name: 'Champiñones', category: 'vegetable', price: 1.50, available: true },
    { id: '10', name: 'Pimientos', category: 'vegetable', price: 1.50, available: true },
    { id: '11', name: 'Trufa', category: 'premium', price: 5.00, available: true },
  ];

  // Pizzas predefinidas
  const predefinedPizzas: Pizza[] = [
    {
      id: 'margherita',
      name: 'Margherita',
      description: 'La clásica pizza italiana',
      basePrice: 10.00,
      ingredients: [
        { id: '1', name: 'Masa Tradicional', category: 'dough', price: 2.00, available: true },
        { id: '3', name: 'Salsa Tomate', category: 'sauce', price: 1.00, available: true },
        { id: '5', name: 'Mozzarella', category: 'cheese', price: 2.00, available: true },
      ],
      image: 'margherita'
    },
    {
      id: 'pepperoni',
      name: 'Pepperoni',
      description: 'Pizza con pepperoni y queso',
      basePrice: 12.00,
      ingredients: [
        { id: '1', name: 'Masa Tradicional', category: 'dough', price: 2.00, available: true },
        { id: '3', name: 'Salsa Tomate', category: 'sauce', price: 1.00, available: true },
        { id: '5', name: 'Mozzarella', category: 'cheese', price: 2.00, available: true },
        { id: '7', name: 'Pepperoni', category: 'meat', price: 3.00, available: true },
      ],
      image: 'pepperoni'
    },
    // ... otras pizzas predefinidas
  ];

  const sizeMultipliers = {
    small: 0.8,
    medium: 1.0,
    large: 1.3
  };

  const sizePrices = {
    small: 0,
    medium: 2,
    large: 4
  };

  const selectPredefinedPizza = (pizza: Pizza) => {
    setSelectedPizzaType(pizza.id);
    setSelectedIngredients([...pizza.ingredients]);
  };

  const selectCustomPizza = () => {
    setSelectedPizzaType('custom');
    setSelectedIngredients([]);
  };

  const addIngredient = (ingredient: Ingredient) => {
    setSelectedIngredients(prev => [...prev, ingredient]);
    if (selectedPizzaType !== 'custom') {
      setSelectedPizzaType('custom');
    }
  };

  const removeIngredient = (ingredientId: string) => {
    setSelectedIngredients(prev => prev.filter(ing => ing.id !== ingredientId));
  };

  const clearPizza = () => {
    setSelectedIngredients([]);
    setSelectedPizzaType('custom');
  };

  const getBasePrice = () => {
    if (selectedPizzaType === 'custom') {
      return 8.00;
    } else {
      const pizza = predefinedPizzas.find(p => p.id === selectedPizzaType);
      return pizza ? pizza.basePrice : 8.00;
    }
  };

  const getPizzaPrice = () => {
    const basePrice = getBasePrice();
    const ingredientsPrice = selectedIngredients.reduce((total, ing) => total + ing.price, 0);
    const sizePrice = sizePrices[selectedSize];
    return (basePrice + ingredientsPrice + sizePrice) * sizeMultipliers[selectedSize];
  };

  const pizzaPrice = getPizzaPrice();

  const getPizzaName = () => {
    if (selectedPizzaType === 'custom') {
      return 'Pizza Personalizada';
    } else {
      const pizza = predefinedPizzas.find(p => p.id === selectedPizzaType);
      return pizza ? pizza.name : 'Pizza Personalizada';
    }
  };

  const handleAddToCart = () => {
    if (selectedIngredients.length === 0 && selectedPizzaType === 'custom') {
      Alert.alert('Error', 'Selecciona al menos un ingrediente para tu pizza');
      return;
    }

    Alert.alert(
      '¡Éxito!',
      'Pizza agregada al carrito',
      [
        {
          text: 'Seguir Comprando',
          onPress: clearPizza,
        },
        {
          text: 'Ver Carrito',
          onPress: () => navigation.navigate('Cart'),
        }
      ]
    );
  };

  const renderPredefinedPizza = ({ item }: { item: Pizza }) => (
    <TouchableOpacity
      style={[
        styles.pizzaOption,
        selectedPizzaType === item.id && styles.pizzaOptionSelected
      ]}
      onPress={() => selectPredefinedPizza(item)}
    >
      <Text style={[
        styles.pizzaOptionName,
        selectedPizzaType === item.id && styles.pizzaOptionNameSelected
      ]}>
        {item.name}
      </Text>
      <Text style={styles.pizzaOptionDescription}>{item.description}</Text>
      <Text style={styles.pizzaOptionPrice}>${item.basePrice.toFixed(2)}</Text>
    </TouchableOpacity>
  );

  const renderIngredient = ({ item }: { item: Ingredient }) => (
    <TouchableOpacity
      style={[
        styles.ingredientButton,
        selectedIngredients.some(ing => ing.id === item.id) && styles.ingredientSelected
      ]}
      onPress={() => addIngredient(item)}
      disabled={!item.available}
    >
      <Text style={[
        styles.ingredientButtonText,
        selectedIngredients.some(ing => ing.id === item.id) && styles.ingredientSelectedText,
        !item.available && styles.ingredientDisabled
      ]}>
        {item.name} (+${item.price.toFixed(2)})
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Selector de tipo de pizza */}
      <View style={styles.pizzaTypeSection}>
        <Text style={styles.sectionTitle}>Elige tu Pizza</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[
              styles.pizzaTypeButton,
              selectedPizzaType === 'custom' && styles.pizzaTypeButtonSelected
            ]}
            onPress={selectCustomPizza}
          >
            <Text style={[
              styles.pizzaTypeButtonText,
              selectedPizzaType === 'custom' && styles.pizzaTypeButtonTextSelected
            ]}>
              Personalizada
            </Text>
          </TouchableOpacity>
          {predefinedPizzas.map((pizza) => (
            <TouchableOpacity
              key={pizza.id}
              style={[
                styles.pizzaTypeButton,
                selectedPizzaType === pizza.id && styles.pizzaTypeButtonSelected
              ]}
              onPress={() => selectPredefinedPizza(pizza)}
            >
              <Text style={[
                styles.pizzaTypeButtonText,
                selectedPizzaType === pizza.id && styles.pizzaTypeButtonTextSelected
              ]}>
                {pizza.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Selector de tamaño */}
      <View style={styles.sizeSection}>
        <Text style={styles.sectionTitle}>Tamaño</Text>
        <View style={styles.sizeButtons}>
          <TouchableOpacity
            style={[
              styles.sizeButton,
              selectedSize === 'small' && styles.sizeButtonSelected
            ]}
            onPress={() => setSelectedSize('small')}
          >
            <Text style={[
              styles.sizeButtonText,
              selectedSize === 'small' && styles.sizeButtonTextSelected
            ]}>
              Chica
            </Text>
            <Text style={styles.sizePrice}>+${sizePrices.small.toFixed(2)}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.sizeButton,
              selectedSize === 'medium' && styles.sizeButtonSelected
            ]}
            onPress={() => setSelectedSize('medium')}
          >
            <Text style={[
              styles.sizeButtonText,
              selectedSize === 'medium' && styles.sizeButtonTextSelected
            ]}>
              Mediana
            </Text>
            <Text style={styles.sizePrice}>+${sizePrices.medium.toFixed(2)}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.sizeButton,
              selectedSize === 'large' && styles.sizeButtonSelected
            ]}
            onPress={() => setSelectedSize('large')}
          >
            <Text style={[
              styles.sizeButtonText,
              selectedSize === 'large' && styles.sizeButtonTextSelected
            ]}>
              Grande
            </Text>
            <Text style={styles.sizePrice}>+${sizePrices.large.toFixed(2)}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Sección de preview con visualización */}
      <View style={styles.previewSection}>
        <Text style={styles.sectionTitle}>Tu Pizza</Text>
        <View style={styles.pizzaPreview}>
          <View style={styles.pizzaVisualizationContainer}>
            <View style={styles.pizzaVisualizationWrapper}>
              <PizzaVisualization 
                ingredients={selectedIngredients} 
                size={selectedSize}
              />
            </View>
            <View style={styles.pizzaInfo}>
              <Text style={styles.pizzaTitle}>{getPizzaName()}</Text>
              <Text style={styles.pizzaSize}>
                Tamaño: {selectedSize === 'small' ? 'Chica' : selectedSize === 'medium' ? 'Mediana' : 'Grande'}
              </Text>
              <ScrollView style={styles.ingredientsList}>
                {selectedIngredients.map((ingredient, index) => (
                  <View key={index} style={styles.ingredientRow}>
                    <Text style={styles.ingredientText}>
                      • {ingredient.name} (+${ingredient.price.toFixed(2)})
                    </Text>
                    <TouchableOpacity 
                      onPress={() => removeIngredient(ingredient.id)}
                      style={styles.removeIngredientButton}
                    >
                      <Text style={styles.removeIngredientText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
                {selectedPizzaType !== 'custom' && selectedIngredients.length === 0 && (
                  <Text style={styles.predefinedPizzaText}>
                    Pizza predefinida - No se pueden modificar los ingredientes base
                  </Text>
                )}
              </ScrollView>
            </View>
          </View>
          <Text style={styles.totalPrice}>Total: ${pizzaPrice.toFixed(2)}</Text>
        </View>
      </View>

      {/* Selector de ingredientes */}
      {(selectedPizzaType === 'custom' || selectedIngredients.length > 0) && (
        <View style={styles.selectorSection}>
          <Text style={styles.sectionTitle}>Agregar Ingredientes Extra</Text>
          <FlatList
            data={allIngredients}
            renderItem={renderIngredient}
            keyExtractor={item => item.id}
            numColumns={2}
            columnWrapperStyle={styles.ingredientsGrid}
          />
        </View>
      )}

      {/* Controles */}
      <View style={styles.controlsSection}>
        <TouchableOpacity 
          style={styles.clearButton}
          onPress={clearPizza}
        >
          <Text style={styles.clearButtonText}>Limpiar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.addToCartButton,
            selectedIngredients.length === 0 && selectedPizzaType === 'custom' && styles.addToCartButtonDisabled
          ]}
          onPress={handleAddToCart}
          disabled={selectedIngredients.length === 0 && selectedPizzaType === 'custom'}
        >
          <Text style={styles.addToCartButtonText}>
            Agregar al Carrito (${pizzaPrice.toFixed(2)})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  pizzaTypeSection: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  sizeSection: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  sizeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sizeButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  sizeButtonSelected: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  sizeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  sizeButtonTextSelected: {
    color: '#fff',
  },
  sizePrice: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  previewSection: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  selectorSection: {
    flex: 1,
    padding: 15,
  },
  controlsSection: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  pizzaTypeButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  pizzaTypeButtonSelected: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  pizzaTypeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  pizzaTypeButtonTextSelected: {
    color: '#fff',
  },
  pizzaOption: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    margin: 5,
    minWidth: 150,
  },
  pizzaOptionSelected: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  pizzaOptionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  pizzaOptionNameSelected: {
    color: '#fff',
  },
  pizzaOptionDescription: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  pizzaOptionPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  pizzaPreview: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ecf0f1',
  },
  pizzaVisualizationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  pizzaVisualizationWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pizzaInfo: {
    flex: 1,
    marginLeft: 15,
  },
  pizzaTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  pizzaSize: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 10,
  },
  ingredientsList: {
    maxHeight: 120,
  },
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  ingredientText: {
    fontSize: 14,
    color: '#7f8c8d',
    flex: 1,
  },
  predefinedPizzaText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontStyle: 'italic',
    textAlign: 'center',
    marginVertical: 10,
  },
  removeIngredientButton: {
    padding: 4,
    backgroundColor: '#e74c3c',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeIngredientText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
    textAlign: 'right',
  },
  ingredientsGrid: {
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  ingredientButton: {
    flex: 1,
    margin: 5,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  ingredientSelected: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  ingredientButtonText: {
    fontSize: 12,
    color: '#2c3e50',
    textAlign: 'center',
    fontWeight: '500',
  },
  ingredientSelectedText: {
    color: '#fff',
  },
  ingredientDisabled: {
    color: '#bdc3c7',
  },
  clearButton: {
    flex: 1,
    padding: 15,
    backgroundColor: '#95a5a6',
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 10,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addToCartButton: {
    flex: 2,
    padding: 15,
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    alignItems: 'center',
  },
  addToCartButtonDisabled: {
    backgroundColor: '#bdc3c7',
  },
  addToCartButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Estilos para la visualización de la pizza - MEJORADOS
  pizzaContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pizzaBase: {
    backgroundColor: '#f0e6d2',
    borderWidth: 2,
    borderColor: '#d4b483',
  },
  sauceLayer: {
    position: 'absolute',
    backgroundColor: '#c0392b',
    opacity: 0.7,
  },
  cheeseLayer: {
    position: 'absolute',
    backgroundColor: '#ffeb3b',
    opacity: 0.6,
  },
  ingredientDot: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
});

export default PizzaBuilderScreen;