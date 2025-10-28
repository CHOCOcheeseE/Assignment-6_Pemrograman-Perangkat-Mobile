import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
} from 'react-native';
// 1. Import tipe-tipe yang diperlukan
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
// 2. Import kedua Tipe ParamList
import { RootStackParamList } from '../../App';
import { RootTabParamList } from '../navigation/TabNavigator'; // Pastikan file 'TabNavigatior' mengekspor tipe ini
// 3. Import API dan Komponen
import { getFilms, Film } from '../api/data';
import MovieCard from '../components/MovieCard';

/**
 * -----------------------------------------------------------------
 * INI ADALAH PERBAIKANNYA
 * -----------------------------------------------------------------
 * Tipe Props untuk layar yang ada di dalam Stack, 
 * yang mana Stack itu sendiri ada di dalam Tab.
 *
 * Primary: NativeStackScreenProps (Layar ini adalah 'MovieList' di dalam Stack)
 * Parent:  BottomTabScreenProps (Stack ini ada di dalam tab 'Movies')
 */
type Props = CompositeScreenProps<
  NativeStackScreenProps<RootStackParamList, 'MovieList'>,
  BottomTabScreenProps<RootTabParamList, 'Movies'>
>;

export default function MovieListScreen({ navigation }: Props) {
  const [data, setData] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setError(null);
      const films = await getFilms();
      films.sort((a, b) => Number(b.rt_score) - Number(a.rt_score));
      setData(films);
    } catch (e: any) {
      setError(e.message || 'Failed to load movies');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.muted}>Loading movies…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error}</Text>
        <Text style={styles.muted}>Pull down to retry.</Text>
        <FlatList
          data={[]}
          renderItem={() => null}
          keyExtractor={(item, index) => index.toString()}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          style={{ width: '100%' }}
        />
      </View>
    );
  }

  // Tampilan utama: Daftar film menggunakan FlatList
  return (
    <FlatList
      style={styles.listBackground} // Atur warna background list
      contentContainerStyle={{ paddingVertical: 8 }} // Beri padding vertikal
      data={data} // Data film dari state
      keyExtractor={item => item.id} // Gunakan ID film sebagai key unik
      // Aktifkan fitur pull-to-refresh
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      // Fungsi untuk merender setiap item dalam daftar
      renderItem={({ item }) => (
        <MovieCard
          film={item} // Kirim data film ke komponen MovieCard
          // Fungsi yang dijalankan saat kartu film ditekan
          onPress={() =>
            // Navigasi ke layar 'MovieDetail', kirim ID dan Judul sebagai parameter
            // Tipe ini sekarang sudah benar dan aman (type-safe)
            navigation.navigate('MovieDetail', {
              id: item.id,
              title: item.title,
            })
          }
        />
      )}
      // Komponen yang ditampilkan di bagian paling atas daftar
      ListHeaderComponent={<Text style={styles.header}>Top Movies</Text>}
    />
  );
}

// Styles untuk komponen MovieListScreen
const styles = StyleSheet.create({
  center: {
    // Style untuk tampilan loading dan error
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa', // Background abu-abu terang
  },
  muted: {
    // Teks abu-abu
    color: '#6c757d',
    marginTop: 8,
  },
  error: {
    // Teks error merah
    color: '#dc3545',
    fontWeight: '600',
    textAlign: 'center',
  },
  listBackground: {
    // Warna background FlatList
    backgroundColor: '#f8f9fa',
  },
  header: {
    // Style untuk teks header "Top Movies"
    fontSize: 22,
    fontWeight: '700',
    color: '#212529', // Warna teks gelap
    paddingHorizontal: 16,
    paddingVertical: 12, // Beri jarak vertikal
    marginBottom: 4,
  },
});

