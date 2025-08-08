import React from 'react';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import usePushNotifications from '../hooks/usePushNotifications';

export default function NotificationsScreen() {
  const { expoPushToken, scheduleLocalNotification, notification } = usePushNotifications();

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text variant="titleLarge">התראות PUSH</Text>
      <Text selectable>Expo Push Token: {expoPushToken || '—'}</Text>
      <Button mode="contained" onPress={scheduleLocalNotification}>התראה מקומית לדוגמה</Button>
      {notification ? <Text>התקבלה התראה: {notification?.request?.content?.title}</Text> : null}
    </View>
  );
}