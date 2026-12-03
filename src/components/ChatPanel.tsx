import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';

interface ChatPanelProps {
  eventId: number;
  eventTitle: string;
}

export default function ChatPanel({ eventId, eventTitle }: ChatPanelProps) {
  const { messages, status } = useChat(eventId, eventTitle);
  const { user } = useAuth();
  const [text, setText] = useState('');
  const canSend = text.trim().length > 0;

  useEffect(() => {
    askNotificationPermission();
  }, []);

  const handleSend = () => {
    sendMessage(eventId, text.trim());
    setText('');
  };

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Live chat</Text>
      {user ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            value={text}
            onChangeText={setText}
            maxLength={200}
          />
          <Pressable
            style={[styles.button, !canSend && styles.buttonDisabled]}
            onPress={handleSend}
            disabled={!canSend}
          >
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>
        </>
      ) : (
        <Pressable style={styles.button} onPress={() => router.push('/login')}>
          <Text style={styles.buttonText}>Sign in to chat</Text>
        </Pressable>
      )}

      {status === 'connecting' && <Text style={styles.status}>Connecting</Text>}
      {status === 'error' && <Text style={styles.status}>Chat unavailable</Text>}
      {status === 'live' && messages.length === 0 && (
        <Text style={styles.status}>No messages yet</Text>
      )}

      {[...messages].reverse().map((message) => (
        <Text key={message.id} style={styles.message}>
          {message.author}: {message.text}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { marginTop: 20 },
  heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    borderRadius: 8,
    marginBottom: 12,
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  status: { fontSize: 14, color: '#666', marginBottom: 8 },
  message: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
});
