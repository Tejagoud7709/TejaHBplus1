import { Text } from 'react-native';
import { useAuth } from '../src/AuthContext';
import { DOMAIN } from '../src/domain';
import { Button, Screen, s } from '../src/ui';

export default function Login() {
  const { login, error } = useAuth();
  return (
    <Screen>
      <Text style={s.title}>Sign in</Text>
      <Text style={s.text}>Use your @{DOMAIN} Google account.</Text>
      {!!error && <Text style={s.error} accessibilityRole="alert">{error}</Text>}
      <Button title="Login with Google" onPress={login} />
    </Screen>
  );
}
