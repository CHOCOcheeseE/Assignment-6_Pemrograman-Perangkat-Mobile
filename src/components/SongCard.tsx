// src/components/SongCard.tsx
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import type { Film } from '../api/data';

type Props = {
  song: Film;
  onPress: () => void;
};

export default function SongCard({ song, onPress }: Props) {
  const title = song.title;
  const artist = song.director;
  const playlist = song.producer;
  const score = song.rt_score;
  const imageUri = song.image;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.posterFallback]} />
      )}
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.title}>
          {title}
        </Text>
        <Text style={styles.artist}>{artist}</Text>
        <Text style={styles.playlist} numberOfLines={1}>
          {playlist}
        </Text>
        <Text style={styles.score}>Score: {score}</Text>
      </View>
      <TouchableOpacity style={styles.playButton} onPress={onPress}>
        <Icon name="play" size={16} color="white" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  poster: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
  },
  posterFallback: {},
  info: { flex: 1, marginLeft: 12, marginRight: 12 },
  title: { fontSize: 15, fontWeight: 'bold', color: '#111' },
  artist: { fontSize: 13, color: '#555', marginTop: 2 },
  playlist: { fontSize: 12, color: '#888', marginTop: 2 },
  score: { fontSize: 12, color: '#007AFF', fontWeight: 'bold', marginTop: 4 },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 3,
  },
});
