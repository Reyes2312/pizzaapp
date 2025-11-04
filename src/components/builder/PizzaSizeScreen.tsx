  import React, { useState, useRef } from 'react';
  import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Animated,
    Alert
  } from 'react-native';
  import { StackNavigationProp } from '@react-navigation/stack';
  import { RootStackParamList } from '../../navigation/AppNavigator';

  type PizzaSizeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PizzaSize'>;

  type Props = { navigation: PizzaSizeScreenNavigationProp };

  type PizzaSize = {
    id: string;
    name: string;
    multiplier: number;
  };

  type PizzaClassic = {
    id: string;
    name: string;
    basePrice: number;
    ingredients: string[];
  };

  const PizzaSizeScreen: React.FC<Props> = ({ navigation }) => {
    const [selectedPizza, setSelectedPizza] = useState<PizzaClassic | null>(null);
    const [selectedSize, setSelectedSize] = useState<PizzaSize | null>(null);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const classicPizzas: PizzaClassic[] = [
      {
        id: 'suprema',
        name: 'Suprema',
        basePrice: 10.0,
        ingredients: [
          'Masa Tradicional',
          'Salsa de Tomate',
          'Queso Mozzarella',
          'Jamón',
          'Pepperoni',
          'Champiñones',
          'Pimientos',
        ],
      },
      {
        id: 'pepperoni',
        name: 'Pepperoni',
        basePrice: 12.0,
        ingredients: [
          'Masa Tradicional',
          'Salsa de Tomate',
          'Queso Mozzarella',
          'Pepperoni',
        ],
      },
      {
        id: 'hawaiana',
        name: 'Hawaiana',
        basePrice: 11.5,
        ingredients: [
          'Masa Tradicional',
          'Salsa de Tomate',
          'Queso Mozzarella',
          'Jamón',
          'Piña',
        ],
      },
      {
        id: 'vegetariana',
        name: 'Vegetariana',
        basePrice: 11.0,
        ingredients: [
          'Masa Integral',
          'Salsa de Tomate',
          'Queso Mozzarella',
          'Champiñones',
          'Pimientos',
        ],
      },
      {
        id: 'carnivora',
        name: 'Carnívora',
        basePrice: 15.0,
        ingredients: [
          'Masa Integral',
          'Salsa de Tomate',
          'Queso Mozzarella',
          'Jamón',
          'Pepperoni',
          'Salchicha',
          'Tocino',
        ],
      },
    ];

    const pizzaSizes: PizzaSize[] = [
      { id: 'small', name: 'Chica', multiplier: 1 },
      { id: 'medium', name: 'Mediana', multiplier: 1.3 },
      { id: 'large', name: 'Grande', multiplier: 1.6 },
      { id: 'family', name: 'Familiar', multiplier: 2.0 },
    ];

    const totalPrice =
      selectedPizza && selectedSize
        ? (selectedPizza.basePrice * selectedSize.multiplier).toFixed(2)
        : '0.00';

    const handleSelectSize = (size: PizzaSize) => {
      setSelectedSize(size);
      Animated.spring(scaleAnim, {
        toValue: 0.8 + size.multiplier * 0.15,
        useNativeDriver: true,
      }).start();
    };

    const handleAddToCart = () => {
      if (!selectedPizza) return Alert.alert('Selecciona una pizza primero');
      if (!selectedSize) return Alert.alert('Selecciona un tamaño');
      Alert.alert(
        '¡Pizza Agregada!',
        `${selectedPizza.name}\nTamaño: ${selectedSize.name}\nPrecio: $${totalPrice}`,
        [
          { text: 'Seguir Comprando', onPress: () => { setSelectedPizza(null); setSelectedSize(null); } },
          { text: 'Ver Carrito', onPress: () => navigation.navigate('Cart') },
        ]
      );
    };

    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Selecciona tu Pizza Clásica</Text>

        {/* LISTA HORIZONTAL DE PIZZAS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {classicPizzas.map((pizza) => (
            <TouchableOpacity
              key={pizza.id}
              style={[
                styles.pizzaButton,
                selectedPizza?.id === pizza.id && styles.pizzaButtonSelected,
              ]}
              onPress={() => setSelectedPizza(pizza)}
            >
              <Text
                style={[
                  styles.pizzaButtonText,
                  selectedPizza?.id === pizza.id && styles.pizzaButtonTextSelected,
                ]}
              >
                {pizza.name}
              </Text>
              <Text style={styles.pizzaPrice}>${pizza.basePrice.toFixed(2)}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Ingredientes base */}
        {selectedPizza && (
          <View style={styles.section}>
            <Text style={styles.subtitle}>Ingredientes Base</Text>
            {selectedPizza.ingredients.map((ingredient, index) => (
              <Text key={index} style={styles.ingredientText}>• {ingredient}</Text>
            ))}
          </View>
        )}

        {/* Vista de Pizza con animación */}
        {selectedPizza && (
          <View style={styles.section}>
            <Text style={styles.subtitle}>Tu Pizza</Text>
            <View style={styles.previewBox}>
              <Animated.View
                style={[
                  styles.pizzaCircle,
                  { transform: [{ scale: scaleAnim }] },
                ]}
              />
              <View style={styles.infoBox}>
                <Text style={styles.previewTitle}>{selectedPizza.name}</Text>
                <Text style={styles.previewText}>
                  Tamaño: {selectedSize ? selectedSize.name : '—'}
                </Text>
                <Text style={styles.totalText}>Total: ${totalPrice}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Tamaños disponibles */}
        {selectedPizza && (
          <View style={styles.section}>
            <Text style={styles.subtitle}>Tamaños Disponibles</Text>
            <View style={styles.sizeContainer}>
              {pizzaSizes.map((size) => (
                <TouchableOpacity
                  key={size.id}
                  style={[
                    styles.sizeButton,
                    selectedSize?.id === size.id && styles.sizeButtonSelected,
                  ]}
                  onPress={() => handleSelectSize(size)}
                >
                  <Text
                    style={[
                      styles.sizeButtonText,
                      selectedSize?.id === size.id && styles.sizeButtonTextSelected,
                    ]}
                  >
                    {size.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Botones de acción */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => { setSelectedPizza(null); setSelectedSize(null); }}
          >
            <Text style={styles.clearText}>Limpiar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.addButton,
              (!selectedPizza || !selectedSize) && styles.addButtonDisabled,
            ]}
            disabled={!selectedPizza || !selectedSize}
            onPress={handleAddToCart}
          >
            <Text style={styles.addText}>
              Agregar al Carrito (${totalPrice})
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      color: '#2c3e50',
      marginVertical: 15,
      textAlign: 'center',
    },
    horizontalList: {
      paddingHorizontal: 15,
      marginBottom: 15,
    },
    pizzaButton: {
      backgroundColor: '#fff',
      borderColor: '#ccc',
      borderWidth: 1,
      borderRadius: 20,
      paddingVertical: 12,
      paddingHorizontal: 20,
      marginRight: 10,
      alignItems: 'center',
    },
    pizzaButtonSelected: { backgroundColor: '#e74c3c', borderColor: '#e74c3c' },
    pizzaButtonText: { fontSize: 16, fontWeight: '600', color: '#2c3e50' },
    pizzaButtonTextSelected: { color: '#fff' },
    pizzaPrice: { fontSize: 13, color: '#7f8c8d', marginTop: 3 },
    section: {
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 15,
      marginHorizontal: 15,
      marginBottom: 20,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 2,
    },
    subtitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#e74c3c',
      marginBottom: 10,
    },
    ingredientText: { fontSize: 15, color: '#2c3e50', marginBottom: 5 },
    previewBox: {
      alignItems: 'center',
      backgroundColor: '#f8f9fa',
      borderRadius: 12,
      padding: 15,
    },
    pizzaCircle: {
      width: 150,
      height: 150,
      backgroundColor: '#f0e6d2',
      borderRadius: 75,
      borderWidth: 2,
      borderColor: '#d4b483',
      marginBottom: 10,
    },
    infoBox: { alignItems: 'center' },
    previewTitle: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
    previewText: { fontSize: 14, color: '#7f8c8d', marginBottom: 5 },
    totalText: { fontSize: 16, fontWeight: 'bold', color: '#e74c3c' },
    sizeContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    sizeButton: {
      backgroundColor: '#fff',
      borderColor: '#ccc',
      borderWidth: 1,
      borderRadius: 10,
      paddingVertical: 12,
      width: '48%',
      marginBottom: 10,
      alignItems: 'center',
    },
    sizeButtonSelected: { backgroundColor: '#e74c3c', borderColor: '#e74c3c' },
    sizeButtonText: { fontSize: 16, fontWeight: '600', color: '#2c3e50' },
    sizeButtonTextSelected: { color: '#fff' },
    buttonsContainer: {
      flexDirection: 'row',
      padding: 15,
      marginTop: 10,
    },
    clearButton: {
      flex: 1,
      backgroundColor: '#95a5a6',
      borderRadius: 8,
      alignItems: 'center',
      padding: 15,
      marginRight: 10,
    },
    addButton: {
      flex: 2,
      backgroundColor: '#e74c3c',
      borderRadius: 8,
      alignItems: 'center',
      padding: 15,
    },
    addButtonDisabled: { backgroundColor: '#bdc3c7' },
    clearText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    addText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  });

  export default PizzaSizeScreen;
  