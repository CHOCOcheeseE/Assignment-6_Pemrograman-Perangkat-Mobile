/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';

// 1. Meng-import navigator utama Anda dari folder src
// (Pastikan nama file 'TabNavigatior.tsx' sudah benar)
import TabNavigator from './src/navigation/TabNavigator'; 

/**
 * -----------------------------------------------------------------
 * PUSAT TIPE NAVIGASI (Perbaikan Utama)
 *
 * Memperbarui aturan untuk mengizinkan parameter 'title' opsional
 * -----------------------------------------------------------------
 */
export type RootStackParamList = {
  // Menggunakan nama pendek agar konsisten
  
  // Untuk stack film
  MovieList: undefined; 
  MovieDetail: { id: string; title?: string }; // <-- PERBAIKAN DI SINI: title opsional

  // Untuk stack lagu
  SongList: undefined; 
  SongDetail: { id: string; title?: string }; // <-- PERBAIKAN DI SINI: title opsional
};


/**
 * -----------------------------------------------------------------
 * Komponen App Utama
 * -----------------------------------------------------------------
 */
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    flex: 1, 
    backgroundColor: isDarkMode ? '#000' : '#FFF',
  };

  return (
    // 2. Bungkus aplikasi dengan SafeAreaProvider
    <SafeAreaProvider>
      {/* 3. Bungkus navigasi dengan NavigationContainer */}
      <NavigationContainer>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={backgroundStyle.backgroundColor}
        />
        {/* 4. Render navigator utama Anda (TabNavigator) */}
        <TabNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;

