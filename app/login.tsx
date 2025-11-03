import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    if (email === '' || password === '') {
      Alert.alert('Login Failed', 'Please fill in all fields');
      return;
    }

    // contoh login sederhana
    if (email === 'gama@gmail.com' && password === 'pass123') {
      router.replace('/home'); // langsung ke Home
    } else {
      Alert.alert('Invalid Credentials', 'Email or password is incorrect');
    }
  };

  return (
    <LinearGradient colors={['#d8d7d3ff', '#d39c36']} style={styles.container}>
      <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.box}>
        <Text style={styles.title}>Welcome Back </Text>
        <Text style={styles.subtitle}>Login to Academic Forum</Text>

        <TextInput
          style={styles.input}
          placeholder="Email (ex: user@uinssc.ac.id)"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  box: {
    backgroundColor: '#fff',
    width: '85%',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },
  title: { fontSize: 24, fontWeight: '800', color: '#a66c00' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  loginButton: {
    backgroundColor: '#a66c00',
    width: '100%',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  loginText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  note: { marginTop: 10, color: '#888', fontSize: 12 },
});
