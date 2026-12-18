import { Stack } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { AuthProvider, useAuth } from '../src/AuthContext';
import { Screen } from '../src/ui';

function Routes() {
  const { user, loading } = useAuth();
  if (loading) return <Screen><ActivityIndicator size="large" color="#12352A" /></Screen>;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!user}><Stack.Screen name="index" /></Stack.Protected>
      <Stack.Protected guard={!!user}><Stack.Screen name="dashboard" /></Stack.Protected>
    </Stack>
  );
}
export default () => <AuthProvider><Routes /></AuthProvider>;
