import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useForum } from '../context/ForumContext';
import type { Question } from '../context/ForumContext';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function QuestionPage() {
  const { posts } = useForum();
  const router = useRouter();
  const questions = posts.filter((p: Question) => p.type === 'question');

  const renderItem = ({ item }: { item: Question }) => (
    <Animated.View entering={FadeInDown.delay(200).springify()}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push({ pathname: '/question/[id]', params: { id: item.id } })}
      >
        <Text style={styles.name}>{item.name} — {item.major}</Text>
        <Text style={styles.text}>{item.content}</Text>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <Animated.View entering={FadeInDown.duration(600)} style={styles.container}>
      <Text style={styles.header}>📚 Academic Questions</Text>
      <FlatList
        data={questions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Tombol Home Bulat */}
      <Animated.View entering={FadeInDown.delay(800)}>
        <TouchableOpacity style={styles.homeButton} onPress={() => router.push('/home')}>
          <Ionicons name="home" size={26} color="#fff" />
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdf6e3', padding: 20 },
  header: { fontSize: 22, fontWeight: '800', color: '#a66c00', marginBottom: 10, textAlign: 'center' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  name: { fontWeight: '700', color: '#333', marginBottom: 6 },
  text: { color: '#555', marginBottom: 10 },
  homeButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    backgroundColor: '#a66c00',
    width: 65,
    height: 65,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
  },
});
