import { Pressable, StyleSheet, Text, View } from 'react-native';
export const Screen = ({ children }) => (
  <View style={s.screen}><View style={s.panel}>{children}</View></View>
);
export const Button = ({ title, onPress, disabled }) => (
  <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled}
    style={({ pressed }) => [s.button, (pressed || disabled) && { opacity: 0.7 }]}>
    <Text style={s.buttonText}>{title}</Text>
  </Pressable>
);
export const s = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#E9F0EC' },
  panel: { width: '100%', maxWidth: 420, padding: 32, gap: 16, borderRadius: 16, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: '700', color: '#12352A' },
  text: { fontSize: 16, lineHeight: 24, color: '#4A5D55' },
  error: { fontSize: 15, color: '#A1261B', backgroundColor: '#FCEDEB', padding: 12, borderRadius: 8 },
  button: { backgroundColor: '#12352A', padding: 16, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
