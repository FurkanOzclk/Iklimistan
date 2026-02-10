import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
// DÜZELTME BURADA: Expo'nun kendi ikon paketini kullanıyoruz
import { MaterialCommunityIcons } from '@expo/vector-icons'; 

// Sayfaları içe aktar
import HomeScreen from './src/screens/HomeScreen';
import CalculationScreen from './src/screens/CalculationScreen';
import EducationScreen from './src/screens/EducationScreen';
import GameScreen from './src/screens/GameScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#2e7d32', // Aktif renk (Yeşil - Doğa)
            tabBarInactiveTintColor: 'gray',
            headerShown: false, 
            tabBarStyle: { paddingBottom: 5, height: 60 }
          }}
        >
          <Tab.Screen 
            name="Ana Sayfa" 
            component={HomeScreen} 
            options={{
              tabBarLabel: 'Ana Sayfa',
              tabBarIcon: ({ color }) => (
                <MaterialCommunityIcons name="home-variant" color={color} size={26} />
              ),
            }}
          />
          <Tab.Screen 
            name="Hesapla" 
            component={CalculationScreen} 
            options={{
              tabBarLabel: 'Hesapla', 
              tabBarIcon: ({ color }) => (
                <MaterialCommunityIcons name="calculator" color={color} size={26} />
              ),
            }}
          />
          <Tab.Screen 
            name="Keşfet" 
            component={EducationScreen} 
            options={{
              tabBarLabel: 'Keşfet',
              tabBarIcon: ({ color }) => (
                <MaterialCommunityIcons name="book-open-page-variant" color={color} size={26} />
              ),
            }}
          />
           <Tab.Screen 
            name="Oyunlar" 
            component={GameScreen} 
            options={{
              tabBarLabel: 'Oyunlar', 
              tabBarIcon: ({ color }) => (
                <MaterialCommunityIcons name="gamepad-variant" color={color} size={26} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}