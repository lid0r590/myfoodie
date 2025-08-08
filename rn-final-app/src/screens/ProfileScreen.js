import React from 'react';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text variant="titleLarge">פרופיל</Text>
      <Text>שם: {user?.name || '—'}</Text>
      <Text>אימייל: {user?.email || '—'}</Text>
      <Button mode="contained" onPress={signOut}>התנתק</Button>
    </View>
  );
}