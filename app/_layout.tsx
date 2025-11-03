import 'react-native-reanimated';
import { Stack } from 'expo-router';
import { ForumProvider } from './context/ForumContext'; // pastikan path-nya sesuai

export default function RootLayout() {
  return (
    <ForumProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="home" />
        <Stack.Screen name="form" />
        <Stack.Screen name="question" />
        <Stack.Screen name="discussion" />
      </Stack>
    </ForumProvider>
  );
}
