import { Stack, Redirect } from 'expo-router';
import { useState, useEffect } from 'react';

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // simulasi proses cek auth / loading
    const timer = setTimeout(() => setReady(true), 10);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return null;

  // langsung arahkan ke /login saat pertama kali buka
  return <Redirect href="/login" />;
}
