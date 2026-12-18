import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GoogleAuthProvider, signInWithCredential, signOut } from 'firebase/auth';
import { auth } from './firebase';
GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
});
export async function googleSignIn() {
  await GoogleSignin.hasPlayServices();
  const res = await GoogleSignin.signIn();
  if (res.type !== 'success') return;
  await signInWithCredential(auth, GoogleAuthProvider.credential(res.data.idToken));
}
export async function googleSignOut() {
  await GoogleSignin.signOut(); // so the account picker shows next time
  await signOut(auth);
}
