import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';

// Pantallas principales
import LoginScreen from '../components/auth/LoginScreen';
import RegisterScreen from '../components/auth/RegisterScreen';
import HomeScreen from '../components/home/HomeScreen';
import CatalogScreen from '../components/catalog/CatalogScreen';
import PizzaBuilderScreen from '../components/builder/PizzaBuilderScreen';
import PizzaSizeScreen from '../components/builder/PizzaSizeScreen';
import CartScreen from '../components/cart/CartScreen';
import OrdersScreen from '../components/orders/OrdersScreen';
import AdminDashboardScreen from '../components/admin/AdminDashboardScreen';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  Catalog: undefined;
  PizzaBuilder: undefined;
  PizzaSize: undefined;
  Cart: undefined;
  Orders: undefined;
  AdminDashboard: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const { user } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#ffffff' },
      }}
    >
      {!user && (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}

      {user && user.role === 'admin' && (
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      )}

      {user && user.role === 'customer' && (
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Catalog" component={CatalogScreen} />
          <Stack.Screen name="PizzaBuilder" component={PizzaBuilderScreen} />
          <Stack.Screen name="PizzaSize" component={PizzaSizeScreen} />
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen name="Orders" component={OrdersScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
