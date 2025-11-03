import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useForum } from '../context/ForumContext';

export default function DiscussionDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { posts, comments, addComment } = useForum();

  const discussion = posts.find((p) => p.id === id);
  const postComments = comments.filter((c) => c.postId === id);

  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  const handleAddComment = () => {
    if (!author || !text) return;
    addComment({
      id: Date.now().toString(),
      postId: id!,
      author,
      text,
    });
    setAuthor('');
    setText('');
  };

  if (!discussion) return <Text style={{ padding: 20 }}>Discussion not found.</Text>;

  return (
    <View style={styles.container}>
      {/* Tombol back */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={26} color="#a66c00" />
      </TouchableOpacity>

      <Text style={styles.header}>💭 {discussion.content}</Text>
      <Text style={styles.sub}>{discussion.name} — {discussion.major}</Text>

      <View style={styles.commentSection}>
        <Text style={styles.commentHeader}>💬 Discussion Replies</Text>
        <FlatList
          data={postComments}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.commentCard}>
              <Text style={styles.commentAuthor}>{item.author}</Text>
              <Text>{item.text}</Text>
            </View>
          )}
        />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Your name"
          value={author}
          onChangeText={setAuthor}
        />
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Share your opinion..."
          value={text}
          multiline
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddComment}>
          <Text style={styles.buttonText}>Post Reply</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdf6e3', padding: 20 },
  backButton: { position: 'absolute', top: 40, right: 20, zIndex: 10 },
  header: { fontSize: 20, fontWeight: '700', color: '#a66c00', marginTop: 60 },
  sub: { color: '#555', marginBottom: 10 },
  commentSection: { marginTop: 20, flex: 1 },
  commentHeader: { fontWeight: '800', fontSize: 18, marginBottom: 8 },
  commentCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    elevation: 2,
  },
  commentAuthor: { fontWeight: '700', color: '#333', marginBottom: 3 },
  inputContainer: { marginTop: 10 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 8,
    padding: 10,
  },
  button: {
    backgroundColor: '#a66c00',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
});
