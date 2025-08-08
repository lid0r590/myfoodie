import React from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text variant="titleLarge">מסך בית</Text>
      <View style={{ gap: 8 }}>
        <Button mode="contained" onPress={() => navigation.navigate('Items')}>רשימת פריטים (API)</Button>
        <Button mode="contained" onPress={() => navigation.navigate('Map')}>מפה + מיקום</Button>
        <Button mode="contained" onPress={() => navigation.navigate('Camera')}>מצלמה</Button>
        <Button mode="contained" onPress={() => navigation.navigate('Notifications')}>התראות PUSH</Button>
        <Button mode="contained" onPress={() => navigation.navigate('Profile')}>פרופיל</Button>
      </View>
    </ScrollView>
  );
}