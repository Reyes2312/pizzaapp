import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  StatusBar
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useAuth } from '../../context/AuthContext';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

const { width, height } = Dimensions.get('window');

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user, logout } = useAuth();

  const pizzaOptions = [
    {
      id: 1,
      title: "Personalizada",
      description: "Crea tu pizza desde cero con ingredientes ilimitados",
      price: "Desde $8.99",
      image: require('../../../assets/pizzacostum.png'),
      onPress: () => navigation.navigate('PizzaBuilder'),
      color: '#5B0A0A'
    },
    {
      id: 2,
      title: "Pizzas Clásicas",
      description: "Elige tu pizza clásica favorita con tamaños disponibles",
      price: "Desde $10.00",
      image: require('../../../assets/pizzacostum.png'),
      onPress: () => navigation.navigate('PizzaSize'),
      color: '#C41E3A'
    }
  ];

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#5B0A0A" barStyle="light-content" />
      
      {/* Header Moderno */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.userInfo}>
            <View style={styles.userAvatar}>
              <Text style={styles.userInitial}>
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
            <View>
              <Text style={styles.welcomeText}>¡Hola, {user?.name}!</Text>
              <Text style={styles.subtitle}>¿Qué vamos a crear hoy?</Text>
            </View>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutButton}>
            <Text style={styles.logoutText}>Salir</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>PizzaSO</Text>
          <Text style={styles.heroSubtitle}>Sabor Original en Cada Bocado</Text>
        </View>

        {/* Pizza Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Crea Tu Pizza</Text>
          <Text style={styles.sectionSubtitle}>Elige cómo quieres personalizar tu experiencia</Text>
          
          {pizzaOptions.map((option) => (
            <TouchableOpacity 
              key={option.id}
              style={styles.pizzaCard}
              onPress={option.onPress}
              activeOpacity={0.9}
            >
              <View style={styles.pizzaImageContainer}>
                <Image 
                  source={option.image}
                  style={styles.pizzaImage}
                  resizeMode="cover"
                />
                <View style={[styles.priceTag, { backgroundColor: option.color }]}>
                  <Text style={styles.priceTagText}>{option.price}</Text>
                </View>
              </View>
              
              <View style={styles.pizzaInfo}>
                <View style={styles.pizzaHeader}>
                  <Text style={styles.pizzaName}>{option.title}</Text>
                  <View style={[styles.typeBadge, { backgroundColor: option.color }]}>
                    <Text style={styles.typeBadgeText}>
                      {option.id === 1 ? 'Total Freedom' : 'Classic Line'}
                    </Text>
                  </View>
                </View>
                
                <Text style={styles.pizzaDescription}>{option.description}</Text>
                
                <View style={styles.pizzaFooter}>
                  <Text style={styles.startText}>Elige tu pizza clásica →</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Botón para ver catálogo completo */}
        <View style={styles.catalogSection}>
          <TouchableOpacity 
            style={styles.catalogButton}
            onPress={() => navigation.navigate('Catalog')}
          >
            <Text style={styles.catalogButtonText}>Ver Catálogo Completo de Ingredientes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    backgroundColor: '#5B0A0A',
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  userInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  userInitial: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
  welcomeText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  subtitle: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 14, marginTop: 2 },
  logoutButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  logoutText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 30 },
  heroSection: { alignItems: 'center', paddingVertical: 40, paddingHorizontal: 25 },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  section: { paddingHorizontal: 25, marginBottom: 30 },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  sectionSubtitle: { fontSize: 14, color: '#7F8C8D', marginBottom: 20 },
  pizzaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  pizzaImageContainer: { position: 'relative' },
  pizzaImage: { width: '100%', height: 200 },
  priceTag: {
    position: 'absolute',
    top: 15,
    right: 15,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  priceTagText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  pizzaInfo: { padding: 20 },
  pizzaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  pizzaName: { fontSize: 22, fontWeight: 'bold', color: '#2C3E50', flex: 1, marginRight: 10 },
  typeBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15 },
  typeBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' },
  pizzaDescription: { fontSize: 14, color: '#7F8C8D', lineHeight: 20, marginBottom: 15 },
  pizzaFooter: { flexDirection: 'row', justifyContent: 'flex-end' },
  startText: { color: '#5B0A0A', fontSize: 16, fontWeight: 'bold' },
  catalogSection: { paddingHorizontal: 25, marginTop: 10 },
  catalogButton: {
    backgroundColor: '#5B0A0A',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#5B0A0A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  catalogButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});

export default HomeScreen;
