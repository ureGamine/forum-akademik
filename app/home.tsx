import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Dimensions, StyleSheet, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const IMAGES = [
  require('../assets/images/home1.jpg'),
  require('../assets/images/home2.jpg'),
  require('../assets/images/home3.jpg'),
];

export default function Home() {
  const router = useRouter();
  const [showProfile, setShowProfile] = useState(false);

  return (
    <LinearGradient colors={['#d39c36', '#ffffffff']} style={styles.container}>
      {/* 🔹 Tombol Profil di pojok kanan atas */}
      <TouchableOpacity style={styles.profileButton} onPress={() => setShowProfile(true)}>
        <Ionicons name="person-circle" size={40} color="#fff" />
      </TouchableOpacity>

      {/* 🔹 Header */}
      <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.header}>
        <Text style={styles.title}>Discussion Academic Forum</Text>
        <Text style={styles.subtitle}>
          Berdiskusi antar mahasiswa atau dosen seputar akademik kampus
        </Text>
      </Animated.View>

      {/* 🔹 Carousel */}
      <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.carouselContainer}>
        <Carousel
          width={width * 0.9}
          height={220}
          autoPlay
          autoPlayInterval={3500}
          loop
          scrollAnimationDuration={900}
          data={IMAGES}
          renderItem={({ item }) => (
            <Image source={item} style={styles.image} resizeMode="cover" />
          )}
        />
      </Animated.View>

      {/* 🔹 Tombol Buat Pertanyaan */}
      <Animated.View entering={FadeInDown.delay(600).springify()} style={styles.ctaBox}>
        <TouchableOpacity style={styles.cta} onPress={() => router.push('/form')}>
          <Text style={styles.ctaText}>Make a new question or discussion?</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* 🔹 Bottom Navigation */}
      <Animated.View entering={FadeInDown.delay(800).springify()} style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push('/question')}>
          <Text style={styles.navText}>Question</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeButton} onPress={() => router.push('/home')}>
          <Ionicons name="home" size={26} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton} onPress={() => router.push('/discussion/discuss')}>
          <Text style={styles.navText}>Discussion</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* 🔹 Modal Profil Pengguna */}
      <Modal visible={showProfile} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Ionicons name="person-circle" size={70} color="#a66c00" />
            <Text style={styles.modalName}>Gamine</Text>
            <Text style={styles.modalEmail}>gama@gmail.com</Text>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() => {
                setShowProfile(false);
                router.replace('/login');
              }}
            >
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowProfile(false)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  profileButton: {
    position: 'absolute',
    top: 15,
    right: 20,
    zIndex: 10,
  },

  header: {
    alignItems: 'center',
    marginTop: 70,
    marginBottom: 10,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: { fontSize: 15, color: '#fff', marginTop: 6, textAlign: 'center' },

  carouselContainer: { alignItems: 'center', marginVertical: 20 },
  image: { width: width * 0.9, height: 220, borderRadius: 16 },

  ctaBox: { alignItems: 'center', marginTop: 20 },
  cta: {
    backgroundColor: '#b57b00',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    width: width * 0.8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  ctaText: { color: '#fff', fontWeight: '600' },

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#b87500',
    paddingVertical: 14,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    elevation: 8,
  },
  navButton: { alignItems: 'center' },
  navText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  homeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#a66c00',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },

  // 🔹 Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    width: '80%',
    alignItems: 'center',
  },
  modalName: { fontSize: 20, fontWeight: '800', color: '#a66c00', marginTop: 10 },
  modalEmail: { color: '#666', marginBottom: 20 },
  logoutButton: {
    backgroundColor: '#a66c00',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  logoutText: { color: '#fff', fontWeight: '700' },
  closeText: { marginTop: 10, color: '#a66c00', fontWeight: '600' },
});
