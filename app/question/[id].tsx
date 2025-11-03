import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForum } from '../context/ForumContext';

export default function QuestionDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { posts, comments, addComment } = useForum();

  const post = posts.find((p) => p.id === id);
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

  if (!post) return <Text style={{ padding: 20 }}>Question not found.</Text>;

  return (
    <View style={styles.container}>
      {/* Tombol Back di pojok kanan atas */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>📝 {post.content}</Text>
      <Text style={styles.sub}>
        {post.name} — {post.major}
      </Text>

      <View style={styles.commentSection}>
        <Text style={styles.commentHeader}>💬 Comments</Text>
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
          placeholder="Write a comment..."
          value={text}
          multiline
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddComment}>
          <Text style={styles.buttonText}>Post Comment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fdf6e3', padding: 20 },
  backButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: '#a66c00',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    zIndex: 10,
  },
  backText: { color: '#fff', fontWeight: '700' },
  header: { fontSize: 20, fontWeight: '700', color: '#a66c00', marginTop: 80 },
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
