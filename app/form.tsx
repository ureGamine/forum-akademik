import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useForum } from './context/ForumContext';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

export default function FormPage() {
  const router = useRouter();
  const { addPost } = useForum();

  const [name, setName] = useState('');
  const [nim, setNim] = useState('');
  const [major, setMajor] = useState('');
  const [type, setType] = useState<'question' | 'discussion'>('question');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    if (!name || !nim || !major || !content) {
      Alert.alert('⚠️ Oops!', 'Please fill all fields!');
      return;
    }

    const newPost = {
      id: Date.now().toString(),
      name,
      nim,
      major,
      type,
      content,
    };

    addPost(newPost);
    router.push(type === 'question' ? '/question' : '/discussion/discuss');
  };

  return (
    <LinearGradient colors={['#fffaf0', '#f9e0a8']} style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <Animated.View
            entering={FadeInUp.duration(600).springify()}
            style={styles.container}
          >
            <Text style={styles.title}>
              ✏️ New {type === 'question' ? 'Question' : 'Discussion'}
            </Text>

            <View style={styles.card}>
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
              />
              <TextInput
                style={styles.input}
                placeholder="Student ID (NIM)"
                value={nim}
                onChangeText={setNim}
              />
              <TextInput
                style={styles.input}
                placeholder="Major"
                value={major}
                onChangeText={setMajor}
              />

              <TextInput
                style={[styles.input, { height: 100 }]}
                placeholder={
                  type === 'question'
                    ? 'Write your question...'
                    : 'Share your discussion topic...'
                }
                multiline
                value={content}
                onChangeText={setContent}
              />

              {/* Switch Button */}
              <View style={styles.switchContainer}>
                <TouchableOpacity
                  style={[
                    styles.switchButton,
                    type === 'question' && styles.activeButton,
                  ]}
                  onPress={() => setType('question')}
                >
                  <Text
                    style={[
                      styles.switchText,
                      type === 'question' && styles.activeText,
                    ]}
                  >
                    Question
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.switchButton,
                    type === 'discussion' && styles.activeButton,
                  ]}
                  onPress={() => setType('discussion')}
                >
                  <Text
                    style={[
                      styles.switchText,
                      type === 'discussion' && styles.activeText,
                    ]}
                  >
                    Discussion
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Submit Button */}
              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitText}>Submit</Text>
              </TouchableOpacity>
            </View>

            {/* Back Button */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backText}>⬅ Back</Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    marginTop: 80,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#a66c00',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#fffdf8',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 10,
  },
  switchButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#a66c00',
    borderRadius: 10,
    paddingVertical: 10,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  switchText: {
    fontWeight: '600',
    color: '#a66c00',
  },
  activeButton: {
    backgroundColor: '#a66c00',
  },
  activeText: {
    color: '#fff',
  },
  submitButton: {
    backgroundColor: '#b87500',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  backButton: {
    alignSelf: 'center',
    marginTop: 25,
  },
  backText: {
    color: '#a66c00',
    fontWeight: '700',
  },
});
