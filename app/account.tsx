import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutesLeft, setMinutesLeft] = useState<number | null>(null);

  useEffect(() => {
    if (user) {
      user.getIdToken().then((token) => {
        const payload = decodeTokenPayload(token);
        setMinutesLeft(Math.round((payload.exp * 1000 - Date.now()) / 60000));
      });
    }
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>
      {minutesLeft !== null && <Text style={styles.text}>Token expires in {minutesLeft} min</Text>}
      <Pressable style={styles.button} onPress={() => signOutUser()}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  text: { fontSize: 16, color: '#333', marginBottom: 8 },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    borderRadius: 8,
    marginTop: 12,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
