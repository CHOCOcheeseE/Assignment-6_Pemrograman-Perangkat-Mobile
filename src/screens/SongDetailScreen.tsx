import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getFilmById, Film } from '../api/data';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'SongDetail'>;

export default function SongDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const [song, setSong] = useState<Film | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setError(null);
        setLoading(true);
        const data = await getFilmById(id);
        setSong(data);
      } catch (e: any) {
        setError(e.message || 'Failed to load detail');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error || !song) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error ?? 'Song not found'}</Text>
      </View>
    );
  }

  const title = song.title;
  const artist = song.director;
  const playlist = song.producer;
  const score = song.rt_score;
  const imageUri = song.image;

  return (
    <View style={styles.screenContainer}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.albumArt} />
          ) : (
            <View style={styles.albumArt} />
          )}
          <View style={styles.headerText}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.artist}>{artist}</Text>
            <Text style={styles.playlist}>{playlist}</Text>
            <Text style={styles.score}>Score: {score}</Text>
          </View>
        </View>

        <View style={styles.playerContainer}>
          <View style={styles.adBanner}>
            <Text style={styles.adText}>[Sponsored Video Placeholder]</Text>
          </View>
          <TouchableOpacity style={styles.pauseButton}>
            <Text style={styles.pauseButtonText}>Pause</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Song Information</Text>
          <InfoRow label="Title:" value={title} />
          <InfoRow label="Artist:" value={artist} />
          <InfoRow label="Playlist:" value={playlist} />
          <InfoRow label="Score:" value={score} />
          <InfoRow label="Release:" value={song.release_date} />
          <InfoRow label="Duration:" value={`${song.running_time} min`} />
        </View>
      </ScrollView>
    </View>
  );
}

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: '#f0f2f5' },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f0f2f5',
  },
  error: { color: '#ef4444', fontWeight: '600' },
  container: { paddingBottom: 24 },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 16,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  header: {
    flexDirection: 'row',
    padding: 16,
    paddingTop: 100,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  albumArt: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
  },
  headerText: { flex: 1, marginLeft: 16 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  artist: { fontSize: 14, color: '#333', marginTop: 2 },
  playlist: { fontSize: 12, color: '#666', marginTop: 2 },
  score: { fontSize: 12, color: '#007AFF', marginTop: 4, fontWeight: 'bold' },
  playerContainer: { padding: 16, backgroundColor: '#fff', marginTop: 8 },
  adBanner: {
    height: 180,
    backgroundColor: '#444',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  adText: { color: '#ccc' },
  pauseButton: {
    backgroundColor: '#555',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  pauseButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  infoBox: { backgroundColor: '#fff', padding: 16, marginTop: 8 },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoLabel: { fontSize: 14, color: '#555' },
  infoValue: { fontSize: 14, color: '#111', textAlign: 'right' },
});
