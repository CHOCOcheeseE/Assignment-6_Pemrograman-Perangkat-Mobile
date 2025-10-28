import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';

// 1. Import SEMUA layar yang Anda perlukan
import MovieListScreen from '../screens/MovieListScreen';
import MovieDetailScreen from '../screens/MovieDetailScreen';
import SongListScreen from '../screens/SongListScreen';
import SongDetailScreen from '../screens/SongDetailScreen';

// 2. Import Tipe Stack dari App.tsx
import type { RootStackParamList } from '../../App';

// Tipe untuk Tab Navigator (di-export agar file lain bisa pakai)
export type RootTabParamList = {
  Movies: undefined; 
  Songs: undefined; 
};

// 3. Buat KEDUA instance navigator
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

// 4. STACK NAVIGATOR UNTUK MOVIES (Sudah Benar)
function MovieStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTitleAlign: 'center',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="MovieList"
        component={MovieListScreen}
        options={{ title: 'Movies' }}
      />
      <Stack.Screen
        name="MovieDetail"
        component={MovieDetailScreen}
        options={({ route }) => ({
          title: route.params?.title || 'Movie Detail', 
        })}
      />
    </Stack.Navigator>
  );
}

// 5. STACK NAVIGATOR UNTUK SONGS (Sudah Benar)
function SongStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTitleAlign: 'center',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      {/* ERROR ANDA MUNCUL DI BARIS INI.
        Ini bukan karena baris ini salah, tapi karena file
        'SongListScreen.tsx' yang diimpor punya tipe Props yang salah.
        
        Perbaiki file 'src/screens/SongListScreen.tsx' 
        (lihat file di bawah) untuk menghilangkan error ini.
      */}
      <Stack.Screen
        name="SongList"
        component={SongListScreen} 
        options={{ title: 'Songs' }}
      />
      <Stack.Screen
        name="SongDetail"
        component={SongDetailScreen}
        options={({ route }) => ({
          title: route.params?.title || 'Song Detail',
        })}
      />
    </Stack.Navigator>
  );
}

// 6. KOMPONEN TAB NAVIGATOR UTAMA (Sudah Benar)
export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'movie'; 
          if (route.name === 'Movies') {
            iconName = focused ? 'movie' : 'movie-outlined';
          } else if (route.name === 'Songs') {
            iconName = focused ? 'music-note' : 'music-note-outlined';
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#333',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { backgroundColor: '#FFFFFF' },
      })}
    >
      <Tab.Screen
        name="Movies" 
        component={MovieStack}
      />
      <Tab.Screen
        name="Songs" 
        component={SongStack}
      />
    </Tab.Navigator>
  );
}

