import InitialLayout from '@/components/InitialLayout';
import ClerkAndConvexProvider from '@/providers/ClerkAndConvexProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ClerkAndConvexProvider>
        <InitialLayout />
      </ClerkAndConvexProvider>
    </SafeAreaProvider>
  );
}