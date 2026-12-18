import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import { googleSignIn, googleSignOut } from './google';
import { DENIED, isAllowed } from './domain';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

async function saveUser(u) {
  const ref = doc(db, 'users', u.uid);
  const snap = await getDoc(ref);
  const data = { email: u.email, name: u.displayName || '', lastLogin: serverTimestamp() };
  if (!snap.exists()) data.role = 'user';
  await setDoc(ref, data, { merge: true });
  return snap.data()?.role || 'user';
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => onAuthStateChanged(auth, async (u) => {
    try {
      if (!u) return setUser(null);
      if (!isAllowed(u)) {
        setError(DENIED);
        return await googleSignOut();
      }
      setLoading(true);
      const role = await saveUser(u);
      if (auth.currentUser?.uid === u.uid) setUser({ name: u.displayName, email: u.email, role });
    } catch {
      setError('Could not load your account. Please try again.');
      await googleSignOut();
    } finally {
      setLoading(false);
    }
  }), []);

  const run = async (action) => {
    setError(''); setLoading(true);
    try { await action(); }
    catch (e) {
      const cancelled = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(e.code);
      if (!cancelled) setError('Sign-in failed. Check your connection and try again.');
    } finally { setLoading(false); }
  };

  return (
    <Ctx.Provider value={{ user, loading, error,
      login: () => run(googleSignIn), logout: () => run(googleSignOut) }}>
      {children}
    </Ctx.Provider>
  );
}
