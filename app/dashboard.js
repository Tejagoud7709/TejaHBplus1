import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { useAuth } from '../src/AuthContext';
import { db } from '../src/firebase';
import { Button, Screen, s } from '../src/ui';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [members, setMembers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role !== 'admin') return;
    getDocs(query(collection(db, 'users'), limit(20)))
      .then((r) => setMembers(r.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch(() => setError('Could not load users.'));
  }, [user]);

  if (!user) return null;
  return (
    <Screen>
      <Text style={s.title}>Welcome, {user.name}</Text>
      <Text style={s.text}>{user.email}{'\n'}Role: {user.role === 'admin' ? 'Admin' : 'User'}</Text>
      {members.map((m) => <Text key={m.id} style={s.text}>{m.email} ({m.role})</Text>)}
      {!!error && <Text style={s.error}>{error}</Text>}
      <Button title="Log out" onPress={logout} />
    </Screen>
  );
}
